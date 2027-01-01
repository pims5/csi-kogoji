# KƆGƆJI V1.5 — Module integration contract

**Status:** first integration layer committed as application metadata. This is not a claim that the UI, APIs, Storage ACL or all workflows are live.

## Shared architecture

Every module uses the same authenticated Supabase session and organisation context. Module visibility in the UI is only presentation: authorization remains enforced by server-side checks and PostgreSQL RLS.

| Module | Existing data tables | Depends on |
|---|---|---|
| Identity | organizations, organization_memberships, organization_relationships, user_preferences | — |
| RBAC | csi_roles, csi_permissions, csi_role_permissions, membership_roles | Identity |
| Transport | carrier_profiles, drivers, vehicles, transport_registry_events | Identity, RBAC |
| Missions | missions, mission_assignments, mission_resource_assignments, mission_status_events | Identity, RBAC, Transport |
| Tracking | mission_tracking_consents, mission_tracking_events, mission_incidents, mission_incident_events | Missions |
| Evidence | mission_evidence, documents, data_sources | Missions, Identity |
| Port Intelligence | port_workspaces, port_workspace_memberships, cities, ports, port_zones, infrastructure_assets, port_projects, asset_source_links, asset_reviews, layer_catalog | Identity, RBAC, Evidence |
| Route Network | land_routes, land_route_stops, land_route_events | Port Intelligence, Missions, Tracking, Evidence |
| Regulatory | legal_sources, regulatory_articles, regulatory_obligations, customs_regimes, tax_categories, port_tariffs, exemptions, regulatory_updates, compliance_checks | Port Intelligence, Evidence |
| Audit | audit_events | Identity, RBAC, Missions, Port Intelligence, Route Network, Regulatory |

## Integration rules

1. **One identity context:** every protected request resolves the signed-in user, active organisation/workspace and effective permission before data access.
2. **No implicit cross-organisation access:** mission sharing requires an active assignment; port data remains workspace-scoped.
3. **Evidence is a shared provenance layer:** operational and regulatory documents retain source, uploader, review status and timestamps. A file URL is never treated as proof of authorization.
4. **Regulatory data is jurisdiction-bound:** legal source → article → obligation / customs regime / tax category / tariff / exemption → compliance check. Amounts and rates must retain legal source, effective dates, currency/unit and verification status.
5. **Audit is append-only in product workflows:** sensitive actions record actor, workspace, target, action and timestamp; no client-side audit bypass.
6. **Tracking is consent-gated:** location collection must have a valid mission tracking consent and remain mission-scoped.
7. **Three locales:** FR/EN/WO are presentation locales; business records are not duplicated per language.
8. **No invented metrics:** dashboards aggregate verified records only and show pending/unverified counts separately.

## Verified foundation snapshot

At the 2027-01-01 integration review, Supabase exposed the expected public domain tables and RLS was enabled on the listed tables. The project already contains 26 permission codes and five legacy role codes. The V1.5 port/regulatory foundation exists alongside the terrestrial mission workflow. The city registry and terrestrial route network now provide workspace-scoped city-to-port links, route endpoints, ordered stops and append-only route events. A complete mission execution UI and live tracking integration remain separate work.

## Known blockers and boundaries

- SQL 008 did not apply: its transaction failed because the current SQL execution context cannot revoke the direct ACL entry on `storage.objects` owned by `supabase_storage_admin`. No partial changes were committed.
- The legacy `mission_evidence` INSERT policy still needs a separate owner-authorized correction and verification.
- No assumption is made that maritime port calls, cargo, customs declarations, tariffs or payments are operationally integrated with mission execution until the relevant workflow and permissions are implemented and tested.
- The repository currently contains a Next.js package manifest and domain/test files, but no complete application route tree or deployed production integration. This registry is the first shared contract, not a finished UI.

## Next implementation sequence

1. Add a server-only Supabase client/session boundary and typed repository adapters.
2. Add workspace/organisation context resolver with RLS-backed authorization tests.
3. Connect the mission/evidence and port/regulatory read workflows using verified foreign keys only.
4. Populate city and port records only from verified official sources; keep all unverified entries visibly marked.
5. Add route planning and route-event workflows with sequence validation, evidence references and workspace-scoped authorization.
6. Implement audit events and tracking consent checks in server actions.
7. Add FR/EN/WO navigation and empty/error/loading states.
8. Run build, typecheck, unit tests, RLS/advisor review and end-to-end tests before deployment.

**PREUVE D’ABORD — CSI | CƆUSƆUM INC**


## City and terrestrial route network

Applied database migrations: `20270101031617_kogoji_city_and_terrestrial_route_network.sql`, `20270101031640_kogoji_route_event_stop_integrity.sql`, `20270101031745_kogoji_route_network_foreign_key_indexes.sql` and `20270101031759_kogoji_route_network_least_privilege_grants.sql`.

The database now contains:
- `cities`: workspace-scoped city registry with country code, administrative areas, optional coordinates, source provenance and verification status.
- `ports.city_id`: explicit city attachment, constrained to the same workspace as the port.
- `land_routes`: named terrestrial corridors between two registered ports in the same workspace.
- `land_route_stops`: ordered, workspace-consistent route stages linked to either a city or a port, with planned arrival/departure times and source provenance.
- `land_route_events`: append-only operational event log for departures, arrivals, controls, incidents, document checks and delivery.

All four new tables have RLS enabled. Direct privileges are revoked from `anon` and `PUBLIC`; authenticated access is limited to the required table operations. Read access is limited to workspace members; editing requires OWNER, ADMIN or EDITOR; route events are insert-only for authenticated editors at both the SQL-grant and RLS-policy layers. Foreign-key indexes were added for the new relationships. Composite foreign keys prevent cross-workspace route, city and port references. The schema contains no seeded ports, cities, routes, coordinates, distances or travel-time estimates: those must come from verified sources.

Route records are corridor definitions, not proof that a particular vehicle has travelled them. Mission-level execution, driver GPS and real-time tracking require separate consent-gated integration.
