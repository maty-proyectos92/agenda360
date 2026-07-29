import { useState } from 'react';
import {
  HiOutlineMagnifyingGlass,
  HiOutlineUserGroup,
  HiOutlinePlus,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';
import Button from '@/shared/components/ui/Button';
import Badge from '@/shared/components/ui/Badge';
import DataTable from '@/shared/components/data/DataTable';
import EmptyState from '@/shared/components/feedback/EmptyState';
import { usePermissions } from '@/core/permissions/usePermissions';

const clientesMock = [
  { id: '1', nombre: 'Maria Lopez', email: 'maria@email.com', telefono: '11-2345-6789', etiquetas: ['VIP', 'Frecuente'] },
  { id: '2', nombre: 'Carlos Ruiz', email: 'carlos@email.com', telefono: '11-3456-7890', etiquetas: ['Nuevo'] },
  { id: '3', nombre: 'Ana Torres', email: 'ana@email.com', telefono: '11-4567-8901', etiquetas: ['Frecuente'] },
  { id: '4', nombre: 'Luis Fernandez', email: 'luis@email.com', telefono: '11-5678-9012', etiquetas: [] },
  { id: '5', nombre: 'Sofia Diaz', email: 'sofia@email.com', telefono: '11-6789-0123', etiquetas: ['VIP'] },
];

const columns = [
  { key: 'nombre', label: 'Nombre' },
  { key: 'email', label: 'Email' },
  { key: 'telefono', label: 'Telefono' },
  {
    key: 'etiquetas',
    label: 'Etiquetas',
    render: (value) =>
      value && value.length > 0 ? (
        <div className="flex gap-1 flex-wrap">
          {value.map((tag) => (
            <Badge key={tag} variant="info">{tag}</Badge>
          ))}
        </div>
      ) : (
        <span className="text-text-tertiary">-</span>
      ),
  },
];

export default function ClientesPage() {
  const { can } = usePermissions();
  const [search, setSearch] = useState('');
  const [data] = useState(clientesMock);

  const filtered = data.filter((c) =>
    c.nombre.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.telefono.includes(search)
  );

  return (
    <div>
      <PageHeader title="Clientes" description="Gestiona tus clientes">
        {can('clientes.crear') && (
          <Button>
            <HiOutlinePlus className="h-4 w-4" />
            Nuevo Cliente
          </Button>
        )}
      </PageHeader>

      <div className="mb-4">
        <div className="relative max-w-sm">
          <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Buscar clientes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-9"
          />
        </div>
      </div>

      {data.length === 0 ? (
        <EmptyState
          icon={<HiOutlineUserGroup className="h-12 w-12" />}
          title="Sin clientes"
          description="Todavia no hay clientes registrados. Crea el primero para empezar."
          action={
            can('clientes.crear') ? (
              <Button>
                <HiOutlinePlus className="h-4 w-4" />
                Nuevo Cliente
              </Button>
            ) : null
          }
        />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          emptyMessage="No se encontraron clientes"
        />
      )}
    </div>
  );
}
