-- KƆGƆJI V1.5 — evidence-first administrative area metadata.
-- Store area separately from city coordinates and keep the boundary scope explicit.

alter table public.cities
  add column if not exists area_km2 numeric(14,4),
  add column if not exists area_scope text,
  add column if not exists area_reference_date date,
  add column if not exists area_method text,
  add column if not exists area_source_id uuid;

alter table public.cities
  add constraint cities_area_km2_positive
    check (area_km2 is null or area_km2 > 0),
  add constraint cities_area_scope_valid
    check (area_scope is null or area_scope in (
      'MUNICIPALITY',
      'DEPARTMENT',
      'ADMINISTRATIVE_AREA',
      'URBAN_EXTENT',
      'METROPOLITAN_AREA'
    )),
  add constraint cities_area_source_same_workspace_fkey
    foreign key (workspace_id, area_source_id)
    references public.data_sources (workspace_id, id)
    on delete restrict;

create index if not exists cities_workspace_area_source_idx
  on public.cities (workspace_id, area_source_id)
  where area_source_id is not null;

comment on column public.cities.area_km2 is
  'Surface area in square kilometres; null until supported by a traceable source.';
comment on column public.cities.area_scope is
  'Boundary scope of area_km2: municipality, department, administrative area, urban extent, or metropolitan area.';
comment on column public.cities.area_reference_date is
  'Reference date or edition of the administrative/geospatial boundary used for the area.';
comment on column public.cities.area_method is
  'Methodology or boundary dataset used to determine the area.';
comment on column public.cities.area_source_id is
  'Workspace-scoped source record supporting area_km2; separate from the city identity/location source.';
