export function formatearPrecio(precio, moneda = 'ARS') {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: moneda,
    minimumFractionDigits: 0,
  }).format(precio);
}

export function formatearTelefono(telefono) {
  if (!telefono) return '';
  return telefono;
}

export function obtenerIniciales(nombre) {
  if (!nombre) return '?';
  return nombre
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function truncar(texto, maxLength = 50) {
  if (!texto || texto.length <= maxLength) return texto;
  return texto.slice(0, maxLength) + '...';
}
