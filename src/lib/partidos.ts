import fs from 'node:fs';
import path from 'node:path';

// Lee las fichas HTML de public/partidos/ en cada publicación.
// Basta con subir un archivo .html a esa carpeta: aparece solo en el sitio.

export type Ficha = {
  url: string;
  title: string;
  home: string;
  away: string;
  date: string; // YYYY-MM-DD
  minute: number | null;
  prematch: boolean;
  mtime: number;
};

const DIR = path.resolve('./public/partidos');

function decode(s: string) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

export function getFichas(): Ficha[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.html') && f !== 'index.html')
    .map((f) => {
      const full = path.join(DIR, f);
      const html = fs.readFileSync(full, 'utf8').slice(0, 4000);
      const rawTitle = decode((html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '').trim());
      const date = f.match(/(\d{4}-\d{2}-\d{2})/)?.[1] ?? '';
      const minute = f.match(/-min(\d+)\.html$/)?.[1];
      // Título típico: "Ficha del modelo · Equipo A vs Equipo B · 2′"
      const parts = rawTitle.split('·').map((p) => p.trim());
      const match = parts.find((p) => / vs /i.test(p)) ?? f.replace(/\.html$/, '').replace(/-/g, ' ');
      const [home, away] = match.split(/ vs /i).map((s) => s.trim());
      return {
        url: `/partidos/${f}`,
        title: match,
        home: home ?? match,
        away: away ?? '',
        date,
        minute: minute ? Number(minute) : null,
        prematch: /prepartido/i.test(f),
        mtime: fs.statSync(full).mtimeMs,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || (b.minute ?? 0) - (a.minute ?? 0) || a.title.localeCompare(b.title));
}

export function formatFichaDate(d: string) {
  if (!d) return '';
  const dt = new Date(`${d}T12:00:00Z`);
  return dt.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
}
