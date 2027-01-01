-- KƆGƆJI V1.5 — supporting indexes for terrestrial route foreign keys.
create index cities_source_id_idx on public.cities(source_id);
create index ports_workspace_city_idx on public.ports(workspace_id, city_id);
create index land_routes_workspace_origin_idx on public.land_routes(workspace_id, origin_port_id);
create index land_routes_workspace_destination_idx on public.land_routes(workspace_id, destination_port_id);
create index land_routes_source_id_idx on public.land_routes(source_id);
create index land_routes_created_by_idx on public.land_routes(created_by);
create index land_route_stops_workspace_city_idx on public.land_route_stops(workspace_id, city_id);
create index land_route_stops_workspace_port_idx on public.land_route_stops(workspace_id, port_id);
create index land_route_stops_source_id_idx on public.land_route_stops(source_id);
create index land_route_events_workspace_route_idx on public.land_route_events(workspace_id, route_id);
create index land_route_events_workspace_route_stop_idx on public.land_route_events(workspace_id, route_id, stop_id);
create index land_route_events_actor_id_idx on public.land_route_events(actor_id);
create index land_route_events_source_id_idx on public.land_route_events(source_id);
