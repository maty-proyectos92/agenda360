import { useCallback } from 'react';
import { useAuth } from '../auth/useAuth';
import { tienePermiso } from './roles';

export function usePermissions() {
  const { rol } = useAuth();

  const can = useCallback(
    (permiso) => {
      if (!rol) return false;
      return tienePermiso(rol, permiso);
    },
    [rol]
  );

  const canAny = useCallback(
    (permisos) => {
      if (!rol) return false;
      return permisos.some((p) => tienePermiso(rol, p));
    },
    [rol]
  );

  const canAll = useCallback(
    (permisos) => {
      if (!rol) return false;
      return permisos.every((p) => tienePermiso(rol, p));
    },
    [rol]
  );

  return { can, canAny, canAll, rol };
}
