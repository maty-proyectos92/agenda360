import { useNavigate } from 'react-router-dom';
import Button from '@/shared/components/ui/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4">
      <div className="text-center">
        <p className="text-7xl font-bold text-primary-600">404</p>
        <h1 className="text-2xl font-semibold text-text-primary mt-4">
          Pagina no encontrada
        </h1>
        <p className="text-sm text-text-secondary mt-2 max-w-sm mx-auto">
          La pagina que buscas no existe o fue movida.
        </p>
        <div className="mt-6">
          <Button onClick={() => navigate('/dashboard')}>
            Volver al inicio
          </Button>
        </div>
      </div>
    </div>
  );
}
