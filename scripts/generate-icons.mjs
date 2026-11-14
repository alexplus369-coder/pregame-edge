// Genera los íconos PNG de la app a partir del logo SVG. Uso: npm run icons
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs';

const mark = '<path d="M14 46 L30 14 L38 14 L26 38 L50 38 L46 46 Z" fill="#c8ff2e"/><path d="M40 18 L52 18 L48 26 L36 26 Z" fill="#ff5a1f"/>';
const square = (rx) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${rx}" fill="#0a0d12"/>${mark}</svg>`;
// Maskable: el logo dentro de la zona segura (80%)
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0a0d12"/><g transform="translate(9.6 9.6) scale(0.7)">${mark}</g></svg>`;

const out = (svg, size, file) => {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
  fs.writeFileSync(`public/icons/${file}`, png);
  console.log('✔', file);
};
fs.mkdirSync('public/icons', { recursive: true });
out(square(14), 192, 'icon-192.png');
out(square(14), 512, 'icon-512.png');
out(square(0), 180, 'apple-touch-icon.png');
out(maskable, 512, 'icon-maskable-512.png');
