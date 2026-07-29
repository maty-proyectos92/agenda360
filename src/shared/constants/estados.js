export const ESTADO_TURNO = {
  PENDIENTE: 'pendiente',
  CONFIRMADO: 'confirmado',
  EN_CURSO: 'en_curso',
  COMPLETADO: 'completado',
  CANCELADO: 'cancelado',
  NO_ASISTIO: 'no_asistio',
};

export const ESTADO_TURNO_LABELS = {
  pendiente: 'Pendiente',
  confirmado: 'Confirmado',
  en_curso: 'En curso',
  completado: 'Completado',
  cancelado: 'Cancelado',
  no_asistio: 'No asistió',
};

export const ESTADO_TURNO_COLORS = {
  pendiente: { bg: 'bg-yellow-100', text: 'text-yellow-800', dot: 'bg-yellow-500' },
  confirmado: { bg: 'bg-blue-100', text: 'text-blue-800', dot: 'bg-blue-500' },
  en_curso: { bg: 'bg-purple-100', text: 'text-purple-800', dot: 'bg-purple-500' },
  completado: { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500' },
  cancelado: { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-500' },
  no_asistio: { bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-500' },
};

export const ESTADO_EMPRESA = {
  ACTIVO: 'activo',
  SUSPENDIDO: 'suspendido',
  TRIAL: 'trial',
};
