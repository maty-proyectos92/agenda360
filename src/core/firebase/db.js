import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import { db } from './config';

export function empresaRef(empresaId) {
  return doc(db, 'empresas', empresaId);
}

export function subcoleccionRef(empresaId, coleccion) {
  return collection(db, 'empresas', empresaId, coleccion);
}

export function docRef(empresaId, coleccion, docId) {
  return doc(db, 'empresas', empresaId, coleccion, docId);
}

export async function obtenerDocumento(empresaId, coleccion, docId) {
  const ref = docRef(empresaId, coleccion, docId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function obtenerColeccion(empresaId, coleccion, constraints = []) {
  const ref = subcoleccionRef(empresaId, coleccion);
  const q = query(ref, ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function crearDocumento(empresaId, coleccion, datos) {
  const ref = subcoleccionRef(empresaId, coleccion);
  const docData = {
    ...datos,
    empresaId,
    creadoEn: serverTimestamp(),
    actualizadoEn: serverTimestamp(),
  };
  const docRef = await addDoc(ref, docData);
  return docRef.id;
}

export async function actualizarDocumento(empresaId, coleccion, docId, datos) {
  const ref = docRef(empresaId, coleccion, docId);
  await updateDoc(ref, {
    ...datos,
    actualizadoEn: serverTimestamp(),
  });
}

export async function eliminarDocumento(empresaId, coleccion, docId) {
  const ref = docRef(empresaId, coleccion, docId);
  await deleteDoc(ref);
}

export function escucharColeccion(empresaId, coleccion, constraints, callback) {
  const ref = subcoleccionRef(empresaId, coleccion);
  const q = query(ref, ...constraints);
  return onSnapshot(q, (snap) => {
    const datos = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(datos);
  });
}

export function crearBatch() {
  return writeBatch(db);
}

export { where, orderBy, limit, startAfter, serverTimestamp };
