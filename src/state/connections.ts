import { useSyncExternalStore } from 'react';

import type { ChannelKind } from '@/constants/channels';

export type Connection = {
  id: string;
  kind: ChannelKind;
  nombre: string;
  /** Cuenta, enlace o dirección que identifica la conexión. */
  detalle: string;
  contenido?: string[];
  estado: 'conectando' | 'conectado';
};

/**
 * Conexiones de la empresa, compartidas entre pantallas.
 * PROTOTIPO: viven solo en memoria y nada se envía a ningún servidor. En el producto real,
 * el inicio de sesión con redes usará OAuth y las llaves se guardarán cifradas en el backend,
 * nunca en el teléfono.
 */
let connections: Connection[] = [
  { id: 'ig', kind: 'instagram', nombre: 'Instagram', detalle: '@coffeebook', estado: 'conectado' },
  {
    id: 'drive-1',
    kind: 'drive',
    nombre: 'Estados financieros 2026',
    detalle: 'drive.google.com',
    contenido: ['Estados financieros', 'Ventas'],
    estado: 'conectado',
  },
];

const listeners = new Set<() => void>();
let nextId = 1;

function emit(next: Connection[]) {
  connections = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useConnections() {
  return useSyncExternalStore(subscribe, () => connections, () => connections);
}

/** Agrega una conexión y simula la verificación durante un momento. */
export function addConnection(data: Omit<Connection, 'id' | 'estado'>) {
  const id = `c${nextId++}`;
  emit([...connections, { ...data, id, estado: 'conectando' }]);
  setTimeout(() => {
    emit(connections.map((c) => (c.id === id ? { ...c, estado: 'conectado' } : c)));
  }, 1400);
  return id;
}

export function removeConnection(id: string) {
  emit(connections.filter((c) => c.id !== id));
}
