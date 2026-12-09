import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import { SITE } from './src/config.ts';

// Fichas HTML de public/partidos/ también van al sitemap
const fichas = fs.existsSync('./public/partidos')
  ? fs.readdirSync('./public/partidos').filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => `${SITE.url}/partidos/${f}`)
  : [];

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      customPages: fichas,
      filter: (page) => !/\/(offline|favoritos|buscar)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
