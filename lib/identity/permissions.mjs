export function hasPermission(context, organizationId, permissionCode) {
  if (!organizationId || !permissionCode) return false;
  const organization = context.organizations.find(
    (item) => item.organizationId === organizationId
  );
  return organization?.permissions.includes(permissionCode) ?? false;
}

export function getPermissionCodes(roleCodes, rolePermissionRows) {
  const allowedRoles = new Set(roleCodes);
  return [...new Set(
    rolePermissionRows
      .filter((row) => allowedRoles.has(row.role_code))
      .map((row) => row.permission_code)
  )].sort();
}
