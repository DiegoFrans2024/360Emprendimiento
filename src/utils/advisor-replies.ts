import { CONNECTED_COMPANY } from '@/constants/company';
import { SAMPLE_HIGHLIGHTS } from '@/constants/highlights';

/**
 * Respuestas SIMULADAS dla asesora 360, por palabras clave.
 * Reemplazar por la llamada al servicio de IA cuando exista el backend.
 */

const money = (n: number) => `$${Math.abs(n).toLocaleString('es-MX')}`;

/** Minúsculas y sin acentos, para comparar palabras clave. */
function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

type Intent = { keywords: string[]; reply: () => string };

const { finanzas, producto, publicacion, logro } = SAMPLE_HIGHLIGHTS;
const utilidad = finanzas.ingresos - finanzas.gastos;

const INTENTS: Intent[] = [
  {
    keywords: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'hey'],
    reply: () =>
      `¡Hola! 👋 Qué gusto saludarte. Puedo contarte cómo van las ventas de ${CONNECTED_COMPANY.nombre}, tu producto estrella, tus redes o tu inventario. ¿Por dónde empezamos?`,
  },
  {
    keywords: ['ganancia', 'utilidad', 'perdida', 'gasto', 'dinero', 'rentab', 'finanza'],
    reply: () =>
      `En ${finanzas.periodo} llevas ${money(finanzas.ingresos)} en ingresos y ${money(finanzas.gastos)} en gastos, así que tu utilidad es de ${money(utilidad)} 💰. Es ${finanzas.variacion}% más que el mes anterior. Mi consejo: revisa tus 3 gastos más altos para ver si alguno se puede reducir.`,
  },
  {
    keywords: ['venta', 'vend', 'meta', 'factur', 'cliente', 'ingreso'],
    reply: () =>
      `¡Vas muy bien! ${logro.detalle} 🎯 Tus ingresos del mes suman ${money(finanzas.ingresos)}. Para cerrar aún mejor, contacta a los clientes que no te compran desde hace más de 30 días con una promoción especial.`,
  },
  {
    keywords: ['stock', 'inventario', 'agot', 'proveedor', 'compra', 'abastec'],
    reply: () =>
      `Revisé tu inventario 📦. ${producto.nombre} es el que más rota, así que conviene pedir a tu proveedor antes de quedarte sin existencias. Configura un stock mínimo en el módulo Stock y te avisaré automáticamente.`,
  },
  {
    keywords: ['producto', 'estrella', 'mas vendido', 'mejor producto', 'catalogo'],
    reply: () =>
      `Tu producto estrella es ${producto.emoji} ${producto.nombre}: vendiste ${producto.unidades} unidades y generó ${money(producto.ingresos)}, el ${producto.participacion}% de tus ventas. Te recomiendo asegurar su stock y probar un combo con otro producto.`,
  },
  {
    keywords: ['redes', 'publicacion', 'instagram', 'facebook', 'tiktok', 'marketing', 'contenido', 'marca', 'post'],
    reply: () =>
      `Tu mejor publicación en ${publicacion.red} tuvo ${publicacion.meGusta.toLocaleString('es-MX')} me gusta, ${publicacion.comentarios} comentarios y llegó a ${publicacion.alcance.toLocaleString('es-MX')} personas 📣. Funcionó porque anunciaba algo nuevo. Repite ese formato una vez por semana.`,
  },
  {
    keywords: ['equipo', 'empleado', 'colaborador', 'personal', 'nomina', 'horario', 'asistencia', 'capacit'],
    reply: () =>
      'Para tu equipo 👥 te sugiero definir una meta semanal clara para cada persona y revisarla en una reunión corta. En el módulo Recursos Humanos puedes registrar tareas, asistencia y nómina.',
  },
  {
    keywords: ['gracias', 'genial', 'perfecto', 'excelente', 'ok'],
    reply: () => '¡Con gusto! 😊 Aquí estoy cuando me necesites.',
  },
  {
    keywords: ['ayuda', 'que puedes', 'como funciona', 'que haces'],
    reply: () =>
      'Puedo ayudarte con 4 áreas de tu negocio: 📈 Ventas, 🎯 Posicionamiento, 👥 Recursos Humanos y 📦 Stock. Pregúntame, por ejemplo, "¿cómo van mis ganancias?" o "¿cuál es mi mejor producto?".',
  },
];

const FALLBACK =
  'Buena pregunta 🤔. Aún estoy aprendiendo sobre ese tema. Por ahora puedo contarte de tus ventas, ganancias, productos, inventario, redes sociales o equipo.';

export function getAdvisorReply(question: string): string {
  const text = normalize(question);
  // Cada palabra clave debe aparecer al inicio de una palabra ("ok" no coincide dentro de "facebook").
  const matches = (k: string) => new RegExp(`(^|[^a-z0-9])${k}`).test(text);
  const intent = INTENTS.find((i) => i.keywords.some(matches));
  return intent ? intent.reply() : FALLBACK;
}

/** Tiempo de "escribiendo…" según el largo de la respuesta, para que se sienta natural. */
export function typingDelay(reply: string) {
  return Math.min(2200, 700 + reply.length * 12);
}
