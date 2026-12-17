import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { ENTRIES, entryOf } from '@/components/seo';

// The picture shown when a page is shared on WhatsApp, X, LinkedIn or Slack: the page's title beside its photo.
// One is drawn for every page at build time, at /og/<page>/card.jpg: a JPEG, since WhatsApp skips pictures over about 300 KB. Colours match styles/tokens.css.

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => ENTRIES.map(({ path }) => ({ path: [...path.split('/').filter(Boolean), 'card.jpg'] }));

const WIDTH = 1200, HEIGHT = 630, PHOTO = 500;
const PAPER = 'rgb(251 248 242)', INK = 'rgb(36 23 15)', MUTED = 'rgb(107 92 78)', TERRACOTTA = 'rgb(194 87 31)';

const font = readFile(join(process.cwd(), 'app/fonts/sora-600-latin.woff'));
const image = (name: string) => readFile(join(process.cwd(), 'public/img', name));
const dataUrl = async (name: string, width: number, height: number) =>
  `data:image/png;base64,${(await sharp(await image(name)).resize(width, height, { fit: 'cover' }).png().toBuffer()).toString('base64')}`;
const logo = dataUrl('logo.webp', 200, 40);

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const path = `/${(await params).path.slice(0, -1).join('/')}`;
  const { title, photo } = entryOf(path);
  const words = title.replace(/^Mansa \| /, '');
  const drawn = new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: PAPER }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: WIDTH - PHOTO, padding: '64px 64px 56px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a picture, not a page */}
          <img src={await logo} width={200} height={40} alt="" />
          <div style={{ display: 'flex', fontSize: words.length > 44 ? 52 : 60, lineHeight: 1.12, letterSpacing: '-0.02em', color: INK }}>{words}</div>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 24, color: MUTED }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: TERRACOTTA, marginRight: 14 }} />
            mymansa.ai
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a picture, not a page */}
        <img src={await dataUrl(`photo-${photo}.webp`, PHOTO, HEIGHT)} width={PHOTO} height={HEIGHT} alt="" />
      </div>
    ),
    { width: WIDTH, height: HEIGHT, fonts: [{ name: 'Sora', data: await font, weight: 600, style: 'normal' }] },
  );
  const jpeg = await sharp(Buffer.from(await drawn.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}
