import { useState } from 'react';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineUsers,
  HiOutlinePlus,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';
import Button from '@/shared/components/ui/Button';
import Badge from '@/shared/components/ui/Badge';
import DataTable from '@/shared/components/data/DataTable';
import EmptyState from '@/shared/components/feedback/EmptyState';
import { usePermissions } from '@/core/permissions/usePermissions';

const profesionalesMock = [
  { id: '1', nombre: 'Dr. Garcia', especialidad: 'Clinica general', sucursal: 'Central', estado: 'activo' },
  { id: '2', nombre: 'Lic. Martinez', especialidad: 'Kinesiologia', sucursal: 'Central', estado: 'activo' },
  { id: '3', nombre: 'Lic. Rodriguez', especialidad: 'Nutricion', sucursal: 'Sucursal Norte', estado: 'activo' },
  { id: '4', nombre: 'Dra. Sanchez', especialidad: 'Dermatologia', sucursal: 'Central', estado: 'inactivo' },
  { id: '5', nombre: 'Dr. Perez', especialidad: 'Odontologia', sucursal: 'Sucursal Sur', estado: 'activo' },
];

const columns = [
  { key: 'nombre', label: 'Nombre' },
  { key: 'especialidad', label: 'Especialidad' },
  { key: 'sucursal', label: 'Sucursal' },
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

export default function ProfesionalesPage() {
  const { can } = usePermissions();
  const [search, setSearch] = useState('');
  const [data] = useState(profesionalesMock);

  const filtered = data.filter((p) =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) ||
    p.especialidad.toLowerCase().includes(search.toLowerCase()) ||
    p.sucursal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Profesionales" description="Gestiona tu equipo de profesionales">
        {can('profesionales.crear') && (
          <Button>
            <HiOutlinePlus className="h-4 w-4" />
            Nuevo Profesional
          </Button>
        )}
      </PageHeader>

      <div className="mb-4">
        <div className="relative max-w-sm">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Buscar profesionales..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
      </div>

      {data.length === 0 ? (
        <EmptyState
          icon={<HiOutlineUsers className="h-12 w-12" />}
          title="Sin profesionales"
          description="Todavia no hay profesionales registrados. Agrega el primero para empezar."
          action={
            can('profesionales.crear') ? (
              <Button>
                <HiOutlinePlus className="h-4 w-4" />
                Nuevo Profesional
              </Button>
            ) : null
          }
        />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          emptyMessage="No se encontraron profesionales"
        />
      )}
    </div>
  );
}
