import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/core/auth/useAuth';
import {
  obtenerColeccion,
  crearDocumento,
  actualizarDocumento,
  eliminarDocumento,
  escucharColeccion,
} from '@/core/firebase/db';

export function useFirestoreQuery(coleccion, constraints = [], options = {}) {
  const { empresaId } = useAuth();
  const { realtime = false, enabled = true } = options;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const constraintsKey = JSON.stringify(constraints.map((c) => c.toString()));

  useEffect(() => {
    if (!empresaId || !enabled) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    if (realtime) {
      const unsubscribe = escucharColeccion(
        empresaId,
        coleccion,
        constraints,
        (datos) => {
          setData(datos);
          setLoading(false);
        }
      );
      return () => unsubscribe();
    }

    obtenerColeccion(empresaId, coleccion, constraints)
      .then((datos) => {
        setData(datos);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [empresaId, coleccion, constraintsKey, realtime, enabled]);

  return { data, loading, error };
}

export function useFirestoreMutations(coleccion) {
  const { empresaId } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const crear = useCallback(
    async (datos) => {
      if (!empresaId) return;
      setLoading(true);
      setError(null);
      try {
        const id = await crearDocumento(empresaId, coleccion, datos);
        return id;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [empresaId, coleccion]
  );

  const actualizar = useCallback(
    async (docId, datos) => {
      if (!empresaId) return;
      setLoading(true);
      setError(null);
      try {
        await actualizarDocumento(empresaId, coleccion, docId, datos);
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [empresaId, coleccion]
  );

  const eliminar = useCallback(
    async (docId) => {
      if (!empresaId) return;
      setLoading(true);
      setError(null);
      try {
        await eliminarDocumento(empresaId, coleccion, docId);
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [empresaId, coleccion]
  );

  return { crear, actualizar, eliminar, loading, error };
}
