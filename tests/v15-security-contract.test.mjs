import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const sql = await readFile(
  new URL('../sql/007_v15_privilege_hardening_PROPOSAL.sql', import.meta.url),
  'utf8'
);

test('ACL proposal removes all direct privileges from anon', () => {
  assert.match(sql, /from anon;/i);
  assert.match(sql, /revoke all privileges on table/i);
});

test('ACL proposal removes broad authenticated grants before least privilege grants', () => {
  assert.match(sql, /from authenticated;/i);
  assert.match(sql, /grant select on table public\.port_workspace_memberships to authenticated/i);
  assert.match(sql, /grant select on table public\.audit_events to authenticated/i);
});

test('ACL proposal explicitly revokes RLS-bypassing TRUNCATE from client roles', () => {
  assert.match(sql, /revoke truncate, references, trigger on table[\s\S]*from anon, authenticated;/i);
});

test('ACL proposal preserves RLS as the row-level authorization layer', () => {
  assert.match(sql, /politiques RLS/i);
  assert.match(sql, /grant select, insert, update, delete on table/i);
});

test('ACL proposal is clearly marked as not yet applied', () => {
  assert.match(sql, /NE PAS EXECUTER SANS REVUE/i);
});
