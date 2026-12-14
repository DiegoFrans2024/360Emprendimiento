import type { IconSpec } from '@/components/icon';

/** Tipos de canal desde los que 360Emprendimiento puede leer datos del negocio. */
export type ChannelKind = 'facebook' | 'instagram' | 'tiktok' | 'drive' | 'erp' | 'crm' | 'mcp' | 'api';

export type SocialChannelInfo = {
  kind: 'facebook' | 'instagram' | 'tiktok';
  nombre: string;
  queTrae: string;
  color: string;
  /** Si existe, se dibuja un degradado sobre `color`. */
  degradado?: string;
  icon?: IconSpec;
  /** Letra que se muestra si no hay ícono. */
  letra?: string;
};

export const SOCIAL_CHANNELS: SocialChannelInfo[] = [
  {
    kind: 'facebook',
    nombre: 'Facebook',
    queTrae: 'Publicaciones, mensajes de clientes y anuncios.',
    color: '#1877F2',
    letra: 'f',
  },
  {
    kind: 'instagram',
    nombre: 'Instagram',
    queTrae: 'Tus publicaciones, seguidores y alcance.',
    color: '#DD2A7B',
    degradado: 'linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)',
    icon: { ios: 'camera', android: 'photo_camera' },
  },
  {
    kind: 'tiktok',
    nombre: 'TikTok',
    queTrae: 'Videos, vistas e interacción.',
    color: '#111111',
    icon: { ios: 'music.note', android: 'music_note' },
  },
];

export type DataChannelInfo = {
  kind: 'drive' | 'erp' | 'crm' | 'mcp' | 'api';
  titulo: string;
  /** Una línea para la tarjeta del selector. */
  corto: string;
  /** Explicación sencilla que se muestra en el formulario. */
  explicacion: string;
  ejemplos: string;
  color: string;
  icon: IconSpec;
  urlLabel: string;
  urlPlaceholder: string;
  /** Si pide una llave de acceso (API key o token). */
  pideLlave: boolean;
  /** Si el usuario indica qué contiene (cuadros financieros, nómina...). */
  pideContenido: boolean;
};

export const DATA_CHANNELS: DataChannelInfo[] = [
  {
    kind: 'drive',
    titulo: 'Archivos en la nube',
    corto: 'Drive, OneDrive o Dropbox',
    explicacion:
      'Pega el enlace de una carpeta o archivo donde tengas tus cuadros financieros, nóminas, inventarios o ventas. Puede ser un Excel, una hoja de cálculo o un PDF. Solo necesitas compartirlo como "Cualquier persona con el enlace puede ver".',
    ejemplos: 'Google Drive, Google Sheets, OneDrive, Dropbox',
    color: '#0F9D58',
    icon: { ios: 'folder.fill', android: 'folder' },
    urlLabel: 'Enlace del archivo o carpeta',
    urlPlaceholder: 'https://drive.google.com/…',
    pideLlave: false,
    pideContenido: true,
  },
  {
    kind: 'erp',
    titulo: 'ERP o sistema contable',
    corto: 'Facturación, contabilidad, inventario',
    explicacion:
      'Conecta el sistema donde facturas o llevas la contabilidad. Pide a tu proveedor la dirección de la API y una llave de acceso de solo lectura, y pégalas aquí.',
    ejemplos: 'Odoo, SAP Business One, Contífico, Alegra, Siigo',
    color: '#7C3AED',
    icon: { ios: 'building.columns.fill', android: 'account_balance' },
    urlLabel: 'Dirección de la API',
    urlPlaceholder: 'https://miempresa.odoo.com/api',
    pideLlave: true,
    pideContenido: false,
  },
  {
    kind: 'crm',
    titulo: 'CRM de clientes',
    corto: 'Clientes, prospectos y seguimiento',
    explicacion:
      'Conecta el sistema donde guardas a tus clientes y prospectos. Con la dirección de la API y una llave de acceso, tus clientes aparecen en el módulo de Ventas.',
    ejemplos: 'HubSpot, Zoho CRM, Salesforce, Pipedrive',
    color: '#EA580C',
    icon: { ios: 'person.2.fill', android: 'groups' },
    urlLabel: 'Dirección de la API',
    urlPlaceholder: 'https://api.hubapi.com',
    pideLlave: true,
    pideContenido: false,
  },
  {
    kind: 'mcp',
    titulo: 'Servidor MCP',
    corto: 'Para que la asesora 360 use otra herramienta',
    explicacion:
      'Un servidor MCP deja que tu asesora 360 consulte otra herramienta por ti, por ejemplo tu calendario o tu tienda en línea. Pega la URL que te da el servicio.',
    ejemplos: 'Cualquier servicio que ofrezca una URL MCP',
    color: '#0B1B3F',
    icon: { ios: 'point.3.connected.trianglepath.dotted', android: 'hub' },
    urlLabel: 'URL del servidor MCP',
    urlPlaceholder: 'https://mcp.miservicio.com/mcp',
    pideLlave: false,
    pideContenido: false,
  },
  {
    kind: 'api',
    titulo: 'Otro sistema (API)',
    corto: 'Tu tienda en línea o un sistema propio',
    explicacion:
      'Si tu tienda en línea o un sistema hecho a tu medida tiene una API, pega su dirección y la llave de acceso.',
    ejemplos: 'Shopify, WooCommerce, un sistema propio',
    color: '#0891B2',
    icon: { ios: 'link', android: 'link' },
    urlLabel: 'Dirección de la API',
    urlPlaceholder: 'https://mitienda.com/api',
    pideLlave: true,
    pideContenido: false,
  },
];

/** Qué puede contener un archivo en la nube. */
export const CONTENIDOS = ['Estados financieros', 'Nómina', 'Inventario', 'Ventas', 'Facturas', 'Otro'];

export function getDataChannel(kind: ChannelKind) {
  return DATA_CHANNELS.find((c) => c.kind === kind);
}
