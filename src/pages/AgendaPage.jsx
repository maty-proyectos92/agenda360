import { useState } from 'react';
import { HiOutlineCalendarDays } from 'react-icons/hi2';
import PageHeader from '@/shared/components/layout/PageHeader';
import Button from '@/shared/components/ui/Button';

const views = [
  { id: 'dia', label: 'Dia' },
  { id: 'semana', label: 'Semana' },
  { id: 'mes', label: 'Mes' },
];

const hours = Array.from({ length: 13 }, (_, i) => i + 8);

function getWeekDays() {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));

  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return {
      day: date.toLocaleDateString('es-AR', { weekday: 'short' }),
      date: date.getDate(),
      isToday: date.toDateString() === today.toDateString(),
    };
  });
}

export default function AgendaPage() {
  const [activeView, setActiveView] = useState('semana');
  const weekDays = getWeekDays();

  return (
    <div>
      <PageHeader title="Agenda" description="Vista de calendario">
        <div className="flex items-center rounded-lg border border-border overflow-hidden">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                activeView === view.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-surface text-text-secondary hover:bg-surface-secondary'
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="card p-0 overflow-hidden">
        <div className="flex items-center justify-center gap-2 py-4 px-6 border-b border-border bg-surface-secondary">
          <HiOutlineCalendarDays className="h-5 w-5 text-text-tertiary" />
          <p className="text-sm text-text-secondary">Vista de calendario en desarrollo</p>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border">
              <div className="p-2" />
              {weekDays.map((d, i) => (
                <div
                  key={i}
                  className={`p-2 text-center border-l border-border ${
                    d.isToday ? 'bg-primary-50' : ''
                  }`}
                >
                  <p className="text-xs text-text-secondary uppercase">{d.day}</p>
                  <p className={`text-lg font-semibold ${
                    d.isToday ? 'text-primary-600' : 'text-text-primary'
                  }`}>
                    {d.date}
                  </p>
                </div>
              ))}
            </div>

            {hours.map((hour) => (
              <div key={hour} className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border last:border-b-0">
                <div className="p-2 text-xs text-text-tertiary text-right pr-3 pt-1">
                  {String(hour).padStart(2, '0')}:00
                </div>
                {weekDays.map((d, i) => (
                  <div
                    key={i}
                    className={`h-12 border-l border-border hover:bg-surface-secondary transition-colors cursor-pointer ${
                      d.isToday ? 'bg-primary-50/50' : ''
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
