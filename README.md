# Pregame Edge — web app de artículos deportivos

Web app (PWA) hecha con **Astro**: HTML estático ultrarrápido, buen SEO, instalable en Android/iOS y lista para empaquetar en Google Play y App Store.

**Monetización incluida**
- Anuncios AdSense dentro del artículo, al final y en la portada.
- Botón **"Ver más"**: la segunda parte del artículo se desbloquea tras un anuncio bonificado (rewarded). El texto completo sigue en el HTML para que Google lo indexe.
- Tarjeta de **Gumroad** al final de cada artículo (y donde quieras con `===GUMROAD===`).

**Funciones de app**: guardados para leer sin conexión, buscador, modo claro/oscuro, compartir, aviso "Instalar", página sin conexión, imágenes para redes generadas automáticamente, sitemap, RSS y datos estructurados de Google.

---

## Publicar un artículo (desde celular, tablet o PC)

1. Escribe en Notion copiando la estructura de `src/content/articulos/_plantilla.md`.
2. Selecciona todo y copia.
3. Abre este enlace (guárdalo en favoritos):
   `https://github.com/alexplus369-coder/pregame-edge/new/main/src/content/articulos`
4. Nombre del archivo: la URL en minúsculas, sin acentos ni espacios, terminada en `.md`
   (ej. `america-vs-chivas-previa.md`).
5. Pega el texto y toca **Commit changes**. En 1–2 minutos está publicado.

### Cabecera del artículo

```yaml
---
title: "Título (ideal: menos de 65 caracteres)"
description: "Resumen para Google (ideal: menos de 160 caracteres)"
pubDate: 2026-11-14
category: "Liga MX"          # debe coincidir con una categoría de src/config.ts
tags: "América, Chivas, clásico"
cover: "/images/mi-foto.webp" # opcional
gumroadUrl: "https://tuusuario.gumroad.com/l/producto"  # opcional
gumroadTitle: "Nombre del producto"                     # opcional
gumroadPrice: "$99 MXN"                                 # opcional
draft: false                  # true = no se publica
---
```

### Atajos dentro del texto

| Escribe en una línea sola | Resultado |
|---|---|
| `===VER-MAS===` | Lo de abajo queda difuminado hasta tocar "Ver más" y ver el anuncio |
| `===GUMROAD===` | Inserta la tarjeta de Gumroad en ese punto |
| Un enlace de YouTube | Reproductor de video ligero |
| Un enlace a `.mp4` | Reproductor de video |
| `![texto](/images/foto.webp)` | Imagen con pie de foto |

**Imágenes:** súbelas a `public/images/` en GitHub (`Add file → Upload files`). No uses imágenes pegadas en Notion: sus enlaces caducan.

Consejo SEO: deja visibles 300–500 palabras antes de `===VER-MAS===`.

---

## Configuración (`src/config.ts`)

Todo se edita en un solo archivo: nombre, URL, categorías, redes, AdSense, anuncio bonificado y producto de Gumroad por defecto.

### Activar AdSense
1. Cuando AdSense apruebe el sitio, pega tu ID en `ADS.adsenseClient` (ej. `ca-pub-123...`).
2. Crea bloques de anuncio y pega sus IDs en `ADS.slots`.
3. Crea `public/ads.txt` con la línea que te da AdSense.

### Anuncio bonificado del botón "Ver más"
- **Google Ad Manager** (recomendado): crea un bloque *Rewarded* y pega su ruta en `ADS.rewardedAdUnitPath`.
- **Otra red** (Monetag, etc.): define `window.triggerCustomAd = () => Promise` en su script.
- Sin red configurada, el botón desbloquea directo (el lector nunca se queda sin contenido).
- `ADS.unlockMinutes`: tras ver un anuncio, todo queda desbloqueado esos minutos.

---

## Android (Google Play) e iOS (App Store)

1. Abre https://www.pwabuilder.com y escribe la URL del sitio.
2. **Android**: elige *Trusted Web Activity*. En *Start URL* pon `/?source=twa`.
   Descarga el paquete y copia el `assetlinks.json` que te da a `public/.well-known/assetlinks.json`
   (ejemplo en `docs/assetlinks.ejemplo.json`).
3. **iOS**: PWABuilder genera un proyecto de Xcode (necesitas una Mac y la cuenta de Apple Developer).
   Agrega `PregameEdgeApp` al *user agent* o abre la URL con `?app=1`.

Dentro de la app (`?source=twa`, `?app=1` o user agent `PregameEdgeApp`) los botones de Gumroad se ocultan
automáticamente (`GUMROAD.hideInApp`), para evitar rechazos por venta de contenido digital fuera de la facturación de las tiendas.

---

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist
npm run icons    # regenera los íconos de la app
```

Hosting: cualquier hosting estático (Render, Cloudflare Pages, Netlify). Build: `npm ci && npm run build`, carpeta: `dist`.
