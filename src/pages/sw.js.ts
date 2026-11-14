import type { APIRoute } from 'astro';

// El Service Worker se genera en cada publicación con una versión nueva,
// así los lectores siempre reciben los artículos y estilos actualizados.
const VERSION = new Date().toISOString().replace(/\D/g, '').slice(0, 12);

const sw = `
const VERSION = '${VERSION}';
const STATIC = 'pe-static-' + VERSION;
const PAGES = 'pe-paginas';
const SAVED = 'pe-articulos';
const OFFLINE = '/offline/';
const PRECACHE = ['/', OFFLINE, '/favoritos/', '/manifest.webmanifest', '/icons/icon-192.png', '/favicon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(STATIC).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pe-static-') && k !== STATIC).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trimPages(max) {
  const c = await caches.open(PAGES);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // No tocar anuncios, Gumroad, YouTube ni otros dominios
  if (url.origin !== self.location.origin) return;

  // Páginas: red primero, copia offline de respaldo
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(PAGES).then((c) => c.put(req, copy)).then(() => trimPages(60));
          }
          return res;
        })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || caches.match(OFFLINE))
    );
    return;
  }

  // Archivos con hash (/_astro/), fuentes, íconos e imágenes: caché primero
  if (/^\\/(_astro|icons|images|og)\\//.test(url.pathname) || /\\.(woff2?|png|jpe?g|webp|avif|svg)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then((hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(STATIC).then((c) => c.put(req, copy));
          }
          return res;
        })
      )
    );
  }
});
`;

export const GET: APIRoute = () =>
  new Response(sw.trim(), { headers: { 'Content-Type': 'application/javascript; charset=utf-8' } });
