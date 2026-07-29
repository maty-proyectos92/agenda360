export function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function validarTelefono(telefono) {
  const regex = /^[+]?[\d\s()-]{7,15}$/;
  return regex.test(telefono);
}

export function validarRequerido(valor, campo) {
  if (!valor || (typeof valor === 'string' && !valor.trim())) {
    return `${campo} es requerido`;
  }
  return null;
}

export function validarMinLength(valor, min, campo) {
  if (valor && valor.length < min) {
    return `${campo} debe tener al menos ${min} caracteres`;
  }
  return null;
}

export function validarPassword(password) {
  if (!password) return 'La contraseña es requerida';
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
  return null;
}

export function validarConfirmPassword(password, confirmPassword) {
  if (password !== confirmPassword) return 'Las contraseñas no coinciden';
  return null;
}
