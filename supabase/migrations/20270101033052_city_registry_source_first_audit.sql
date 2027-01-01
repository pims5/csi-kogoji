-- KƆGƆJI V1.5 — evidence-first city registry.
-- Applied to the hosted Supabase project as migration 20270101033052.

create unique index if not exists cities_workspace_country_name_area_uidx
on public.cities (
  workspace_id,
  country_code,
  lower(name),
  coalesce(lower(admin_area_1), ''),
  coalesce(lower(admin_area_2), '')
);

alter table public.data_sources
  add constraint data_sources_workspace_id_id_key unique (workspace_id, id);

alter table public.cities
  add constraint cities_workspace_source_id_fkey
  foreign key (workspace_id, source_id)
  references public.data_sources (workspace_id, id)
  on delete restrict;

drop trigger if exists trg_audit_cities on public.cities;
create trigger trg_audit_cities
after insert or update or delete on public.cities
for each row execute function private.capture_port_audit();

drop trigger if exists trg_audit_data_sources on public.data_sources;
create trigger trg_audit_data_sources
after insert or update or delete on public.data_sources
for each row execute function private.capture_port_audit();

drop trigger if exists trg_cities_updated on public.cities;
create trigger trg_cities_updated
before update on public.cities
for each row execute function private.touch_updated_at();

create or replace function public.create_city_with_source(
  p_workspace_id uuid,
  p_name text,
  p_country_code text,
  p_admin_area_1 text,
  p_admin_area_2 text,
  p_latitude numeric,
  p_longitude numeric,
  p_source_title text,
  p_source_publisher text,
  p_source_type text,
  p_source_url text,
  p_source_published_at date,
  p_source_reliability text,
  p_source_notes text
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  v_source_id uuid;
  v_city_id uuid;
  v_country_code text;
begin
  if (select auth.uid()) is null then
    raise exception 'AUTHENTICATION_REQUIRED' using errcode = '42501';
  end if;

  if p_workspace_id is null
     or length(btrim(coalesce(p_name, ''))) < 2
     or length(btrim(coalesce(p_name, ''))) > 160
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

  v_country_code := upper(btrim(p_country_code));

  insert into public.data_sources (
    workspace_id, title, publisher, source_type, source_url,
    published_at, reliability, notes, created_by
  ) values (
    p_workspace_id, btrim(p_source_title), btrim(p_source_publisher),
    p_source_type, btrim(p_source_url), p_source_published_at,
    p_source_reliability, nullif(btrim(coalesce(p_source_notes, '')), ''),
    (select auth.uid())
  )
  returning id into v_source_id;

  insert into public.cities (
    workspace_id, country_code, name, admin_area_1, admin_area_2,
    latitude, longitude, source_id, verification_status, created_by
  ) values (
    p_workspace_id, v_country_code, btrim(p_name),
    nullif(btrim(coalesce(p_admin_area_1, '')), ''),
    nullif(btrim(coalesce(p_admin_area_2, '')), ''),
    p_latitude, p_longitude, v_source_id, 'UNVERIFIED', (select auth.uid())
  )
  returning id into v_city_id;

  return v_city_id;
end;
$function$;

revoke all on function public.create_city_with_source(uuid,text,text,text,text,numeric,numeric,text,text,text,text,date,text,text) from public, anon;
grant execute on function public.create_city_with_source(uuid,text,text,text,text,numeric,numeric,text,text,text,text,date,text,text) to authenticated;
