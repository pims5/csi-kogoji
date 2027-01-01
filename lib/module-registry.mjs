/**
 * KƆGƆJI V1.5 module integration contract.
 * Metadata only: this registry does not grant access or replace Supabase RLS.
 */
export const moduleRegistry = Object.freeze([
  { id: 'identity', label: 'Identity & organisations', tables: ['organizations', 'organization_memberships', 'organization_relationships', 'user_preferences'], dependsOn: [] },
  { id: 'rbac', label: 'Roles & permissions', tables: ['csi_roles', 'csi_permissions', 'csi_role_permissions', 'membership_roles'], dependsOn: ['identity'] },
  { id: 'transport', label: 'Transport resources', tables: ['carrier_profiles', 'drivers', 'vehicles', 'transport_registry_events'], dependsOn: ['identity', 'rbac'] },
  { id: 'missions', label: 'Missions & assignments', tables: ['missions', 'mission_assignments', 'mission_resource_assignments', 'mission_status_events'], dependsOn: ['identity', 'rbac', 'transport'] },
  { id: 'tracking', label: 'Tracking & incidents', tables: ['mission_tracking_consents', 'mission_tracking_events', 'mission_incidents', 'mission_incident_events'], dependsOn: ['missions'] },
  { id: 'evidence', label: 'Evidence & documents', tables: ['mission_evidence', 'documents', 'data_sources'], dependsOn: ['missions', 'identity'] },
  { id: 'port-intelligence', label: 'Port intelligence', tables: ['port_workspaces', 'port_workspace_memberships', 'cities', 'ports', 'port_zones', 'infrastructure_assets', 'port_projects', 'asset_source_links', 'asset_reviews', 'layer_catalog'], dependsOn: ['identity', 'rbac', 'evidence'] },
  { id: 'route-network', label: 'Terrestrial route network', tables: ['land_routes', 'land_route_stops', 'land_route_events'], dependsOn: ['port-intelligence', 'missions', 'tracking', 'evidence'] },
  { id: 'regulatory', label: 'Regulatory, customs & taxation', tables: ['legal_sources', 'regulatory_articles', 'regulatory_obligations', 'customs_regimes', 'tax_categories', 'port_tariffs', 'exemptions', 'regulatory_updates', 'compliance_checks'], dependsOn: ['port-intelligence', 'evidence'] },
  { id: 'audit', label: 'Audit trail', tables: ['audit_events'], dependsOn: ['identity', 'rbac', 'missions', 'port-intelligence', 'route-network', 'regulatory'] }
]);

export function validateModuleRegistry(registry = moduleRegistry) {
  const ids = new Set(registry.map((module) => module.id));
  const errors = [];
  for (const module of registry) {
    for (const dependency of module.dependsOn) {
      if (!ids.has(dependency)) errors.push(`UNKNOWN_DEPENDENCY:${module.id}:${dependency}`);
    }
    if (!module.tables.length) errors.push(`NO_TABLES:${module.id}`);
  }
  return { ok: errors.length === 0, errors };
}

export function getModule(id, registry = moduleRegistry) {
  return registry.find((module) => module.id === id) ?? null;
}
