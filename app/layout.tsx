import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@/components/Analytics';
import { cardOf, SITE } from '@/components/seo';
import { BASE, LANGUAGE_COUNT } from '@/content/site';
import './globals.css';

const sora = localFont({
  src: './fonts/sora-latin.woff2',
  variable: '--font-sora',
  weight: '100 800',
  adjustFontFallback: 'Arial',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});
const soraExt = localFont({
  src: './fonts/sora-latin-ext.woff2',
  variable: '--font-sora-ext',
  weight: '100 800',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1E00-1E9F, U+1EF2-1EFF' }],
});
// Montserrat, subset to the letters Sora is missing. See "Typography" in DESIGN.md.
const african = localFont({ src: './fonts/montserrat-african.woff2', variable: '--font-african', weight: '400 700', preload: false });

// Labels, dates and code on inner pages.
const mono = localFont({
  src: './fonts/roboto-mono-latin.woff2',
  variable: '--font-mono-latin',
  weight: '100 700',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
});
const monoAccents = localFont({
  src: './fonts/roboto-mono-vietnamese.woff2',
  variable: '--font-mono-accents',
  weight: '100 700',
  preload: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+1EA0-1EF9, U+20AB' }],
});

// What every page starts from. Each page sets its own title, description, address and sharing picture: see components/seo.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Mansa | The AI built for Africa', template: '%s | Mansa' },
  description: `AI that understands, translates and speaks ${LANGUAGE_COUNT} African languages and accents. Built by African Languages Lab.`,
  applicationName: 'Mansa',
  openGraph: { siteName: 'Mansa', locale: 'en_US', type: 'website', images: [{ url: cardOf('/'), width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', site: '@mymansaai' },
  ...(BASE && { robots: { index: false, follow: false } }), // the preview stays out of search engines
  other: { 'text-scale': 'scale' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#fbf8f2' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sora.variable} ${soraExt.variable} ${african.variable} ${mono.variable} ${monoAccents.variable}`}>
      {/* Browser extensions add attributes to the body before the page starts, which React would report as an error. */}
      <body suppressHydrationWarning>{children}{!BASE && <Analytics />}</body>
    </html>
  );
}
