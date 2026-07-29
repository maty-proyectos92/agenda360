import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/core/auth/AuthContext';
import { ThemeProvider } from '@/core/contexts/ThemeContext';
import { UIProvider } from '@/core/contexts/UIContext';
import AppRouter from '@/core/router/AppRouter';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <UIProvider>
            <AppRouter />
          </UIProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
