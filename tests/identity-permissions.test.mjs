import test from 'node:test';
import assert from 'node:assert/strict';
import { getPermissionCodes, hasPermission } from '../lib/identity/permissions.mjs';

test('permissions are resolved only from roles assigned to the organization membership', () => {
  const permissions = getPermissionCodes(
    ['operateur'],
    [
      { role_code: 'operateur', permission_code: 'mission.read' },
      { role_code: 'administrateur', permission_code: 'users.manage' },
      { role_code: 'operateur', permission_code: 'evidence.upload' }
    ]
  );
  assert.deepEqual(permissions, ['evidence.upload', 'mission.read']);
});

test('permission checks fail closed for unknown organizations and permissions', () => {
  const context = {
    user: { id: 'user-1', email: null },
    locale: 'fr',
    timezone: 'Africa/Dakar',
    organizations: [{
      organizationId: 'org-1',
      organizationName: 'Example',
      organizationSlug: 'example',
      roles: ['operateur'],
      permissions: ['mission.read']
    }]
  };
  assert.equal(hasPermission(context, 'org-1', 'mission.read'), true);
  assert.equal(hasPermission(context, 'org-2', 'mission.read'), false);
  assert.equal(hasPermission(context, 'org-1', 'users.manage'), false);
  assert.equal(hasPermission(context, '', 'mission.read'), false);
});
