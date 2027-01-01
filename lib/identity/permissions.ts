export type OrganizationAccess = {
  organizationId: string;
  organizationName: string;
  organizationSlug: string;
  roles: string[];
  permissions: string[];
};

export type IdentityContext = {
  user: { id: string; email: string | null };
  locale: 'fr' | 'en' | 'wo';
  timezone: string;
  organizations: OrganizationAccess[];
};

export function hasPermission(
  context: IdentityContext,
  organizationId: string,
  permissionCode: string
): boolean {
  if (!organizationId || !permissionCode) return false;
  const organization = context.organizations.find(
    (item) => item.organizationId === organizationId
  );
  return organization?.permissions.includes(permissionCode) ?? false;
}

export function getPermissionCodes(
  roleCodes: string[],
  rolePermissionRows: Array<{ role_code: string; permission_code: string }>
): string[] {
  const allowedRoles = new Set(roleCodes);
  return [...new Set(
    rolePermissionRows
      .filter((row) => allowedRoles.has(row.role_code))
      .map((row) => row.permission_code)
  )].sort();
}
