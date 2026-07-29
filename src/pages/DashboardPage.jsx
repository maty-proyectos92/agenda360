import { useState } from 'react';
import {
  HiOutlineCalendarDays,
  HiOutlineClock,
  HiOutlineXCircle,
  HiOutlineUserPlus,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';
import Badge from '@/shared/components/ui/Badge';
import Avatar from '@/shared/components/ui/Avatar';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Buenos dias';
  if (hour < 19) return 'Buenas tardes';
  return 'Buenas noches';
}

const stats = [
  { id: 'turnos', label: 'Turnos del dia', value: 12, icon: HiOutlineCalendarDays, color: 'bg-primary-50 text-primary-600' },
  { id: 'pendientes', label: 'Pendientes', value: 4, icon: HiOutlineClock, color: 'bg-yellow-50 text-yellow-600' },
  { id: 'cancelaciones', label: 'Cancelaciones', value: 1, icon: HiOutlineXCircle, color: 'bg-red-50 text-red-600' },
  { id: 'clientes', label: 'Clientes nuevos', value: 8, icon: HiOutlineUserPlus, color: 'bg-green-50 text-green-600' },
];

const proximosTurnos = [
  { id: '1', hora: '09:00', cliente: 'Maria Lopez', profesional: 'Dr. Garcia', servicio: 'Consulta general', estado: 'confirmado' },
  { id: '2', hora: '09:30', cliente: 'Carlos Ruiz', profesional: 'Lic. Martinez', servicio: 'Evaluacion', estado: 'pendiente' },
  { id: '3', hora: '10:00', cliente: 'Ana Torres', profesional: 'Dr. Garcia', servicio: 'Control', estado: 'confirmado' },
  { id: '4', hora: '11:00', cliente: 'Luis Fernandez', profesional: 'Lic. Rodriguez', servicio: 'Sesion', estado: 'pendiente' },
  { id: '5', hora: '11:30', cliente: 'Sofia Diaz', profesional: 'Dr. Garcia', servicio: 'Consulta general', estado: 'en_curso' },
];

const actividadReciente = [
  { id: '1', texto: 'Turno confirmado para Maria Lopez', tiempo: 'Hace 5 min', tipo: 'success' },
  { id: '2', texto: 'Nuevo cliente registrado: Pedro Gomez', tiempo: 'Hace 15 min', tipo: 'info' },
  { id: '3', texto: 'Turno cancelado por Juan Martinez', tiempo: 'Hace 30 min', tipo: 'error' },
  { id: '4', texto: 'Servicio actualizado: Consulta general', tiempo: 'Hace 1 hora', tipo: 'default' },
  { id: '5', texto: 'Nuevo turno agendado para Ana Torres', tiempo: 'Hace 2 horas', tipo: 'info' },
];

const estadoBadgeVariant = {
  confirmado: 'success',
  pendiente: 'warning',
  en_curso: 'info',
  cancelado: 'error',
};

const estadoLabel = {
  confirmado: 'Confirmado',
  pendiente: 'Pendiente',
  en_curso: 'En curso',
  cancelado: 'Cancelado',
};

export default function DashboardPage() {
  const [userName] = useState('Martin');

  return (
    <div>
      <PageHeader
        title={`${getGreeting()}, ${userName}`}
        description="Resumen de tu dia"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className="card flex items-center gap-4">
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                <p className="text-xs text-text-secondary">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-base font-semibold text-text-primary mb-4">Proximos turnos</h2>
          <div className="flex flex-col divide-y divide-border">
            {proximosTurnos.map((turno) => (
              <div key={turno.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="text-sm font-medium text-text-primary w-12 shrink-0">
                  {turno.hora}
                </div>
                <Avatar name={turno.cliente} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{turno.cliente}</p>
                  <p className="text-xs text-text-secondary truncate">
                    {turno.servicio} - {turno.profesional}
                  </p>
                </div>
                <Badge variant={estadoBadgeVariant[turno.estado]}>
                  {estadoLabel[turno.estado]}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-base font-semibold text-text-primary mb-4">Actividad reciente</h2>
          <div className="flex flex-col divide-y divide-border">
            {actividadReciente.map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                  item.tipo === 'success' ? 'bg-success' :
                  item.tipo === 'error' ? 'bg-error' :
                  item.tipo === 'info' ? 'bg-info' :
                  'bg-text-tertiary'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">{item.texto}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{item.tiempo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
