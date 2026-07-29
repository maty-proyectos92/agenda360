import { Navigate } from 'react-router-dom';
import { usePermissions } from '@/core/permissions/usePermissions';

export default function RequirePermission({ permission, children }) {
  const { can } = usePermissions();

  if (permission && !can(permission)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
