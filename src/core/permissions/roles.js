export const ROLES = {
  ADMINISTRADOR: 'administrador',
  SUPERVISOR: 'supervisor',
  RECEPCIONISTA: 'recepcionista',
  PROFESIONAL: 'profesional',
};

export const PERMISOS = {
  'turnos.ver': ['administrador', 'supervisor', 'recepcionista', 'profesional'],
  'turnos.crear': ['administrador', 'supervisor', 'recepcionista'],
  'turnos.editar': ['administrador', 'supervisor', 'recepcionista'],
  'turnos.cancelar': ['administrador', 'supervisor', 'recepcionista'],
  'turnos.eliminar': ['administrador'],

  'clientes.ver': ['administrador', 'supervisor', 'recepcionista', 'profesional'],
  'clientes.crear': ['administrador', 'supervisor', 'recepcionista'],
  'clientes.editar': ['administrador', 'supervisor', 'recepcionista'],
  'clientes.eliminar': ['administrador'],

  'profesionales.ver': ['administrador', 'supervisor', 'recepcionista'],
  'profesionales.crear': ['administrador', 'supervisor'],
  'profesionales.editar': ['administrador', 'supervisor'],
  'profesionales.eliminar': ['administrador'],

  'servicios.ver': ['administrador', 'supervisor', 'recepcionista', 'profesional'],
  'servicios.crear': ['administrador', 'supervisor'],
  'servicios.editar': ['administrador', 'supervisor'],
  'servicios.eliminar': ['administrador'],

  'sucursales.ver': ['administrador', 'supervisor', 'recepcionista'],
  'sucursales.crear': ['administrador'],
  'sucursales.editar': ['administrador'],

  'configuracion.ver': ['administrador', 'supervisor'],
  'configuracion.editar': ['administrador'],

  'reportes.ver': ['administrador', 'supervisor'],

  'equipo.ver': ['administrador', 'supervisor'],
  'equipo.invitar': ['administrador'],
  'equipo.editar_rol': ['administrador'],
};

export function tienePermiso(rol, permiso) {
  const rolesPermitidos = PERMISOS[permiso];
  if (!rolesPermitidos) return false;
  return rolesPermitidos.includes(rol);
}

export const ROLES_LABELS = {
  administrador: 'Administrador',
  supervisor: 'Supervisor',
  recepcionista: 'Recepcionista',
  profesional: 'Profesional',
};
