import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { SITE } from '../config';

let fonts: { name: string; data: Buffer; weight: 700 | 800 | 600; style: 'normal' }[] | null = null;

async function loadFonts() {
  if (fonts) return fonts;
  const base = path.resolve('./node_modules/@fontsource');
  const [b800, i600] = await Promise.all([
    fs.readFile(path.join(base, 'barlow-condensed/files/barlow-condensed-latin-800-normal.woff')),
    fs.readFile(path.join(base, 'inter/files/inter-latin-600-normal.woff')),
  ]);
  fonts = [
    { name: 'Barlow', data: b800, weight: 800, style: 'normal' },
    { name: 'Inter', data: i600, weight: 600, style: 'normal' },
  ];
  return fonts;
}

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export async function ogImage({ title, category }: { title: string; category?: string }) {
  const len = title.length;
  const size = len > 90 ? 64 : len > 60 ? 76 : 92;
  const domain = new URL(SITE.url).host;

  const tree = h(
    'div',
    {
      // satori suma el padding al tamaño: 1060+140 = 1200, 510+120 = 630
      width: 1060,
      height: 510,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '60px 70px',
      fontFamily: 'Inter',
      backgroundColor: '#0a0d12',
      // franjas diagonales de acento (naranja + lima)
      backgroundImage:
        'linear-gradient(108deg, #0a0d12 0%, #121a24 74%, #ff5a1f 74%, #ff5a1f 77%, #0a0d12 77%, #0a0d12 78.5%, #c8ff2e 78.5%, #c8ff2e 100%)',
    },
    [
      h(
        'div',
        { display: 'flex' },
        h('div', { display: 'flex', backgroundColor: '#c8ff2e', color: '#0a0d12', padding: '8px 22px', borderRadius: 999, fontSize: 28, fontFamily: 'Barlow', fontWeight: 800, letterSpacing: 2 }, (category || 'Análisis').toUpperCase()),
      ),
      h('div', { display: 'flex', color: '#ffffff', fontFamily: 'Barlow', fontWeight: 800, fontSize: size, lineHeight: 1.0, width: 800, letterSpacing: -0.5 }, title),
      h('div', { display: 'flex', alignItems: 'center', width: 800, fontFamily: 'Barlow', fontWeight: 800, fontSize: 40, color: '#ffffff' }, [
        h('div', { display: 'flex' }, 'PREGAME'),
        h('div', { display: 'flex', color: '#c8ff2e' }, 'EDGE'),
        h('div', { display: 'flex', marginLeft: 24, color: '#8a95a5', fontSize: 26, fontFamily: 'Inter', fontWeight: 600 }, domain),
      ]),
    ],
  );

  const svg = await satori(tree as any, { width: 1200, height: 630, fonts: await loadFonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
