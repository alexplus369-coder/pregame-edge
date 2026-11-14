import { Marked } from 'marked';
import { SITE } from '../config';

export type Segment = { type: 'html'; html: string } | { type: 'gumroad' } | { type: 'ad' };

const SITE_HOST = new URL(SITE.url).host;

const marked = new Marked({ gfm: true, breaks: false });

marked.use({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const t = title ? ` title="${escapeAttr(title)}"` : '';
      let external = false;
      try {
        const u = new URL(href, SITE.url);
        external = u.host !== SITE_HOST && /^https?:/.test(u.protocol);
      } catch {
        /* ruta relativa */
      }
      if (!external) return `<a href="${escapeAttr(href)}"${t}>${text}</a>`;
      const rel = /gumroad\.com/i.test(href) ? 'noopener noreferrer sponsored' : 'noopener noreferrer';
      return `<a href="${escapeAttr(href)}"${t} target="_blank" rel="${rel}">${text}</a>`;
    },
    image({ href, title, text }) {
      const t = title ? ` title="${escapeAttr(title)}"` : '';
      const img = `<img src="${escapeAttr(href)}" alt="${escapeAttr(text)}"${t} loading="lazy" decoding="async" />`;
      return text ? `<figure>${img}<figcaption>${escapeHtml(text)}</figcaption></figure>` : img;
    },
  },
});

function escapeAttr(s: string) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
function escapeHtml(s: string) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ---- Marcadores que escribes en Notion ----
// ===VER-MAS===  → corta el artículo: lo de abajo se desbloquea con anuncio
// ===GUMROAD===  → inserta la tarjeta de Gumroad en ese punto
const VER_MAS = /^[ \t]*(?:\\?=){2,}\s*VER[\s_-]*M[AÁ]S\s*(?:\\?=){2,}[ \t]*$|<!--\s*ver-?mas\s*-->/gim;
const GUMROAD = /^[ \t]*(?:\\?=){2,}\s*GUMROAD\s*(?:\\?=){2,}[ \t]*$/gim;

const YT =
  /^[ \t]*<?(https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})[^\s>]*)>?[ \t]*$/gm;
const VIDEO_FILE = /^[ \t]*<?(https?:\/\/\S+\.(?:mp4|webm)(?:\?\S*)?)>?[ \t]*$/gim;

function preprocess(md: string) {
  return (
    md
      // Notion a veces exporta saltos de línea con espacios raros
      .replace(/\u00a0/g, ' ')
      // Notion puede copiar un video como [texto](url): lo convertimos a URL sola
      .replace(/^[ \t]*\[[^\]]*\]\((https?:\/\/[^)\s]+)\)[ \t]*$/gm, (m, url) =>
        /youtu\.?be|\.(mp4|webm)(\?|$)/i.test(url) ? url : m,
      )
      .replace(
        YT,
        (_m, url, id) =>
          `\n\n<div class="video-embed not-prose" data-yt="${id}"><button type="button" aria-label="Reproducir video"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="Video de YouTube" loading="lazy" decoding="async" /><span class="play"></span></button><a class="sr-only" href="${escapeAttr(url)}">Ver en YouTube</a></div>\n\n`,
      )
      .replace(
        VIDEO_FILE,
        (_m, url) =>
          `\n\n<div class="video-embed not-prose"><video controls preload="metadata" playsinline src="${escapeAttr(url)}"></video></div>\n\n`,
      )
      .replace(GUMROAD, '\n\n<!--PE:GUMROAD-->\n\n')
  );
}

function toSegments(html: string, insertAd: boolean): Segment[] {
  let h = html;
  if (insertAd) {
    // Inserta un anuncio después del 3er párrafo si el texto es lo bastante largo
    let count = 0;
    const paragraphs = (h.match(/<\/p>/g) || []).length;
    if (paragraphs >= 5) {
      h = h.replace(/<\/p>/g, (m) => (++count === 3 ? `${m}<!--PE:AD-->` : m));
    }
  }
  const out: Segment[] = [];
  for (const part of h.split(/(<!--PE:(?:GUMROAD|AD)-->)/)) {
    if (part === '<!--PE:GUMROAD-->') out.push({ type: 'gumroad' });
    else if (part === '<!--PE:AD-->') out.push({ type: 'ad' });
    else if (part.trim()) out.push({ type: 'html', html: part });
  }
  return out;
}

export async function renderArticle(body: string) {
  const md = preprocess(body ?? '');
  const [visibleMd, ...rest] = md.split(VER_MAS);
  const hiddenMd = rest.join('\n');
  const visibleHtml = await marked.parse(visibleMd);
  const hiddenHtml = hiddenMd.trim() ? await marked.parse(hiddenMd) : '';
  const words = (body || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return {
    visible: toSegments(visibleHtml, true),
    hidden: hiddenHtml ? toSegments(hiddenHtml, false) : null,
    hasGumroadMarker: /<!--PE:GUMROAD-->/.test(visibleHtml + hiddenHtml),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    words,
  };
}

export function plainExcerpt(body: string, max = 220) {
  const txt = (body || '')
    .replace(VER_MAS, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return txt.length > max ? txt.slice(0, max).replace(/\s\S*$/, '') + '…' : txt;
}
