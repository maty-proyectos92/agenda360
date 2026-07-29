import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/core/auth/useAuth';
import Input from '@/shared/components/ui/Input';
import Button from '@/shared/components/ui/Button';

const firebaseErrorMessages = {
  'auth/email-already-in-use': 'Ya existe una cuenta con este email.',
  'auth/invalid-email': 'El email ingresado no es valido.',
  'auth/weak-password': 'La contrasena es demasiado debil.',
  'auth/network-request-failed': 'Error de conexion. Verifica tu internet.',
};

function getErrorMessage(error) {
  const code = error?.code || '';
  return firebaseErrorMessages[code] || 'Ocurrio un error inesperado. Intenta de nuevo.';
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [form, setForm] = useState({
    empresaNombre: '',
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function validate() {
    const next = {};
    if (!form.empresaNombre.trim()) next.empresaNombre = 'El nombre de la empresa es obligatorio.';
    if (!form.nombre.trim()) next.nombre = 'Tu nombre es obligatorio.';
    if (!form.email.trim()) next.email = 'El email es obligatorio.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Ingresa un email valido.';
    if (!form.password) next.password = 'La contrasena es obligatoria.';
    else if (form.password.length < 6) next.password = 'La contrasena debe tener al menos 6 caracteres.';
    if (!form.confirmPassword) next.confirmPassword = 'Confirma tu contrasena.';
    else if (form.password !== form.confirmPassword) next.confirmPassword = 'Las contrasenas no coinciden.';
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setGeneralError('');
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    try {
      await signUp(form.email, form.password);
      setSuccess(true);
      setTimeout(() => navigate('/login', { replace: true }), 3000);
    } catch (err) {
      setGeneralError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-secondary px-4">
        <div className="w-full max-w-sm text-center">
          <div className="card">
            <div className="flex flex-col items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center">
                <svg className="h-6 w-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-text-primary">Cuenta creada</h2>
              <p className="text-sm text-text-secondary">
                Tu cuenta fue creada exitosamente. Seras redirigido al inicio de sesion.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-secondary px-4 py-8">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-text-primary">Agenda360</h1>
          <p className="text-sm text-text-secondary mt-2">Crea tu cuenta y tu empresa</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {generalError && (
              <div className="rounded-lg bg-error/10 border border-error/20 px-4 py-3 text-sm text-error">
                {generalError}
              </div>
            )}

            <Input
              label="Nombre de la empresa"
              type="text"
              placeholder="Mi Empresa"
              value={form.empresaNombre}
              onChange={handleChange('empresaNombre')}
              error={errors.empresaNombre}
            />

            <Input
              label="Tu nombre"
              type="text"
              placeholder="Juan Perez"
              value={form.nombre}
              onChange={handleChange('nombre')}
              error={errors.nombre}
              autoComplete="name"
            />

            <Input
              label="Email"
              type="email"
              placeholder="tu@email.com"
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email}
              autoComplete="email"
            />

            <Input
              label="Contrasena"
              type="password"
              placeholder="Minimo 6 caracteres"
              value={form.password}
              onChange={handleChange('password')}
              error={errors.password}
              autoComplete="new-password"
            />

            <Input
              label="Confirmar contrasena"
              type="password"
              placeholder="Repeti tu contrasena"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              error={errors.confirmPassword}
              autoComplete="new-password"
            />

            <Button type="submit" loading={loading} className="w-full">
              Crear cuenta
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-text-secondary mt-6">
          Ya tenes cuenta?{' '}
          <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
            Iniciar sesion
          </Link>
        </p>
      </div>
    </div>
  );
}
