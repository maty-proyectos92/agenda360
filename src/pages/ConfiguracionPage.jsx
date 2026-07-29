import { useState } from 'react';
import {
  HiOutlineCog6Tooth,
  HiOutlineClock,
  HiOutlineBell,
  HiOutlineUserGroup,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';

const tabs = [
  { id: 'general', label: 'General', icon: HiOutlineCog6Tooth },
  { id: 'horarios', label: 'Horarios', icon: HiOutlineClock },
  { id: 'notificaciones', label: 'Notificaciones', icon: HiOutlineBell },
  { id: 'equipo', label: 'Equipo', icon: HiOutlineUserGroup },
];

const tabContent = {
  general: {
    title: 'Configuracion general',
    description: 'Ajusta el nombre de tu empresa, zona horaria, moneda y otras preferencias generales.',
  },
  horarios: {
    title: 'Horarios de atencion',
    description: 'Configura los dias y horarios de atencion para cada sucursal.',
  },
  notificaciones: {
    title: 'Notificaciones',
    description: 'Configura las notificaciones por email y SMS para turnos y recordatorios.',
  },
  equipo: {
    title: 'Equipo',
    description: 'Gestiona los miembros de tu equipo, roles y permisos de acceso.',
  },
};

export default function ConfiguracionPage() {
  const [activeTab, setActiveTab] = useState('general');
  const content = tabContent[activeTab];

  return (
    <div>
      <PageHeader title="Configuracion" description="Ajusta tu cuenta y preferencias" />

      <div className="flex flex-col sm:flex-row gap-6">
        <nav className="sm:w-56 shrink-0">
          <div className="flex sm:flex-col gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left w-full ${
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-text-secondary hover:bg-surface-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="flex-1">
          <div className="card">
            <h2 className="text-lg font-semibold text-text-primary mb-2">
              {content.title}
            </h2>
            <p className="text-sm text-text-secondary mb-6">
              {content.description}
            </p>
            <div className="rounded-lg border border-dashed border-border-strong py-12 flex items-center justify-center">
              <p className="text-sm text-text-tertiary">Contenido en desarrollo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
