-- CSI | KƆGƆJI — Storage evidence hardening proposal
-- Status: PROPOSAL ONLY — DO NOT EXECUTE WITHOUT EXPLICIT APPROVAL.
-- Target: Supabase project csi-kogoji (rpuzqxsstvbapzzjzlbr)
-- Scope: legacy mission_evidence integration used by the current private evidence bucket.
-- No rows or storage objects are modified by this script.

begin;

-- Preconditions: fail closed if the expected legacy objects/policies are absent.
do $preflight$
begin
  if to_regclass('storage.objects') is null
     or to_regclass('public.mission_evidence') is null
     or to_regclass('public.missions') is null
     or to_regclass('public.mission_assignments') is null then
    raise exception 'Preflight failed: required evidence tables are missing';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'mission_evidence'
      and policyname = 'mission_evidence_insert_by_uploader'
      and cmd = 'INSERT'
  ) then
    raise exception 'Preflight failed: expected mission_evidence INSERT policy not found';
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'kogoji_evidence_upload'
      and cmd = 'INSERT'
  ) then
    raise exception 'Preflight failed: expected Storage upload policy not found';
  end if;
end
$preflight$;

-- 1. Remove explicit anonymous access to Storage object metadata/API operations.
-- Authenticated privileges remain unchanged; RLS continues to decide row access.
revoke all privileges on table storage.objects from anon;

-- 2. Replace the defective evidence INSERT predicate.
-- The old policy compared mission/assignment columns to themselves, which is
-- tautological and failed to bind the evidence row to its real mission.
drop policy mission_evidence_insert_by_uploader on public.mission_evidence;

create policy mission_evidence_insert_by_uploader
on public.mission_evidence
for insert
to authenticated
with check (
  uploaded_by = (select auth.uid())
  and status = 'pending'
  and verified_by is null
  and verified_at is null
  and (
    exists (
      select 1
      from public.missions as m
      where m.id = mission_evidence.mission_id
        and m.organization_id = mission_evidence.organization_id
        and private.has_permission(
          m.organization_id,
          'evidence.upload'
        )
    )
    or exists (
      select 1
      from public.mission_assignments as a
      where a.mission_id = mission_evidence.mission_id
        and a.provider_organization_id = mission_evidence.organization_id
        and a.status = 'active'
        and private.has_permission(
          a.provider_organization_id,
          'evidence.upload'
        )
    )
  )
);

-- 3. Explicitly assert that the bucket remains private and Storage RLS is on.
do $verify$
begin
  if not exists (
    select 1 from storage.buckets
    where id = 'kogoji-evidence' and public = false
  ) then
    raise exception 'Verification failed: kogoji-evidence bucket is missing or public';
  end if;

  if not exists (
    select 1
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'storage'
      and c.relname = 'objects'
      and c.relrowsecurity = true
  ) then
    raise exception 'Verification failed: RLS is not enabled on storage.objects';
  end if;

  -- Inspect direct ACL entries only. has_table_privilege() is unsuitable
  -- in this administrative session because postgres is a member of anon.
  if exists (
    select 1
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    cross join lateral aclexplode(coalesce(c.relacl, acldefault('r', c.relowner))) acl
    join pg_roles grantee on grantee.oid = acl.grantee
    where n.nspname = 'storage'
      and c.relname = 'objects'
      and grantee.rolname = 'anon'
  ) then
    raise exception 'Verification failed: anon still has a direct ACL entry on storage.objects';
  end if;
end
$verify$;

commit;

-- Post-apply evidence queries (run separately after successful commit):
-- select grantee, privilege_type
-- from information_schema.role_table_grants
-- where table_schema = 'storage' and table_name = 'objects'
--   and grantee in ('anon', 'authenticated', 'PUBLIC')
-- order by grantee, privilege_type;
--
-- select policyname, cmd, roles, qual, with_check
-- from pg_policies
-- where (schemaname, tablename) in
--   (('storage', 'objects'), ('public', 'mission_evidence'))
-- order by schemaname, tablename, policyname;
--
-- select id, public, file_size_limit, allowed_mime_types
-- from storage.buckets where id = 'kogoji-evidence';
