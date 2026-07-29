import { usePermissions } from './usePermissions';

export function Can({ do: permiso, children, fallback = null }) {
  const { can } = usePermissions();

  if (!can(permiso)) return fallback;

  return children;
}
