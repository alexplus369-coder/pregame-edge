// Funciones "de app": tema, videos ligeros, guardados, compartir, instalación y modo sin conexión.

const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(s));

function toast(msg: string) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.style.opacity = '1';
  window.setTimeout(() => (el.style.opacity = '0'), 1800);
}

// ---------- Tema claro / oscuro ----------
$('#theme-toggle')?.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('pe_theme', dark ? 'dark' : 'light');
  } catch {}
  $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0a0d12' : '#f6f7f9');
});

// ---------- YouTube: carga el reproductor al tocar ----------
document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest('.video-embed[data-yt] button');
  if (!btn) return;
  const wrap = btn.parentElement as HTMLElement;
  const id = wrap.dataset.yt;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  iframe.title = 'Video de YouTube';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  wrap.innerHTML = '';
  wrap.appendChild(iframe);
});

// ---------- Guardados (favoritos sin conexión) ----------
type Saved = { id: string; url: string; title: string; description: string; category: string; date: string; image: string };
const FAV_KEY = 'pe_favoritos';
export function getSaved(): Saved[] {
  try {
    return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
  } catch {
    return [];
  }
}
function setSaved(list: Saved[]) {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
  } catch {}
}
function paintFav(btn: HTMLElement) {
  const on = getSaved().some((s) => s.id === btn.dataset.id);
  btn.setAttribute('aria-pressed', String(on));
  const lbl = btn.querySelector('[data-fav-label]');
  if (lbl) lbl.textContent = on ? 'Guardado' : 'Guardar';
  btn.querySelector('svg')?.setAttribute('fill', on ? 'currentColor' : 'none');
}
$$('[data-fav]').forEach((btn) => {
  paintFav(btn);
  btn.addEventListener('click', async () => {
    const d = btn.dataset as Record<string, string>;
    let list = getSaved();
    const exists = list.some((s) => s.id === d.id);
    if (exists) {
      list = list.filter((s) => s.id !== d.id);
      toast('Quitado de guardados');
    } else {
      list.unshift({ id: d.id, url: d.url, title: d.title, description: d.description, category: d.category, date: d.date, image: d.image });
      toast('Guardado para leer sin conexión');
      // Asegura la copia offline del artículo
      try {
        const cache = await caches.open('pe-articulos');
        await cache.add(d.url);
      } catch {}
    }
    setSaved(list);
    paintFav(btn);
  });
});

// ---------- Compartir ----------
$$('[data-share]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const data = { title: btn.dataset.title || document.title, url: btn.dataset.url || location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        toast('Enlace copiado');
      }
    } catch {}
  });
});

// ---------- Instalar como app (PWA) ----------
let deferred: any = null;
const banner = $('#install-banner');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferred = e;
  const dismissed = Number(localStorage.getItem('pe_install_dismissed') || 0);
  if (Date.now() - dismissed > 7 * 864e5 && !document.documentElement.classList.contains('in-app')) {
    window.setTimeout(() => banner?.removeAttribute('hidden'), 15000);
  }
});
$('#install-accept')?.addEventListener('click', async () => {
  banner?.setAttribute('hidden', '');
  if (deferred) {
    deferred.prompt();
    deferred = null;
  }
});
$('#install-dismiss')?.addEventListener('click', () => {
  banner?.setAttribute('hidden', '');
  try {
    localStorage.setItem('pe_install_dismissed', String(Date.now()));
  } catch {}
});

// ---------- Service Worker ----------
if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
  const registerSW = () => navigator.serviceWorker.register('/sw.js').catch(() => {});
  if (document.readyState === 'complete') registerSW();
  else window.addEventListener('load', registerSW);
}

// ---------- Aviso sin conexión ----------
window.addEventListener('offline', () => toast('Sin conexión: puedes leer tus artículos guardados'));
window.addEventListener('online', () => toast('Conexión restablecida'));
