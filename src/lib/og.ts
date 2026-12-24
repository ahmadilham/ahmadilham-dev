import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

// Social preview images, rendered at build time in the site's dark palette.
// Colours mirror the dark tokens in global.css; satori can't read CSS variables.
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 627;

const BG = '#0b0d12';
const INK = '#f2f3f5';
const ACCENT_TEXT = '#9db0ff';
const DOT = '#2f55d4';

const font = (path: string) => readFile(join(process.cwd(), 'node_modules/@fontsource', path));
const fonts = Promise.all([
  font('geist/files/geist-latin-600-normal.woff'),
  font('geist-mono/files/geist-mono-latin-500-normal.woff'),
]);

type Node = { type: string; props: Record<string, unknown> };
const box = (style: Record<string, unknown>, children?: string | Node[]): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

// Long titles step down so they always fit the frame.
const titleSize = (title: string) => (title.length > 70 ? 72 : title.length > 60 ? 80 : 90);

export async function renderOg(title: string, eyebrow: string): Promise<Uint8Array<ArrayBuffer>> {
  const [sans, mono] = await fonts;
  const tree = box(
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      // Without this satori adds the padding outside the frame and clips the text.
      boxSizing: 'border-box',
      padding: '60px 64px 52px',
      flexDirection: 'column',
      justifyContent: 'space-between',
      background: BG,
      color: INK,
      fontFamily: 'Geist',
      fontWeight: 600,
    },
    [
      box({ flexDirection: 'column' }, [
        box({ fontFamily: 'Geist Mono', fontWeight: 500, fontSize: 32, color: ACCENT_TEXT }, eyebrow),
        box(
          { marginTop: 32, fontSize: titleSize(title), lineHeight: 1.1, letterSpacing: '-0.03em' },
          title,
        ),
      ]),
      box({ alignItems: 'center', fontSize: 32 }, [
        box(
          {
            position: 'relative',
            width: 60,
            height: 60,
            marginRight: 20,
            borderRadius: 13,
            alignItems: 'center',
            justifyContent: 'center',
            background: INK,
            color: BG,
            fontFamily: 'Geist Mono',
            fontWeight: 500,
            fontSize: 27,
          },
          [
            box({}, 'ai'),
            box({ position: 'absolute', right: 8, bottom: 8, width: 10, height: 10, borderRadius: 5, background: DOT }),
          ],
        ),
        box({}, 'Ahmad Ilham'),
      ]),
    ],
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: [
      { name: 'Geist', data: sans, weight: 600, style: 'normal' },
      { name: 'Geist Mono', data: mono, weight: 500, style: 'normal' },
    ],
  });
  return new Uint8Array(new Resvg(svg).render().asPng());
}
