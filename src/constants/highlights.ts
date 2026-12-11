/**
 * Lo más destacado del negocio para el carrusel de inicio.
 * DATOS DE EJEMPLO: reemplazar por los datos reales cuando exista el backend.
 */
export const SAMPLE_HIGHLIGHTS = {
  finanzas: {
    periodo: 'Diciembre',
    ingresos: 48250,
    gastos: 31780,
    /** Variación de la utilidad frente al mes anterior, en %. */
    variacion: 18,
  },
  logro: {
    titulo: '¡Superaste tu meta de ventas!',
    detalle: 'Llegaste al 112 % de tu meta mensual, 5 días antes del cierre.',
  },
  publicacion: {
    red: 'Instagram',
    texto: '¡Nueva colección de temporada disponible! Pide la tuya antes de que se agote 🎄',
    meGusta: 1240,
    comentarios: 86,
    alcance: 15300,
  },
  producto: {
    nombre: 'Café de especialidad 500 g',
    emoji: '☕',
    unidades: 342,
    ingresos: 10260,
    /** Porcentaje de las ventas totales. */
    participacion: 21,
  },
};

export type Highlights = typeof SAMPLE_HIGHLIGHTS;
