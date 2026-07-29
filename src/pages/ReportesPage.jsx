import {
  HiOutlineCalendarDays,
  HiOutlineBanknotes,
  HiOutlineUserGroup,
  HiOutlineChartBar,
  HiOutlineArrowRight,
} from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';

const reports = [
  {
    id: 'turnos',
    title: 'Turnos por periodo',
    description: 'Analiza la cantidad de turnos agendados, completados y cancelados en un rango de fechas.',
    icon: HiOutlineCalendarDays,
    color: 'bg-primary-50 text-primary-600',
  },
  {
    id: 'ingresos',
    title: 'Ingresos',
    description: 'Revisa los ingresos generados por servicios prestados, con desglose por profesional.',
    icon: HiOutlineBanknotes,
    color: 'bg-green-50 text-green-600',
  },
  {
    id: 'profesionales',
    title: 'Profesionales mas activos',
    description: 'Identifica a los profesionales con mas turnos atendidos y mejor tasa de asistencia.',
    icon: HiOutlineUserGroup,
    color: 'bg-purple-50 text-purple-600',
  },
  {
    id: 'servicios',
    title: 'Servicios mas solicitados',
    description: 'Descubre cuales son los servicios mas demandados por tus clientes.',
    icon: HiOutlineChartBar,
    color: 'bg-orange-50 text-orange-600',
  },
];

export default function ReportesPage() {
  return (
    <div>
      <PageHeader title="Reportes" description="Analiza el rendimiento de tu empresa" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <button
              key={report.id}
              className="card text-left hover:border-primary-300 hover:shadow-sm transition-all duration-150 group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${report.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-text-primary">{report.title}</h3>
                    <HiOutlineArrowRight className="h-4 w-4 text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>
                  <p className="text-xs text-text-secondary mt-1 line-clamp-2">{report.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
