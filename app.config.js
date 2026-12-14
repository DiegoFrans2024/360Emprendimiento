// Configuración dinámica: parte de app.json y, solo al publicar en GitHub Pages
// (GITHUB_PAGES=1), exporta la web como sitio estático bajo EXPO_BASE_URL
// (por defecto /360Emprendimiento). En desarrollo local no cambia nada.
module.exports = ({ config }) => {
  if (process.env.GITHUB_PAGES !== '1') return config;
  return {
    ...config,
    web: { ...config.web, output: 'static' },
    experiments: { ...config.experiments, baseUrl: process.env.EXPO_BASE_URL || '/360Emprendimiento' },
  };
};
