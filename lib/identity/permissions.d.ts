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

export function hasPermission(context: IdentityContext, organizationId: string, permissionCode: string): boolean;
export function getPermissionCodes(roleCodes: string[], rolePermissionRows: Array<{role_code: string; permission_code: string}>): string[];
