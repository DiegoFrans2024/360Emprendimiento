import type { IconSpec } from '@/components/icon';

export type ModuleFeature = {
  title: string;
  description: string;
  icon: IconSpec;
};

export type BusinessModule = {
  id: 'ventas' | 'posicionamiento' | 'recursos-humanos' | 'stock';
  title: string;
  subtitle: string;
  /** Degradado de la tarjeta: [inicio, fin]. */
  gradient: [string, string];
  accent: string;
  icon: IconSpec;
  tip: string;
  features: ModuleFeature[];
};

export const MODULES: BusinessModule[] = [
  {
    id: 'ventas',
    title: 'Ventas',
    subtitle: 'Gestiona, analiza y aumenta tus ventas',
    gradient: ['#3B9BFF', '#1463E6'],
    accent: '#1F6FEB',
    icon: { ios: 'chart.line.uptrend.xyaxis', android: 'monitoring' },
    tip: 'Registra cada venta el mismo día: así podré avisarte a tiempo si te alejas de tu meta del mes.',
    features: [
      {
        title: 'Clientes y prospectos',
        description: 'Organiza tu cartera y da seguimiento a cada oportunidad.',
        icon: { ios: 'person.2.fill', android: 'group' },
      },
      {
        title: 'Ingresos y gastos',
        description: 'Registra los movimientos de dinero de tu negocio.',
        icon: { ios: 'dollarsign.circle.fill', android: 'payments' },
      },
      {
        title: 'Cotizaciones y facturación',
        description: 'Crea cotizaciones y facturas en pocos pasos.',
        icon: { ios: 'doc.text.fill', android: 'receipt_long' },
      },
      {
        title: 'Metas comerciales',
        description: 'Define objetivos y mide tu avance.',
        icon: { ios: 'flag.fill', android: 'flag' },
      },
      {
        title: 'Rentabilidad',
        description: 'Descubre qué productos y clientes te dejan más ganancia.',
        icon: { ios: 'chart.pie.fill', android: 'pie_chart' },
      },
    ],
  },
  {
    id: 'posicionamiento',
    title: 'Posicionamiento',
    subtitle: 'Fortalece tu marca y atrae más clientes',
    gradient: ['#A26BFA', '#7A3FE4'],
    accent: '#7A3FE4',
    icon: { ios: 'target', android: 'ads_click' },
    tip: 'Publicar con constancia pesa más que publicar mucho. Empieza con tres publicaciones por semana.',
    features: [
      {
        title: 'Redes sociales',
        description: 'Planifica y revisa tus publicaciones.',
        icon: { ios: 'bubble.left.and.bubble.right.fill', android: 'forum' },
      },
      {
        title: 'Reputación digital',
        description: 'Revisa qué opinan tus clientes de tu negocio.',
        icon: { ios: 'star.fill', android: 'star' },
      },
      {
        title: 'Competencia',
        description: 'Compárate con otros negocios de tu sector.',
        icon: { ios: 'binoculars.fill', android: 'travel_explore' },
      },
      {
        title: 'Campañas publicitarias',
        description: 'Lanza anuncios y mide sus resultados.',
        icon: { ios: 'megaphone.fill', android: 'campaign' },
      },
      {
        title: 'Marketing y contenidos',
        description: 'Ideas y calendario de contenido para tu marca.',
        icon: { ios: 'photo.on.rectangle.angled', android: 'photo_library' },
      },
    ],
  },
  {
    id: 'recursos-humanos',
    title: 'Recursos Humanos',
    subtitle: 'Organiza tu equipo, talento y desempeño',
    gradient: ['#22C9A3', '#0E9F86'],
    accent: '#0E9F86',
    icon: { ios: 'person.3.fill', android: 'groups' },
    tip: 'Una breve reunión semanal con tu equipo ayuda a detectar problemas antes de que crezcan.',
    features: [
      {
        title: 'Colaboradores',
        description: 'Datos y roles de cada integrante de tu equipo.',
        icon: { ios: 'person.crop.rectangle.stack.fill', android: 'badge' },
      },
      {
        title: 'Asistencia y horarios',
        description: 'Controla turnos, entradas y salidas.',
        icon: { ios: 'clock.fill', android: 'schedule' },
      },
      {
        title: 'Nómina',
        description: 'Calcula y registra los pagos de tu equipo.',
        icon: { ios: 'banknote.fill', android: 'account_balance_wallet' },
      },
      {
        title: 'Tareas y desempeño',
        description: 'Asigna tareas y evalúa resultados.',
        icon: { ios: 'checklist', android: 'task_alt' },
      },
      {
        title: 'Capacitación',
        description: 'Cursos y formación para hacer crecer a tu equipo.',
        icon: { ios: 'graduationcap.fill', android: 'school' },
      },
    ],
  },
  {
    id: 'stock',
    title: 'Stock',
    subtitle: 'Controla tu inventario, entradas y salidas',
    gradient: ['#FFAE42', '#F5761F'],
    accent: '#F5761F',
    icon: { ios: 'shippingbox.fill', android: 'inventory_2' },
    tip: 'Define un stock mínimo para tus productos más vendidos y te avisaré antes de que se agoten.',
    features: [
      {
        title: 'Inventario',
        description: 'Existencias actualizadas de todos tus productos.',
        icon: { ios: 'shippingbox.fill', android: 'inventory_2' },
      },
      {
        title: 'Productos y servicios',
        description: 'Tu catálogo con precios y costos.',
        icon: { ios: 'tag.fill', android: 'sell' },
      },
      {
        title: 'Proveedores',
        description: 'Contactos, condiciones y historial de compras.',
        icon: { ios: 'truck.box.fill', android: 'local_shipping' },
      },
      {
        title: 'Compras y costos',
        description: 'Registra tus compras y controla tus costos.',
        icon: { ios: 'cart.fill', android: 'shopping_cart' },
      },
      {
        title: 'Alertas de abastecimiento',
        description: 'Avisos cuando un producto está por agotarse.',
        icon: { ios: 'bell.badge.fill', android: 'notification_important' },
      },
    ],
  },
];

export function getModule(id: string | undefined) {
  return MODULES.find((m) => m.id === id);
}
