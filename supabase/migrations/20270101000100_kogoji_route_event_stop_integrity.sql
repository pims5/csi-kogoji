-- KƆGƆJI V1.5 — ensure route events can only reference a stop on the same route.
alter table public.land_route_stops
  add constraint land_route_stops_workspace_route_id_id_key unique (workspace_id, route_id, id);

alter table public.land_route_events
  drop constraint land_route_events_workspace_id_stop_id_fkey,
  add constraint land_route_events_stop_same_route_fkey
    foreign key (workspace_id, route_id, stop_id)
    references public.land_route_stops(workspace_id, route_id, id)
    on delete restrict;
