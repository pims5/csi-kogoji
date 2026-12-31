-- CSI | KƆGƆJI V1.5
-- PROPOSITION DE DURCISSEMENT DES ACL — NE PAS EXECUTER SANS REVUE
-- Audit du 31-12-2026 : les rôles API disposent de privilèges trop larges,
-- dont TRUNCATE, qui n'est pas soumis aux politiques RLS.
-- Ce script ne modifie aucune politique RLS et n'est pas encore appliqué.

begin;

-- 1. Retirer les privilèges implicites/explicites des rôles clients sur
--    les tables V1.5. L'accès sera réaccordé au strict nécessaire ci-dessous.
revoke all privileges on table
  public.port_workspaces,
  public.port_workspace_memberships,
  public.ports,
  public.data_sources,
  public.port_zones,
  public.infrastructure_assets,
  public.port_projects,
  public.asset_source_links,
  public.asset_reviews,
  public.documents,
  public.layer_catalog,
  public.legal_sources,
  public.regulatory_articles,
  public.regulatory_obligations,
  public.customs_regimes,
  public.tax_categories,
  public.port_tariffs,
  public.exemptions,
  public.regulatory_updates,
  public.compliance_checks,
  public.audit_events
from anon;

revoke all privileges on table
  public.port_workspaces,
  public.port_workspace_memberships,
  public.ports,
  public.data_sources,
  public.port_zones,
  public.infrastructure_assets,
  public.port_projects,
  public.asset_source_links,
  public.asset_reviews,
  public.documents,
  public.layer_catalog,
  public.legal_sources,
  public.regulatory_articles,
  public.regulatory_obligations,
  public.customs_regimes,
  public.tax_categories,
  public.port_tariffs,
  public.exemptions,
  public.regulatory_updates,
  public.compliance_checks,
  public.audit_events
from authenticated;

-- 2. Workspace : création, lecture et mise à jour selon les politiques RLS.
grant select, insert, update on table public.port_workspaces to authenticated;

-- 3. Memberships : lecture uniquement côté client.
--    Création/modification/révocation à fournir via opérations contrôlées OWNER/ADMIN.
grant select on table public.port_workspace_memberships to authenticated;

-- 4. Tables métier : les ACL autorisent les opérations de base,
--    les politiques RLS continuent de déterminer les lignes et rôles autorisés.
grant select, insert, update, delete on table
  public.ports,
  public.data_sources,
  public.port_zones,
  public.infrastructure_assets,
  public.port_projects,
  public.asset_source_links,
  public.asset_reviews,
  public.documents,
  public.layer_catalog,
  public.legal_sources,
  public.regulatory_articles,
  public.regulatory_obligations,
  public.customs_regimes,
  public.tax_categories,
  public.port_tariffs,
  public.exemptions,
  public.regulatory_updates,
  public.compliance_checks
to authenticated;

-- 5. Audit : lecture contrôlée par RLS, écriture réservée aux triggers
--    SECURITY DEFINER du schéma private.
grant select on table public.audit_events to authenticated;

-- 6. Garde-fous : aucun rôle client ne doit disposer de ces privilèges.
revoke truncate, references, trigger on table
  public.port_workspaces,
  public.port_workspace_memberships,
  public.ports,
  public.data_sources,
  public.port_zones,
  public.infrastructure_assets,
  public.port_projects,
  public.asset_source_links,
  public.asset_reviews,
  public.documents,
  public.layer_catalog,
  public.legal_sources,
  public.regulatory_articles,
  public.regulatory_obligations,
  public.customs_regimes,
  public.tax_categories,
  public.port_tariffs,
  public.exemptions,
  public.regulatory_updates,
  public.compliance_checks,
  public.audit_events
from anon, authenticated;

commit;

-- Vérification post-application à exécuter séparément :
-- select table_name, grantee, privilege_type
-- from information_schema.role_table_grants
-- where table_schema='public'
--   and table_name in (
--     'port_workspaces','port_workspace_memberships','ports','data_sources',
--     'port_zones','infrastructure_assets','port_projects','asset_source_links',
--     'asset_reviews','documents','layer_catalog','legal_sources',
--     'regulatory_articles','regulatory_obligations','customs_regimes',
--     'tax_categories','port_tariffs','exemptions','regulatory_updates',
--     'compliance_checks','audit_events'
--   )
--   and grantee in ('anon','authenticated')
-- order by table_name, grantee, privilege_type;
