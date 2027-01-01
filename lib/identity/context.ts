import 'server-only';

import { createClient } from '../supabase/server';
import { getPermissionCodes } from './permissions.mjs';

type IdentityContext = {
  user: { id: string; email: string | null };
  locale: 'fr' | 'en' | 'wo';
  timezone: string;
  organizations: Array<{
    organizationId: string;
    organizationName: string;
    organizationSlug: string;
    roles: string[];
    permissions: string[];
  }>;
};

/**
 * Resolves the signed-in user, active organization memberships, assigned roles,
 * and effective permissions using the caller's Supabase session.
 *
 * All reads use the public anon key + session cookies. RLS remains authoritative.
 * Any query failure is fatal (fail closed); no service-role key is used.
 */
export async function getIdentityContext(): Promise<IdentityContext | null> {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) return null;
  const user = authData.user;

  const [membershipResult, preferenceResult] = await Promise.all([
    supabase
      .from('organization_memberships')
      .select('id, organization_id, status')
      .eq('user_id', user.id)
      .eq('status', 'active'),
    supabase
      .from('user_preferences')
      .select('preferred_locale, timezone')
      .eq('user_id', user.id)
      .maybeSingle()
  ]);

  if (membershipResult.error) throw new Error('IDENTITY_MEMBERSHIPS_UNAVAILABLE');
  if (preferenceResult.error) throw new Error('IDENTITY_PREFERENCES_UNAVAILABLE');

  const memberships = membershipResult.data ?? [];
  const membershipIds = memberships.map((item) => item.id);
  const organizationIds = [...new Set(memberships.map((item) => item.organization_id))];

  if (organizationIds.length === 0) {
    return {
      user: { id: user.id, email: user.email ?? null },
      locale: preferenceResult.data?.preferred_locale ?? 'fr',
      timezone: preferenceResult.data?.timezone ?? 'Africa/Dakar',
      organizations: []
    };
  }

  const [organizationResult, roleResult] = await Promise.all([
    supabase
      .from('organizations')
      .select('id, name, slug, status')
      .in('id', organizationIds)
      .eq('status', 'active'),
    supabase
      .from('membership_roles')
      .select('membership_id, role_code')
      .in('membership_id', membershipIds)
  ]);

  if (organizationResult.error) throw new Error('IDENTITY_ORGANIZATIONS_UNAVAILABLE');
  if (roleResult.error) throw new Error('IDENTITY_ROLES_UNAVAILABLE');

  const organizations = organizationResult.data ?? [];
  const roleRows = roleResult.data ?? [];
  const roleCodes = [...new Set(roleRows.map((row) => row.role_code))];

  const permissionResult = roleCodes.length
    ? await supabase
        .from('csi_role_permissions')
        .select('role_code, permission_code')
        .in('role_code', roleCodes)
    : { data: [], error: null };

  if (permissionResult.error) throw new Error('IDENTITY_PERMISSIONS_UNAVAILABLE');

  const organizationAccess = organizations.map((organization) => {
    const orgMemberships = memberships.filter(
      (membership) => membership.organization_id === organization.id
    );
    const orgMembershipIds = new Set(orgMemberships.map((membership) => membership.id));
    const orgRoles = roleRows
      .filter((row) => orgMembershipIds.has(row.membership_id))
      .map((row) => row.role_code);

    return {
      organizationId: organization.id,
      organizationName: organization.name,
      organizationSlug: organization.slug,
      roles: [...new Set(orgRoles)].sort(),
      permissions: getPermissionCodes(orgRoles, permissionResult.data ?? [])
    };
  });

  return {
    user: { id: user.id, email: user.email ?? null },
    locale: preferenceResult.data?.preferred_locale ?? 'fr',
    timezone: preferenceResult.data?.timezone ?? 'Africa/Dakar',
    organizations: organizationAccess
  };
}
