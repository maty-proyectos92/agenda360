import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/core/auth/useAuth';
import Input from '@/shared/components/ui/Input';
import Button from '@/shared/components/ui/Button';

const firebaseErrorMessages = {
  'auth/invalid-email': 'El email ingresado no es valido.',
  'auth/user-disabled': 'Esta cuenta ha sido deshabilitada.',
  'auth/user-not-found': 'No existe una cuenta con este email.',
  'auth/wrong-password': 'La contrasena es incorrecta.',
  'auth/invalid-credential': 'Las credenciales ingresadas son incorrectas.',
  'auth/too-many-requests': 'Demasiados intentos. Intenta de nuevo mas tarde.',
  'auth/network-request-failed': 'Error de conexion. Verifica tu internet.',
};

function getErrorMessage(error) {
  const code = error?.code || '';
  return firebaseErrorMessages[code] || 'Ocurrio un error inesperado. Intenta de nuevo.';
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [loading, setLoading] = useState(false);

  function validate() {
    const next = {};
    if (!email.trim()) next.email = 'El email es obligatorio.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Ingresa un email valido.';
    if (!password) next.password = 'La contrasena es obligatoria.';
    else if (password.length < 6) next.password = 'La contrasena debe tener al menos 6 caracteres.';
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
      await signIn(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setGeneralError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-secondary px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-text-primary">Agenda360</h1>
          <p className="text-sm text-text-secondary mt-2">Ingresa a tu cuenta</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {generalError && (
              <div className="rounded-lg bg-error/10 border border-error/20 px-4 py-3 text-sm text-error">
                {generalError}
              </div>
            )}

            <Input
              label="Email"
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              autoComplete="email"
            />

            <Input
              label="Contrasena"
              type="password"
              placeholder="Tu contrasena"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              autoComplete="current-password"
            />

            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-xs text-primary-600 hover:text-primary-700 transition-colors"
              >
                Olvidaste tu contrasena?
              </Link>
            </div>

            <Button type="submit" loading={loading} className="w-full">
              Iniciar sesion
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-text-secondary mt-6">
          No tenes cuenta?{' '}
          <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium transition-colors">
            Crear cuenta
          </Link>
        </p>
      </div>
    </div>
  );
}
