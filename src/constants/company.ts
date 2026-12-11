import type { ImageSource } from 'expo-image';

export type ConnectedCompany = {
  nombre: string;
  /** Logo cuadrado de la empresa. Si no hay, se muestran las iniciales sobre `colores`. */
  logo?: ImageSource;
  /** Color de fondo detrás del logo. */
  fondoLogo?: string;
  iniciales: string;
  colores: [string, string];
  conectada: boolean;
};

/**
 * Empresa conectada al aplicativo.
 * DATOS DE EJEMPLO: reemplazar por los de la cuenta del usuario cuando exista el backend.
 */
export const CONNECTED_COMPANY: ConnectedCompany = {
  nombre: 'Coffee Book',
  logo: require('@/assets/images/empresa/coffee-book.png'),
  fondoLogo: '#F3E8D6',
  iniciales: 'CB',
  colores: ['#3B2A1E', '#13202B'],
  conectada: true,
};
