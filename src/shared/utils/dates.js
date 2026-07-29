import { format, formatDistanceToNow, isToday, isTomorrow, isYesterday, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

export function formatearFecha(fecha, formato = 'dd/MM/yyyy') {
  const date = typeof fecha === 'string' ? parseISO(fecha) : fecha;
  return format(date, formato, { locale: es });
}

export function formatearHora(hora) {
  if (!hora) return '';
  return hora;
}

export function formatearFechaRelativa(fecha) {
  const date = typeof fecha === 'string' ? parseISO(fecha) : fecha;
  if (isToday(date)) return 'Hoy';
  if (isTomorrow(date)) return 'Mañana';
  if (isYesterday(date)) return 'Ayer';
  return formatDistanceToNow(date, { addSuffix: true, locale: es });
}

export function formatearFechaCompleta(fecha) {
  const date = typeof fecha === 'string' ? parseISO(fecha) : fecha;
  return format(date, "EEEE d 'de' MMMM, yyyy", { locale: es });
}

export function obtenerSaludo() {
  const hora = new Date().getHours();
  if (hora < 12) return 'Buenos días';
  if (hora < 18) return 'Buenas tardes';
  return 'Buenas noches';
}

export function formatearDuracion(minutos) {
  if (minutos < 60) return `${minutos} min`;
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  if (mins === 0) return `${horas}h`;
  return `${horas}h ${mins}min`;
}
