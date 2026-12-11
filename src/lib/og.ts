// Social share images (1200×630 PNG) drawn at build time in the site's hand-made style.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));
const fonts = [
  { name: 'Shantell', data: font('@fontsource/shantell-sans', 'shantell-sans-latin-800-normal.woff'), weight: 800 as const, style: 'normal' as const },
  { name: 'Atkinson', data: font('@fontsource/atkinson-hyperlegible', 'atkinson-hyperlegible-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Atkinson', data: font('@fontsource/atkinson-hyperlegible', 'atkinson-hyperlegible-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
];

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: unknown[]): Node => ({
  type,
  props: { style, children: children.length === 1 ? children[0] : children },
});

const logo = (color: string): Node => ({
  type: 'svg',
  props: {
    width: 56, height: 62, viewBox: '0 0 40 44', fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linecap': 'round',
    children: [
      { type: 'ellipse', props: { cx: 20, cy: 9, rx: 15, ry: 5.5 } },
      { type: 'path', props: { d: 'M5 9.5c-.4 8 .3 17 .2 25.5 3 4 26.5 4.2 29.6-.3.4-8.4-.3-17-.1-25.4' } },
      { type: 'path', props: { d: 'M5.3 21.5c4 3.6 25.4 3.8 29.4-.2', opacity: 0.7 } },
    ],
  },
});

export async function ogImage(o: { title: string; kicker: string; color: string; footer: string }): Promise<Buffer> {
  const size = o.title.length > 60 ? 58 : o.title.length > 36 ? 68 : 80;
  const tree = h(
    'div',
    { width: 1200, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', padding: '64px 72px 56px', background: '#15182b', color: '#f3eee6', fontFamily: 'Atkinson', position: 'relative' },
    h('div', { display: 'flex', alignItems: 'center', gap: 18 },
      logo('#FFC857'),
      h('div', { fontFamily: 'Shantell', fontSize: 40, color: '#f3eee6' }, 'sqlTechHead'),
    ),
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22, flexGrow: 1 },
      h('div', { display: 'flex' },
        h('div', { display: 'flex', fontSize: 28, fontWeight: 700, color: '#15182b', background: o.color, padding: '6px 20px', borderRadius: '18px 12px 20px 14px', transform: 'rotate(-2deg)' }, o.kicker),
      ),
      h('div', { display: 'flex', fontFamily: 'Shantell', fontSize: size, lineHeight: 1.08, maxWidth: 1000 }, o.title),
    ),
    h('div', { display: 'flex', fontSize: 26, color: '#cfc9de' }, o.footer),
    {
      type: 'svg',
      props: {
        width: 1200, height: 630, viewBox: '0 0 1200 630', style: { position: 'absolute', left: 0, top: 0 },
        children: [
          { type: 'path', props: { d: 'M-20 612c120-22 240 22 360 0s240-22 360 0 240 22 360 0 160-16 160-16', stroke: '#3a3f66', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' } },
          { type: 'circle', props: { cx: 1080, cy: 120, r: 70, fill: o.color, opacity: 0.16 } },
          { type: 'circle', props: { cx: 1130, cy: 200, r: 26, fill: o.color, opacity: 0.3 } },
        ],
      },
    },
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
