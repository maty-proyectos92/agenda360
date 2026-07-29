import { lazy } from 'react';

const DashboardPage = lazy(() => import('@/pages/DashboardPage'));
const AgendaPage = lazy(() => import('@/pages/AgendaPage'));
const ClientesPage = lazy(() => import('@/pages/ClientesPage'));
const ProfesionalesPage = lazy(() => import('@/pages/ProfesionalesPage'));
const ServiciosPage = lazy(() => import('@/pages/ServiciosPage'));
const TurnosPage = lazy(() => import('@/pages/TurnosPage'));
const SucursalesPage = lazy(() => import('@/pages/SucursalesPage'));
const ReportesPage = lazy(() => import('@/pages/ReportesPage'));
const ConfiguracionPage = lazy(() => import('@/pages/ConfiguracionPage'));

export const protectedRoutes = [
  { path: 'dashboard', element: DashboardPage, permission: null, label: 'Dashboard' },
  { path: 'agenda', element: AgendaPage, permission: 'turnos.ver', label: 'Agenda' },
  { path: 'clientes', element: ClientesPage, permission: 'clientes.ver', label: 'Clientes' },
  { path: 'profesionales', element: ProfesionalesPage, permission: 'profesionales.ver', label: 'Profesionales' },
  { path: 'servicios', element: ServiciosPage, permission: 'servicios.ver', label: 'Servicios' },
  { path: 'turnos', element: TurnosPage, permission: 'turnos.ver', label: 'Turnos' },
  { path: 'sucursales', element: SucursalesPage, permission: 'sucursales.ver', label: 'Sucursales' },
  { path: 'reportes', element: ReportesPage, permission: 'reportes.ver', label: 'Reportes' },
  { path: 'configuracion', element: ConfiguracionPage, permission: 'configuracion.ver', label: 'Configuración' },
];

export const publicRoutes = [
  { path: 'login', label: 'Iniciar sesión' },
  { path: 'register', label: 'Registrarse' },
];
