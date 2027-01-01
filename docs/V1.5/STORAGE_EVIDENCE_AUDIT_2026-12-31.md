# Audit stockage des preuves — 31 décembre 2026

## Périmètre et méthode
Audit Supabase en lecture seule du bucket `kogoji-evidence`, des privilèges SQL de `storage.objects`, des politiques RLS Storage et des politiques de `public.mission_evidence`, `public.missions` et `public.mission_assignments`.

## Constats confirmés
- Bucket `kogoji-evidence` présent et privé.
- Limite de taille : 10 MiB.
- MIME autorisés : PDF, JPEG, PNG et WebP.
- RLS activé sur `storage.objects`, `missions`, `mission_assignments` et `mission_evidence`.
- Aucun objet stocké dans le bucket au moment de l'audit.
- `anon` possède explicitement INSERT, SELECT, UPDATE et DELETE sur `storage.objects`. Les politiques observées ciblent `authenticated`, mais les privilèges SQL directs accordés à anon sont excessifs et doivent être retirés.
- Les politiques Storage de lecture et d'envoi sont liées à `mission_evidence`, aux missions et aux affectations actives. Les politiques UPDATE et DELETE de Storage sont explicitement bloquées pour authenticated.
- La politique INSERT de `mission_evidence` contient deux prédicats tautologiques :
  - `m.organization_id = m.organization_id`
  - `a.mission_id = a.mission_id`
  Ils ne relient pas correctement la ligne de preuve à sa mission.

## Correction proposée
Le fichier `sql/008_storage_evidence_hardening_PROPOSAL.sql` :
1. retire les privilèges directs de `anon` sur `storage.objects` ;
2. remplace la politique INSERT de `mission_evidence` en liant explicitement `mission_id` et `organization_id` à la mission ou à l'affectation active ;
3. vérifie que le bucket demeure privé, que RLS est actif et que `anon` n'a plus de privilèges directs ;
4. s'exécute dans une transaction avec préconditions et exceptions en cas d'écart.

## Limites et précautions
- Le bucket et ses politiques actuelles sont raccordés au workflow historique des missions terrestres. Ce correctif ne crée pas encore un modèle de preuves maritimes V1.5 distinct.
- Aucun fichier n'existait dans le bucket lors de l'audit ; aucun test d'accès réel multi-utilisateurs n'a donc été possible.
- Le script ne modifie pas les lignes métier, les fichiers, les politiques de lecture, ni les règles de suppression.
- Les droits de `authenticated` sur `storage.objects` sont laissés inchangés.
- Le script est une proposition non exécutée. Une revue des cas multi-organisation et des tests JWT réels reste obligatoire avant production.

## Références techniques
- Supabase — Control access to Storage files: https://supabase.com/docs/guides/storage/security/access-control
- Supabase — Storage buckets: https://supabase.com/docs/guides/storage/buckets/fundamentals

**Statut : PROPOSITION — aucune modification Supabase appliquée dans le cadre de ce dépôt.**
