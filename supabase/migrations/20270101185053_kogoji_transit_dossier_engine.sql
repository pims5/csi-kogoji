-- KƆGƆJI: first operational transit dossier registry.
-- Every dossier belongs to one organization and one existing mission.
-- Evidence reuses the private mission_evidence store; no fake records are seeded.

create table if not exists public.transit_dossiers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete restrict,
  mission_id uuid not null references public.missions(id) on delete restrict,
  reference text not null check (length(btrim(reference)) between 2 and 80),
  client_reference text,
  operation_type text not null check (operation_type in ('IMPORT','EXPORT','TRANSIT','DOMESTIC')),
  goods_description text not null check (length(btrim(goods_description)) between 2 and 2000),
  package_count integer check (package_count is null or package_count >= 0),
  gross_weight_kg numeric(14,3) check (gross_weight_kg is null or gross_weight_kg >= 0),
  origin_country_code char(2),
  destination_country_code char(2),
  customs_declaration_reference text,
  customs_status text not null default 'NOT_STARTED'
    check (customs_status in ('NOT_STARTED','DOCUMENTS_PENDING','DECLARATION_PREPARED','UNDER_REVIEW','RELEASED','HELD','DISPUTED')),
  dossier_status text not null default 'OPEN'
    check (dossier_status in ('OPEN','INCOMPLETE','READY_FOR_CUSTOMS','IN_CUSTOMS','RELEASED','IN_TRANSIT','DELIVERED','CLOSED','SUSPENDED')),
  created_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint transit_dossiers_org_reference_unique unique (organization_id, reference),
  constraint transit_dossiers_mission_unique unique (mission_id),
  constraint transit_dossiers_org_id_unique unique (organization_id, id)
);

create index if not exists transit_dossiers_org_status_idx
  on public.transit_dossiers (organization_id, dossier_status, created_at desc);
create index if not exists transit_dossiers_customs_status_idx
  on public.transit_dossiers (customs_status, updated_at desc);

create table if not exists public.transit_dossier_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete restrict,
  dossier_id uuid not null,
  event_type text not null check (event_type in (
    'DOSSIER_CREATED','DOCUMENT_REQUESTED','DOCUMENT_RECEIVED','DOCUMENT_VERIFIED',
    'CUSTOMS_DECLARATION_PREPARED','CUSTOMS_SUBMITTED','CUSTOMS_CONTROL_STARTED',
    'CUSTOMS_RELEASED','CUSTOMS_HELD','GOODS_DISPATCHED','GOODS_ARRIVED',
    'DELIVERY_CONFIRMED','DOSSIER_SUSPENDED','DOSSIER_REOPENED','NOTE'
  )),
  occurred_at timestamptz not null,
  recorded_at timestamptz not null default now(),
  actor_id uuid not null default auth.uid() references auth.users(id),
  evidence_id uuid references public.mission_evidence(id) on delete restrict,
  details text check (details is null or length(details) <= 4000),
  source_reference text,
  constraint transit_dossier_events_org_dossier_fk
    foreign key (organization_id, dossier_id)
    references public.transit_dossiers(organization_id, id)
);

create index if not exists transit_dossier_events_timeline_idx
  on public.transit_dossier_events (dossier_id, occurred_at, recorded_at);

insert into public.csi_permissions (code, description) values
  ('transit_dossier.create','Create transit dossiers linked to an authorized mission'),
  ('transit_dossier.read','Read transit dossiers and their event timeline'),
  ('transit_dossier.update','Update transit dossier metadata and record operational events')
on conflict (code) do update set description = excluded.description;

insert into public.csi_role_permissions (role_code, permission_code)
select role_code, permission_code
from (values
  ('operateur','transit_dossier.create'),
  ('operateur','transit_dossier.read'),
  ('operateur','transit_dossier.update'),
  ('repartiteur','transit_dossier.create'),
  ('repartiteur','transit_dossier.read'),
  ('repartiteur','transit_dossier.update'),
  ('consultation','transit_dossier.read'),
  ('auditeur','transit_dossier.read')
) as grants(role_code, permission_code)
on conflict (role_code, permission_code) do nothing;

alter table public.transit_dossiers enable row level security;
alter table public.transit_dossier_events enable row level security;

drop policy if exists transit_dossiers_select_authorized on public.transit_dossiers;
create policy transit_dossiers_select_authorized
on public.transit_dossiers for select to authenticated
using (private.has_permission(organization_id, 'transit_dossier.read'));

drop policy if exists transit_dossiers_insert_authorized on public.transit_dossiers;
create policy transit_dossiers_insert_authorized
on public.transit_dossiers for insert to authenticated
with check (
  created_by = (select auth.uid())
  and private.has_permission(organization_id, 'transit_dossier.create')
  and exists (
    select 1 from public.missions m
    where m.id = transit_dossiers.mission_id
      and m.organization_id = transit_dossiers.organization_id
  )
);

drop policy if exists transit_dossiers_update_authorized on public.transit_dossiers;
create policy transit_dossiers_update_authorized
on public.transit_dossiers for update to authenticated
using (private.has_permission(organization_id, 'transit_dossier.update'))
with check (
  private.has_permission(organization_id, 'transit_dossier.update')
  and exists (
    select 1 from public.missions m
    where m.id = transit_dossiers.mission_id
      and m.organization_id = transit_dossiers.organization_id
  )
);

drop policy if exists transit_dossier_events_select_authorized on public.transit_dossier_events;
create policy transit_dossier_events_select_authorized
on public.transit_dossier_events for select to authenticated
using (private.has_permission(organization_id, 'transit_dossier.read'));

drop policy if exists transit_dossier_events_insert_authorized on public.transit_dossier_events;
create policy transit_dossier_events_insert_authorized
on public.transit_dossier_events for insert to authenticated
with check (
  actor_id = (select auth.uid())
  and private.has_permission(organization_id, 'transit_dossier.update')
  and exists (
    select 1 from public.transit_dossiers d
    where d.id = transit_dossier_events.dossier_id
      and d.organization_id = transit_dossier_events.organization_id
  )
  and (
    evidence_id is null or exists (
      select 1 from public.transit_dossiers d
      join public.mission_evidence e on e.mission_id = d.mission_id
      where d.id = transit_dossier_events.dossier_id
        and d.organization_id = transit_dossier_events.organization_id
        and e.id = transit_dossier_events.evidence_id
    )
  )
);

revoke all on public.transit_dossiers from anon, authenticated;
revoke all on public.transit_dossier_events from anon, authenticated;
grant select, insert, update on public.transit_dossiers to authenticated;
grant select, insert on public.transit_dossier_events to authenticated;
