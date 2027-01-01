-- Fix city creation against the deployed schema and require a separate owner/admin for verification.
alter table public.cities
  add column if not exists created_by uuid references auth.users(id) on delete set null,
  add column if not exists verified_by uuid references auth.users(id) on delete set null,
  add column if not exists verified_at timestamptz;

create or replace function public.create_city_with_source(
  p_workspace_id uuid, p_name text, p_country_code text,
  p_admin_area_1 text, p_admin_area_2 text,
  p_latitude numeric, p_longitude numeric,
  p_source_title text, p_source_publisher text, p_source_type text,
  p_source_url text, p_source_published_at date,
  p_source_reliability text, p_source_notes text
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_source_id uuid;
  v_city_id uuid;
begin
  if (select auth.uid()) is null then
    raise exception 'AUTHENTICATION_REQUIRED' using errcode = '42501';
  end if;
  if p_workspace_id is null
     or length(btrim(coalesce(p_name, ''))) not between 2 and 160
     or length(btrim(coalesce(p_country_code, ''))) <> 2
     or length(btrim(coalesce(p_source_title, ''))) < 3
     or length(btrim(coalesce(p_source_publisher, ''))) < 2
     or coalesce(p_source_url, '') !~* '^https?://[^[:space:]]+$'
     or p_source_type not in ('OFFICIAL','GOVERNMENT','INTERNATIONAL_ORG','ACADEMIC','OPERATOR','MEDIA','OTHER')
     or p_source_reliability not in ('A','B','C','D')
     or ((p_latitude is null) <> (p_longitude is null))
     or (p_latitude is not null and (p_latitude < -90 or p_latitude > 90))
     or (p_longitude is not null and (p_longitude < -180 or p_longitude > 180))
  then
    raise exception 'INVALID_CITY_OR_SOURCE_INPUT' using errcode = '22023';
  end if;
  if not private.has_port_role(p_workspace_id, array['OWNER','ADMIN','EDITOR']) then
    raise exception 'WORKSPACE_WRITE_FORBIDDEN' using errcode = '42501';
  end if;

  insert into public.data_sources (
    workspace_id,title,publisher,source_type,source_url,published_at,reliability,notes,created_by
  ) values (
    p_workspace_id,btrim(p_source_title),btrim(p_source_publisher),p_source_type,
    btrim(p_source_url),p_source_published_at,p_source_reliability,
    nullif(btrim(coalesce(p_source_notes,'')),''),(select auth.uid())
  ) returning id into v_source_id;

  insert into public.cities (
    workspace_id,country_code,name,admin_area_1,admin_area_2,
    latitude,longitude,source_id,verification_status,created_by
  ) values (
    p_workspace_id,upper(btrim(p_country_code)),btrim(p_name),
    nullif(btrim(coalesce(p_admin_area_1,'')),''),nullif(btrim(coalesce(p_admin_area_2,'')),''),
    p_latitude,p_longitude,v_source_id,'UNVERIFIED',(select auth.uid())
  ) returning id into v_city_id;

  return v_city_id;
end;
$function$;

revoke all on function public.create_city_with_source(uuid,text,text,text,text,numeric,numeric,text,text,text,text,date,text,text) from public, anon;
grant execute on function public.create_city_with_source(uuid,text,text,text,text,numeric,numeric,text,text,text,text,date,text,text) to authenticated;

create or replace function private.guard_city_verification()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $function$
begin
  if new.verification_status is distinct from old.verification_status then
    if not private.has_port_role(new.workspace_id,array['OWNER','ADMIN']) then
      raise exception 'CITY_VERIFICATION_REQUIRES_OWNER_OR_ADMIN' using errcode = '42501';
    end if;
    if new.verification_status = 'VERIFIED' then
      if new.source_id is null then
        raise exception 'CITY_VERIFICATION_REQUIRES_SOURCE' using errcode = '23514';
      end if;
      if new.created_by is not null and new.created_by = (select auth.uid()) then
        raise exception 'CITY_CREATOR_CANNOT_VERIFY_OWN_RECORD' using errcode = '42501';
      end if;
      new.verified_by := (select auth.uid());
      new.verified_at := now();
    else
      new.verified_by := null;
      new.verified_at := null;
    end if;
  end if;
  return new;
end;
$function$;

drop trigger if exists trg_guard_city_verification on public.cities;
create trigger trg_guard_city_verification
before update of verification_status on public.cities
for each row execute function private.guard_city_verification();

alter table public.cities drop constraint if exists cities_verified_metadata_check;
alter table public.cities add constraint cities_verified_metadata_check
check (
  (verification_status='VERIFIED' and verified_by is not null and verified_at is not null)
  or (verification_status<>'VERIFIED' and verified_by is null and verified_at is null)
);
