import { useState } from 'react';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineCalendarDays,
  HiOutlinePlus,
  HiOutlineFunnel,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';
import Button from '@/shared/components/ui/Button';
import DataTable from '@/shared/components/data/DataTable';
import EmptyState from '@/shared/components/feedback/EmptyState';
import { usePermissions } from '@/core/permissions/usePermissions';
import {
  ESTADO_TURNO,
  ESTADO_TURNO_LABELS,
  ESTADO_TURNO_COLORS,
} from '@/shared/constants/estados';

const turnosMock = [
  { id: '1', fecha: '2026-07-29 09:00', cliente: 'Maria Lopez', profesional: 'Dr. Garcia', servicio: 'Consulta general', estado: 'confirmado' },
  { id: '2', fecha: '2026-07-29 09:30', cliente: 'Carlos Ruiz', profesional: 'Lic. Martinez', servicio: 'Evaluacion', estado: 'pendiente' },
  { id: '3', fecha: '2026-07-29 10:00', cliente: 'Ana Torres', profesional: 'Dr. Garcia', servicio: 'Control', estado: 'en_curso' },
  { id: '4', fecha: '2026-07-29 11:00', cliente: 'Luis Fernandez', profesional: 'Lic. Rodriguez', servicio: 'Sesion', estado: 'completado' },
  { id: '5', fecha: '2026-07-29 11:30', cliente: 'Sofia Diaz', profesional: 'Dr. Garcia', servicio: 'Consulta general', estado: 'cancelado' },
  { id: '6', fecha: '2026-07-29 14:00', cliente: 'Pedro Gomez', profesional: 'Lic. Martinez', servicio: 'Evaluacion', estado: 'pendiente' },
  { id: '7', fecha: '2026-07-30 08:00', cliente: 'Laura Mendez', profesional: 'Dr. Perez', servicio: 'Limpieza dental', estado: 'confirmado' },
];

function EstadoBadge({ estado }) {
  const colors = ESTADO_TURNO_COLORS[estado] || {};
  const label = ESTADO_TURNO_LABELS[estado] || estado;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.bg || ''} ${colors.text || ''}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${colors.dot || ''}`} />
      {label}
    </span>
  );
}

function formatFechaHora(fechaStr) {
  const date = new Date(fechaStr.replace(' ', 'T'));
  return date.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }) + ' ' + date.toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

const columns = [
  {
    key: 'fecha',
    label: 'Fecha y Hora',
    render: (value) => formatFechaHora(value),
  },
  { key: 'cliente', label: 'Cliente' },
  { key: 'profesional', label: 'Profesional' },
  { key: 'servicio', label: 'Servicio' },
  {
    key: 'estado',
    label: 'Estado',
    render: (value) => <EstadoBadge estado={value} />,
  },
];

const estadoOptions = [
  { value: '', label: 'Todos los estados' },
  ...Object.entries(ESTADO_TURNO).map(([, value]) => ({
    value,
    label: ESTADO_TURNO_LABELS[value],
  })),
];

export default function TurnosPage() {
  const { can } = usePermissions();
  const [search, setSearch] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [data] = useState(turnosMock);

  const filtered = data.filter((t) => {
    const matchSearch =
      t.cliente.toLowerCase().includes(search.toLowerCase()) ||
      t.profesional.toLowerCase().includes(search.toLowerCase()) ||
      t.servicio.toLowerCase().includes(search.toLowerCase());
    const matchEstado = !filtroEstado || t.estado === filtroEstado;
    return matchSearch && matchEstado;
  });

  return (
    <div>
      <PageHeader title="Turnos" description="Gestiona todos los turnos">
        {can('turnos.crear') && (
          <Button>
            <HiOutlinePlus className="h-4 w-4" />
            Nuevo Turno
          </Button>
        )}
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative max-w-sm flex-1">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Buscar turnos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
        <div className="relative">
          <HiOutlineFunnel className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="input pl-9 pr-8 appearance-none cursor-pointer"
          >
            {estadoOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {data.length === 0 ? (
        <EmptyState
          icon={<HiOutlineCalendarDays className="h-12 w-12" />}
          title="Sin turnos"
          description="Todavia no hay turnos registrados. Crea el primero para empezar."
          action={
            can('turnos.crear') ? (
              <Button>
                <HiOutlinePlus className="h-4 w-4" />
                Nuevo Turno
              </Button>
            ) : null
          }
        />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          emptyMessage="No se encontraron turnos"
        />
      )}
    </div>
  );
}
