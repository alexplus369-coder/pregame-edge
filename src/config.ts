// ============================================================
//  CONFIGURACIÓN GENERAL — edita este archivo desde GitHub
//  (lápiz ✏️ arriba a la derecha) y guarda con "Commit changes".
//  El sitio se vuelve a publicar solo en ~1 minuto.
// ============================================================

export const SITE = {
  name: 'Pregame Edge',
  shortName: 'PregameEdge',
  tagline: 'Análisis, datos y pronósticos de fútbol y basketball',
  description:
    'Artículos de deportes con datos, tendencias y análisis previos al partido: Liga MX, Champions, NBA y más.',
  // URL pública definitiva (cámbiala cuando conectes tu dominio propio)
  url: 'https://pregame-edge.onrender.com',
  lang: 'es',
  locale: 'es_MX',
  author: 'Pregame Edge',
  // Correo de contacto público (déjalo vacío para no mostrarlo)
  contactEmail: '',
  social: {
    youtube: '',
    x: '',
    instagram: '',
    tiktok: '',
  },
  // Categorías que aparecen en el menú (el texto debe coincidir con "category" del artículo)
  categories: ['Fútbol', 'Liga MX', 'Champions', 'NBA', 'Pronósticos', 'Análisis'],
  // Aviso que aparece al pie de página
  disclaimer:
    'Contenido informativo para mayores de 18 años. Los pronósticos no garantizan resultados. Si apuestas, hazlo con responsabilidad.',
};

// ============================================================
//  PUBLICIDAD
// ============================================================
export const ADS = {
  // Tu ID de editor de AdSense, ej. 'ca-pub-1234567890123456'. Vacío = sin anuncios.
  adsenseClient: '',
  // IDs de bloques de anuncio (data-ad-slot) creados en AdSense → Anuncios → Por bloque de anuncios
  slots: {
    inArticle: '', // dentro del artículo (después de la intro)
    endOfArticle: '', // al terminar el artículo
    feed: '', // en la portada / listados
  },

  // ---- Botón "Ver más" (desbloqueo del artículo completo) ----
  // Ruta del bloque "Rewarded" de Google Ad Manager, ej. '/1234567/pregame_rewarded'.
  // Vacío = se intenta la red alternativa (window.triggerCustomAd) y si no hay, se desbloquea directo.
  rewardedAdUnitPath: '',
  // Después de ver un anuncio, todos los artículos quedan desbloqueados por estos minutos
  unlockMinutes: 30,
  // Texto del botón
  readMoreText: 'Ver más',
  readMoreHelper: 'Mira un anuncio breve para leer el artículo completo. Así mantenemos el contenido gratis.',
};

// ============================================================
//  GUMROAD (enlace al final de cada artículo)
// ============================================================
export const GUMROAD = {
  // Producto por defecto si el artículo no trae su propio gumroadUrl. Vacío = no se muestra.
  defaultUrl: 'https://gumroad.com/',
  defaultTitle: 'Pack de pronósticos y plantillas de análisis',
  defaultSubtitle: 'Hojas de cálculo, modelos y picks descargables para analizar cada jornada.',
  defaultCtaText: 'Ver en Gumroad',
  defaultPrice: '',
  // Oculta los botones de Gumroad cuando el sitio se abre dentro de la app de Android/iOS.
  // Recomendado: las tiendas pueden rechazar apps que venden contenido digital con enlaces externos.
  hideInApp: true,
};
