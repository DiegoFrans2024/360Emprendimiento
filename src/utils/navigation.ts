import { router, type Href } from 'expo-router';

/**
 * Vuelve a la pantalla anterior. Si no hay historial (por ejemplo, al abrir la URL
 * directamente o recargar la página en web), va a `fallback` en su lugar.
 */
export function goBack(fallback: Href = '/') {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace(fallback);
  }
}
