-- KƆGƆJI V1.5 — city registry and terrestrial route network
-- Applied to Supabase project rpuzqxsstvbapzzjzlbr on 2027-01-01.
-- No demo locations, coordinates, routes, distances or durations are seeded.

create table public.cities (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.port_workspaces(id) on delete restrict,
  country_code char(2) not null check (country_code ~ '^[A-Z]{2}$'),
  name text not null check (length(btrim(name)) between 2 and 160),
  admin_area_1 text,
  admin_area_2 text,
  latitude numeric(9,6) check (latitude between -90 and 90),
  longitude numeric(9,6) check (longitude between -180 and 180),
  source_id uuid references public.data_sources(id) on delete set null,
  verification_status text not null default 'UNVERIFIED'
    check (verification_status in ('VERIFIED','UNVERIFIED','DISPUTED','EXPIRED')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, id)
);

create unique index cities_workspace_country_name_admin_uq
  on public.cities (workspace_id, country_code, lower(name), coalesce(lower(admin_area_1), ''));

alter table public.ports
  add column city_id uuid,
  add constraint ports_workspace_id_id_key unique (workspace_id, id),
  add constraint ports_city_same_workspace_fkey
    foreign key (workspace_id, city_id) references public.cities(workspace_id, id) on delete restrict,
  add constraint ports_type_supported_check
    check (port_type in ('SEAPORT','DRY_PORT','BORDER_POST','LOGISTICS_PLATFORM','MULTIMODAL_TERMINAL','SPECIALIZED_DEPOT','INLAND_TERMINAL'));

create table public.land_routes (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.port_workspaces(id) on delete restrict,
  code text not null check (length(btrim(code)) between 2 and 48),
  name text not null check (length(btrim(name)) between 2 and 180),
  origin_port_id uuid not null,
  destination_port_id uuid not null,
  description text,
  status text not null default 'DRAFT'
    check (status in ('DRAFT','UNDER_REVIEW','VERIFIED','ACTIVE','SUSPENDED','RETIRED')),
  source_id uuid references public.data_sources(id) on delete set null,
  verification_status text not null default 'UNVERIFIED'
    check (verification_status in ('VERIFIED','UNVERIFIED','DISPUTED','EXPIRED')),
  created_by uuid not null default auth.uid() references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, id),
  unique (workspace_id, code),
  check (origin_port_id <> destination_port_id),
  foreign key (workspace_id, origin_port_id) references public.ports(workspace_id, id) on delete restrict,
  foreign key (workspace_id, destination_port_id) references public.ports(workspace_id, id) on delete restrict
);

create table public.land_route_stops (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.port_workspaces(id) on delete restrict,
  route_id uuid not null,
  sequence_no integer not null check (sequence_no > 0),
  stop_type text not null
    check (stop_type in ('CITY','PORT','BORDER_CONTROL','CUSTOMS_CONTROL','CHECKPOINT','LOGISTICS_HUB','DELIVERY')),
  city_id uuid,
  port_id uuid,
  label text not null check (length(btrim(label)) between 2 and 180),
  planned_arrival_at timestamptz,
  planned_departure_at timestamptz,
  notes text,
  source_id uuid references public.data_sources(id) on delete set null,
  verification_status text not null default 'UNVERIFIED'
    check (verification_status in ('VERIFIED','UNVERIFIED','DISPUTED','EXPIRED')),
  created_at timestamptz not null default now(),
  unique (workspace_id, id),
  unique (route_id, sequence_no),
  unique (workspace_id, route_id, id),
  check ((city_id is not null)::integer + (port_id is not null)::integer = 1),
  check (planned_arrival_at is null or planned_departure_at is null or planned_departure_at >= planned_arrival_at),
  foreign key (workspace_id, route_id) references public.land_routes(workspace_id, id) on delete restrict,
  foreign key (workspace_id, city_id) references public.cities(workspace_id, id) on delete restrict,
  foreign key (workspace_id, port_id) references public.ports(workspace_id, id) on delete restrict
);

create table public.land_route_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.port_workspaces(id) on delete restrict,
  route_id uuid not null,
  stop_id uuid,
  event_type text not null
    check (event_type in ('DEPARTED','ARRIVED','CONTROL_STARTED','CONTROL_CLEARED','INCIDENT_REPORTED','DOCUMENT_CHECKED','DELIVERED','NOTE')),
  occurred_at timestamptz not null,
  recorded_at timestamptz not null default now(),
  actor_id uuid default auth.uid() references auth.users(id) on delete restrict,
  evidence_reference text,
  source_id uuid references public.data_sources(id) on delete set null,
  details jsonb not null default '{}'::jsonb,
  verification_status text not null default 'UNVERIFIED'
    check (verification_status in ('VERIFIED','UNVERIFIED','DISPUTED')),
  foreign key (workspace_id, route_id) references public.land_routes(workspace_id, id) on delete restrict,
  foreign key (workspace_id, route_id, stop_id)
    references public.land_route_stops(workspace_id, route_id, id) on delete restrict
);

create index land_routes_workspace_status_idx on public.land_routes(workspace_id, status);
create index land_route_stops_route_sequence_idx on public.land_route_stops(route_id, sequence_no);
create index land_route_events_route_occurred_idx on public.land_route_events(route_id, occurred_at desc);
create index cities_workspace_country_idx on public.cities(workspace_id, country_code, name);

alter table public.cities enable row level security;
alter table public.land_routes enable row level security;
alter table public.land_route_stops enable row level security;
alter table public.land_route_events enable row level security;

create policy cities_read_member on public.cities for select to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR','ANALYST','VIEWER','AUDITOR']));
create policy cities_insert_editor on public.cities for insert to authenticated
  with check (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']));
create policy cities_update_editor on public.cities for update to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']))
  with check (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']));
create policy cities_delete_admin on public.cities for delete to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN']));

create policy land_routes_read_member on public.land_routes for select to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR','ANALYST','VIEWER','AUDITOR']));
create policy land_routes_insert_editor on public.land_routes for insert to authenticated
  with check (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']));
create policy land_routes_update_editor on public.land_routes for update to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']))
  with check (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']));
create policy land_routes_delete_admin on public.land_routes for delete to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN']));

create policy land_route_stops_read_member on public.land_route_stops for select to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR','ANALYST','VIEWER','AUDITOR']));
create policy land_route_stops_insert_editor on public.land_route_stops for insert to authenticated
  with check (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']));
create policy land_route_stops_update_editor on public.land_route_stops for update to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']))
  with check (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']));
create policy land_route_stops_delete_admin on public.land_route_stops for delete to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN']));

create policy land_route_events_read_member on public.land_route_events for select to authenticated
  using (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR','ANALYST','VIEWER','AUDITOR']));
create policy land_route_events_insert_editor on public.land_route_events for insert to authenticated
  with check (private.has_port_role(workspace_id, array['OWNER','ADMIN','EDITOR']));

grant select, insert, update, delete on public.cities, public.land_routes, public.land_route_stops to authenticated;
grant select, insert on public.land_route_events to authenticated;
