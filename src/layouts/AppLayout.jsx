import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  HiOutlineHome,
  HiOutlineCalendarDays,
  HiOutlineUsers,
  HiOutlineBriefcase,
  HiOutlineRectangleStack,
  HiOutlineClipboardDocumentList,
  HiOutlineBuildingOffice2,
  HiOutlineChartBar,
  HiOutlineCog6Tooth,
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineArrowRightOnRectangle,
  HiOutlineChevronRight,
} from 'react-icons/hi2';
import { useAuth } from '@/core/auth/useAuth';
import { usePermissions } from '@/core/permissions/usePermissions';
import { useTheme } from '@/core/contexts/ThemeContext';
import { useUI } from '@/core/contexts/UIContext';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: HiOutlineHome, permission: null },
  { path: '/agenda', label: 'Agenda', icon: HiOutlineCalendarDays, permission: 'turnos.ver' },
  { path: '/clientes', label: 'Clientes', icon: HiOutlineUsers, permission: 'clientes.ver' },
  { path: '/profesionales', label: 'Profesionales', icon: HiOutlineBriefcase, permission: 'profesionales.ver' },
  { path: '/servicios', label: 'Servicios', icon: HiOutlineRectangleStack, permission: 'servicios.ver' },
  { path: '/turnos', label: 'Turnos', icon: HiOutlineClipboardDocumentList, permission: 'turnos.ver' },
  { path: '/sucursales', label: 'Sucursales', icon: HiOutlineBuildingOffice2, permission: 'sucursales.ver' },
  { path: '/reportes', label: 'Reportes', icon: HiOutlineChartBar, permission: 'reportes.ver' },
  { path: '/configuracion', label: 'Configuracion', icon: HiOutlineCog6Tooth, permission: 'configuracion.ver' },
];

function Sidebar() {
  const { userData, signOut } = useAuth();
  const { can } = usePermissions();
  const { sidebarOpen, setSidebarOpen } = useUI();

  const visibleItems = NAV_ITEMS.filter(
    (item) => item.permission === null || can(item.permission)
  );

  const handleNavClick = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-sidebar flex flex-col
          transition-transform duration-200 ease-in-out
          md:relative md:z-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:hidden'}
        `}
      >
        {/* Brand header */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-white/10 shrink-0">
          <span className="text-lg font-semibold text-white tracking-tight">
            Agenda360
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 text-sidebar-text hover:text-white rounded-md transition-colors"
          >
            <HiOutlineXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {visibleItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-sidebar-active text-sidebar-text-active'
                    : 'text-sidebar-text hover:bg-sidebar-hover hover:text-sidebar-text-active'
                }`
              }
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User section */}
        <div className="border-t border-white/10 p-4 shrink-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium shrink-0">
              {userData?.nombre?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {userData?.nombre || 'Usuario'}
              </p>
              <p className="text-xs text-sidebar-text truncate">
                {userData?.email || ''}
              </p>
            </div>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-sidebar-text hover:bg-sidebar-hover hover:text-white transition-colors duration-150"
          >
            <HiOutlineArrowRightOnRectangle className="w-4 h-4" />
            Cerrar sesion
          </button>
        </div>
      </aside>
    </>
  );
}

function Breadcrumb() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  const labels = {
    dashboard: 'Dashboard',
    agenda: 'Agenda',
    clientes: 'Clientes',
    profesionales: 'Profesionales',
    servicios: 'Servicios',
    turnos: 'Turnos',
    sucursales: 'Sucursales',
    reportes: 'Reportes',
    configuracion: 'Configuración',
  };

  return (
    <div className="flex items-center gap-1.5 text-sm">
      {segments.map((segment, index) => (
        <span key={segment} className="flex items-center gap-1.5">
          {index > 0 && (
            <HiOutlineChevronRight className="w-3.5 h-3.5 text-text-tertiary" />
          )}
          <span
            className={
              index === segments.length - 1
                ? 'text-text-primary font-medium'
                : 'text-text-secondary'
            }
          >
            {labels[segment] || segment}
          </span>
        </span>
      ))}
    </div>
  );
}

function Header() {
  const { theme, toggleTheme } = useTheme();
  const { toggleSidebar } = useUI();
  const { userData } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 bg-surface/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-tertiary transition-colors"
          aria-label="Toggle sidebar"
        >
          <HiOutlineBars3 className="w-5 h-5" />
        </button>
        <Breadcrumb />
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-tertiary transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <HiOutlineSun className="w-5 h-5" />
          ) : (
            <HiOutlineMoon className="w-5 h-5" />
          )}
        </button>
        <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium">
          {userData?.nombre?.[0]?.toUpperCase() || 'U'}
        </div>
      </div>
    </header>
  );
}

export default function AppLayout() {
  const { sidebarOpen } = useUI();

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />

      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          sidebarOpen ? 'md:ml-0' : 'md:ml-0'
        }`}
      >
        <Header />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
