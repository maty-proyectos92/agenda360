import { useState } from 'react';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineClipboardDocumentList,
  HiOutlinePlus,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';
import Button from '@/shared/components/ui/Button';
import Badge from '@/shared/components/ui/Badge';
import DataTable from '@/shared/components/data/DataTable';
import EmptyState from '@/shared/components/feedback/EmptyState';
import { usePermissions } from '@/core/permissions/usePermissions';

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  if (remaining === 0) return `${hours} h`;
  return `${hours} h ${remaining} min`;
}

function formatPrice(amount) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
  }).format(amount);
}

const serviciosMock = [
  { id: '1', nombre: 'Consulta general', duracion: 30, precio: 15000, estado: 'activo' },
  { id: '2', nombre: 'Evaluacion completa', duracion: 60, precio: 25000, estado: 'activo' },
  { id: '3', nombre: 'Control', duracion: 15, precio: 8000, estado: 'activo' },
  { id: '4', nombre: 'Sesion de kinesiologia', duracion: 45, precio: 18000, estado: 'activo' },
  { id: '5', nombre: 'Limpieza dental', duracion: 40, precio: 12000, estado: 'inactivo' },
];

const columns = [
  { key: 'nombre', label: 'Nombre' },
  {
    key: 'duracion',
    label: 'Duracion',
    render: (value) => formatDuration(value),
  },
  {
    key: 'precio',
    label: 'Precio',
    render: (value) => formatPrice(value),
  },
  {
    key: 'estado',
    label: 'Estado',
    render: (value) => (
      <Badge variant={value === 'activo' ? 'success' : 'default'}>
        {value === 'activo' ? 'Activo' : 'Inactivo'}
      </Badge>
    ),
  },
];

export default function ServiciosPage() {
  const { can } = usePermissions();
  const [search, setSearch] = useState('');
  const [data] = useState(serviciosMock);

  const filtered = data.filter((s) =>
    s.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Servicios" description="Gestiona los servicios que ofreces">
        {can('servicios.crear') && (
          <Button>
            <HiOutlinePlus className="h-4 w-4" />
            Nuevo Servicio
          </Button>
        )}
      </PageHeader>

      <div className="mb-4">
        <div className="relative max-w-sm">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Buscar servicios..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
      </div>

      {data.length === 0 ? (
        <EmptyState
          icon={<HiOutlineClipboardDocumentList className="h-12 w-12" />}
          title="Sin servicios"
          description="Todavia no hay servicios registrados. Crea el primero para empezar."
          action={
            can('servicios.crear') ? (
              <Button>
                <HiOutlinePlus className="h-4 w-4" />
                Nuevo Servicio
              </Button>
            ) : null
          }
        />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          emptyMessage="No se encontraron servicios"
        />
      )}
    </div>
  );
}
