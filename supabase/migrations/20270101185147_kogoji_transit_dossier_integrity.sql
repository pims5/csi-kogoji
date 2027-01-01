-- Preserve immutable dossier identity and automatically start its audit timeline.
create or replace function private.guard_transit_dossier_update()
returns trigger
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
begin
  if new.organization_id is distinct from old.organization_id
     or new.mission_id is distinct from old.mission_id
     or new.created_by is distinct from old.created_by
     or new.created_at is distinct from old.created_at
     or new.id is distinct from old.id then
    raise exception 'Transit dossier identity fields are immutable';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists transit_dossier_guard_update on public.transit_dossiers;
create trigger transit_dossier_guard_update
before update on public.transit_dossiers
for each row execute function private.guard_transit_dossier_update();

create or replace function private.record_transit_dossier_creation()
returns trigger
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
begin
  insert into public.transit_dossier_events (
    organization_id, dossier_id, event_type, occurred_at, actor_id, details
  ) values (
    new.organization_id, new.id, 'DOSSIER_CREATED', now(), auth.uid(), 'Dossier créé'
  );
  return new;
end;
$$;

drop trigger if exists transit_dossier_created_event on public.transit_dossiers;
create trigger transit_dossier_created_event
after insert on public.transit_dossiers
for each row execute function private.record_transit_dossier_creation();

revoke all on function private.guard_transit_dossier_update() from public, anon, authenticated;
revoke all on function private.record_transit_dossier_creation() from public, anon, authenticated;

grant update (
  reference, client_reference, operation_type, goods_description,
  package_count, gross_weight_kg, origin_country_code, destination_country_code,
  customs_declaration_reference, customs_status, dossier_status
) on public.transit_dossiers to authenticated;
