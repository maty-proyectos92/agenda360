import { createContext, useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isDemoMode } from '../firebase/config';

export const AuthContext = createContext(null);

const DEMO_USER = {
  user: { uid: 'demo-uid', email: 'admin@demo.com' },
  userData: {
    id: 'demo-uid',
    nombre: 'Admin Demo',
    email: 'admin@demo.com',
    empresaId: 'demo-empresa',
    rol: 'administrador',
    activo: true,
  },
  empresaId: 'demo-empresa',
  rol: 'administrador',
  loading: false,
  error: null,
};

export function AuthProvider({ children }) {
  const [state, setState] = useState({
    user: null,
    userData: null,
    empresaId: null,
    rol: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (isDemoMode) {
      setState(DEMO_USER);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setState({
          user: null,
          userData: null,
          empresaId: null,
          rol: null,
          loading: false,
          error: null,
        });
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'usuarios', firebaseUser.uid));

        if (!userDoc.exists()) {
          setState({
            user: firebaseUser,
            userData: null,
            empresaId: null,
            rol: null,
            loading: false,
            error: 'Usuario no encontrado en la base de datos',
          });
          return;
        }

        const userData = { id: userDoc.id, ...userDoc.data() };

        setState({
          user: firebaseUser,
          userData,
          empresaId: userData.empresaId,
          rol: userData.rol,
          loading: false,
          error: null,
        });
      } catch (err) {
        setState((prev) => ({
          ...prev,
          user: firebaseUser,
          loading: false,
          error: err.message,
        }));
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={state}>
      {children}
    </AuthContext.Provider>
  );
}
