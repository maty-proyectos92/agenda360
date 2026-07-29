import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Branding panel - hidden on mobile */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 -left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-md px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Agenda360</h1>
          <p className="text-primary-100 text-lg leading-relaxed">
            Gestion inteligente de turnos, clientes y servicios para tu negocio.
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6 sm:p-8 bg-surface">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-2xl font-bold text-text-primary">Agenda360</h1>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
