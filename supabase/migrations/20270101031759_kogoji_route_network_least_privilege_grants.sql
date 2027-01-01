-- KƆGƆJI V1.5 — least-privilege grants for city and route tables.
revoke all privileges on table
  public.cities,
  public.land_routes,
  public.land_route_stops,
  public.land_route_events
from public, anon, authenticated;

grant select, insert, update, delete on
  public.cities,
  public.land_routes,
  public.land_route_stops
to authenticated;

grant select, insert on public.land_route_events to authenticated;
