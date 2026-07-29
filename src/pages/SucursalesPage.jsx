import { useState } from 'react';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineBuildingOffice2,
  HiOutlinePlus,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';
import Button from '@/shared/components/ui/Button';
import Badge from '@/shared/components/ui/Badge';
import DataTable from '@/shared/components/data/DataTable';
import EmptyState from '@/shared/components/feedback/EmptyState';
import { usePermissions } from '@/core/permissions/usePermissions';

const sucursalesMock = [
  { id: '1', nombre: 'Central', direccion: 'Av. Corrientes 1234, CABA', telefono: '11-1234-5678', estado: 'activo' },
  { id: '2', nombre: 'Sucursal Norte', direccion: 'Av. Cabildo 567, CABA', telefono: '11-2345-6789', estado: 'activo' },
  { id: '3', nombre: 'Sucursal Sur', direccion: 'Av. Caseros 890, CABA', telefono: '11-3456-7890', estado: 'inactivo' },
];

const columns = [
  { key: 'nombre', label: 'Nombre' },
  { key: 'direccion', label: 'Direccion' },
  { key: 'telefono', label: 'Telefono' },
  {
    key: 'estado',
    label: 'Estado',
    render: (value) => (
      <Badge variant={value === 'activo' ? 'success' : 'default'}>
        {value === 'activo' ? 'Activa' : 'Inactiva'}
      </Badge>
    ),
  },
];

export default function SucursalesPage() {
  const { can } = usePermissions();
  const [search, setSearch] = useState('');
  const [data] = useState(sucursalesMock);

  const filtered = data.filter((s) =>
    s.nombre.toLowerCase().includes(search.toLowerCase()) ||
    s.direccion.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Sucursales" description="Gestiona las sucursales de tu empresa">
        {can('sucursales.crear') && (
          <Button>
            <HiOutlinePlus className="h-4 w-4" />
            Nueva Sucursal
          </Button>
        )}
      </PageHeader>

      <div className="mb-4">
        <div className="relative max-w-sm">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Buscar sucursales..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
      </div>

      {data.length === 0 ? (
        <EmptyState
          icon={<HiOutlineBuildingOffice2 className="h-12 w-12" />}
          title="Sin sucursales"
          description="Todavia no hay sucursales registradas. Crea la primera para empezar."
          action={
            can('sucursales.crear') ? (
              <Button>
                <HiOutlinePlus className="h-4 w-4" />
                Nueva Sucursal
              </Button>
            ) : null
          }
        />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          emptyMessage="No se encontraron sucursales"
        />
      )}
    </div>
  );
}
