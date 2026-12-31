# Audit technique KƆGƆJI V1.5 — Supabase

Date de contrôle : 31 décembre 2026  
Projet : csi-kogoji (`rpuzqxsstvbapzzjzlbr`)  
Périmètre : schéma public, politiques RLS, privilèges SQL, fonctions, triggers, Storage et advisors.  
Nature : audit en lecture seule. Aucun changement n'a été exécuté sur Supabase.

## 1. Résumé

- Les 21 tables de la fondation Port Intelligence / Regulatory Intelligence existent.
- RLS est activé sur ces 21 tables.
- L'advisor sécurité Supabase ne retourne aucun finding au moment du contrôle.
- Les privilèges SQL observés sont néanmoins trop larges : `anon` et `authenticated` possèdent notamment `TRUNCATE` sur la plupart des tables métier V1.5. RLS ne protège pas contre `TRUNCATE`.
- Les données portuaires et réglementaires de référence ne sont pas encore initialisées : les tables vérifiées sont vides et aucun workspace n'existe.
- Le bucket `kogoji-evidence` existe et est privé.
- Plusieurs tables importantes ne possèdent pas de trigger d'audit.

L'absence de finding dans l'advisor sécurité ne signifie donc pas que la configuration est prête pour la production : l'inspection directe des privilèges révèle un risque que le contrôle automatisé n'a pas signalé.

## 2. Constats

### S1 — Critique : privilèges TRUNCATE accordés aux rôles API

Les privilèges SQL inspectés montrent `TRUNCATE` accordé à `anon` et à `authenticated` sur les tables métier V1.5, notamment ports, sources, documents, tarifs, fiscalité, conformité et workspaces.

Le privilège `TRUNCATE` n'est pas filtré par les politiques RLS. Une politique `TO authenticated` ne neutralise donc pas un privilège SQL TRUNCATE accordé au rôle. L'exposition effective dépend aussi de l'exposition Data API et du chemin d'accès, mais l'ACL doit être corrigée avant toute mise en service.

Action proposée :
- retirer tous les privilèges directs de `anon` sur les 21 tables V1.5 ;
- retirer tous les privilèges directs de `authenticated`, puis accorder uniquement les opérations nécessaires ;
- ne jamais accorder `TRUNCATE`, `TRIGGER` ou `REFERENCES` aux rôles clients ;
- conserver les contrôles de lignes RLS comme seconde couche, pas comme remplacement des ACL.

Le SQL de remédiation proposé est dans `sql/007_v15_privilege_hardening_PROPOSAL.sql`. Il n'a pas été exécuté.

### S2 — Élevé : couverture d'audit incomplète

Des triggers `private.capture_port_audit()` sont présents sur les tables métier principales, notamment documents, sources, tarifs, fiscalité, conformité, actifs, projets, zones et textes réglementaires.

Aucun trigger d'audit correspondant n'a été trouvé sur :
- `asset_reviews` ;
- `asset_source_links` ;
- `layer_catalog` ;
- `port_workspace_memberships` ;
- `port_workspaces`.

L'absence de trigger sur `audit_events` est intentionnelle pour éviter une récursion d'audit.

Action proposée : ajouter des triggers sur les quatre tables métier listées et définir une trace dédiée pour les événements de cycle de vie des workspaces. Vérifier que les événements de sécurité sont conservés même lors d'une révocation d'accès.

### S3 — Élevé : gestion des membres incomplète

La table `port_workspace_memberships` ne possède qu'une politique SELECT. Cela limite les opérations client, ce qui est prudent, mais aucun parcours contrôlé d'invitation, d'activation, de suspension ou de révocation n'est encore fourni par ces politiques.

Action proposée : concevoir des opérations dédiées réservées à OWNER/ADMIN, avec vérification de l'appartenance, contrôle des rôles attribuables et journalisation. Ne pas ajouter un droit INSERT générique à tous les membres.

### S4 — Moyen : 36 clés étrangères sans index couvrant

L'advisor performance signale 36 clés étrangères sans index couvrant, dont plusieurs dans les nouvelles tables V1.5. Cela peut dégrader les jointures et les suppressions/mises à jour référentielles lorsque les volumes augmenteront.

Action proposée : examiner les colonnes de clés étrangères une par une et créer uniquement les index manquants utiles. Ne pas supprimer les index signalés « unused » : la base est encore vide et les statistiques d'usage sont prématurées.

### S5 — Moyen : espace de travail et données de référence non initialisés

Les vérifications ont trouvé zéro workspace, zéro port, zéro source et zéro document dans les tables contrôlées. Le contexte SQL administrateur ne possède pas de `auth.uid()`.

Action proposée : créer le premier workspace depuis une session utilisateur authentifiée dans l'application. Le trigger existant `private.bootstrap_port_workspace_owner()` crée automatiquement l'appartenance OWNER. Ne pas créer un propriétaire fictif depuis la session SQL admin.

### S6 — À vérifier avant production : stockage documentaire

Le bucket `kogoji-evidence` est privé, avec limite de 10 MiB et types PDF/JPEG/PNG/WebP. Les politiques Storage n'ont pas été auditées dans ce contrôle. La confidentialité du bucket seul ne prouve pas que les chemins objets sont isolés par workspace.

Action proposée : auditer `storage.objects` et exiger un chemin contenant l'identifiant du workspace, une appartenance active et une autorisation métier. Les liens signés doivent être de courte durée.

## 3. Éléments positifs observés

- RLS activé sur les 21 tables de la fondation.
- Les politiques de lecture des données portuaires et réglementaires vérifient l'appartenance active et le rôle du workspace.
- Les politiques UPDATE observées utilisent `USING` et `WITH CHECK`.
- `private.has_port_role()` vérifie `auth.uid() IS NOT NULL`, l'appartenance ACTIVE et le rôle attendu.
- Les fonctions SECURITY DEFINER examinées sont dans le schéma non exposé `private`, avec `search_path` vide et références qualifiées.
- Le bucket de preuves est privé.
- Aucun finding de l'advisor sécurité au moment du contrôle.

## 4. Matrice d'acceptation avant production

| Contrôle | État |
|---|---|
| RLS sur 21/21 tables | Conforme |
| ACL sans TRUNCATE pour rôles clients | Bloquant |
| Aucune ACL métier directe pour anon | Bloquant |
| Audit des tables critiques | À compléter |
| Gestion sécurisée des membres | À concevoir |
| Index FK manquants | À traiter avant montée en charge |
| Politiques Storage par workspace | À auditer |
| Workspace initial créé par utilisateur authentifié | En attente |
| Tests RLS multi-utilisateurs réels | À réaliser |
| Tests de bout en bout application | À réaliser |

## 5. Plan de tests

Les tests automatisés doivent couvrir :
1. accès anonyme refusé ;
2. membre d'un workspace A incapable de lire ou modifier les lignes du workspace B ;
3. VIEWER en lecture seule ;
4. EDITOR sans droit de suppression ;
5. ADMIN/OWNER autorisés selon la matrice métier ;
6. AUDITOR capable de lire l'audit mais pas de modifier les données métier ;
7. changement de rôle et révocation immédiatement pris en compte ;
8. événements sensibles présents dans l'audit ;
9. documents privés inaccessibles sans appartenance ;
10. valeurs réglementaires expirées non affichées comme actuelles.

Les tests statiques du dépôt ne remplacent pas les tests d'intégration avec deux comptes authentifiés distincts.

## 6. Limites

Cet audit n'a pas exécuté de mutation Supabase, n'a pas testé de requêtes avec des JWT d'utilisateurs réels, n'a pas inspecté les politiques `storage.objects` et ne constitue pas une certification de sécurité. Le SQL de remédiation est une proposition à examiner avant exécution.
