import type { Metadata } from 'next';
import { ARTICLES, articleHref, type Article } from '@/content/articles';
import { INDUSTRIES } from '@/content/industries';
import { CAPABILITIES } from '@/content/pages/capabilities';
import * as ENTERPRISE from '@/content/pages/enterprise';
import * as PRICING from '@/content/pages/pricing';
import * as PRODUCTS from '@/content/pages/products';
import * as RESOURCES from '@/content/pages/resources';
import { SEO } from '@/content/seo';
import { BASE, CONTACT_EMAIL, LINKS, LIVE_SITE, SOCIAL } from '@/content/site';
import { STORY_PAGES } from '@/content/stories';
import type { Page, Photo } from '@/content/types';
import { USE_CASES } from '@/content/use-cases';
import { VIDEOS, WORKSHOPS } from '@/content/videos';

// Everything search engines and link previews read: one entry per page that should be found.
// Page titles and descriptions come from content/seo.ts first, then from the page's own words.
// The sitemap, the sharing images (app/og) and each page's metadata are all made from this list.

/** Where this copy of the site lives: the live site, or the preview's folder on GitHub Pages. */
export const SITE = process.env.NEXT_PUBLIC_SITE || LIVE_SITE;
/** The full address of a page or file. The preview's pages end in a slash. */
export const urlOf = (path: string) => SITE + (BASE && !/\.\w+$/.test(path) ? path.replace(/\/?$/, '/') : path);

export type Entry = { path: string; name: string; description: string; photo: Photo; page?: Page; article?: Article };

const photoOf = (page: Page) => (JSON.stringify(page.sections).match(/"photo":"(\w+)"/)?.[1] ?? 'dusk') as Photo;
const fromPage = (path: string, page: Page): Entry => ({ path, name: page.title, description: page.description, photo: photoOf(page), page });
const USE_CASE_PHOTOS: Record<string, Photo> = { support: 'market', localization: 'evening', research: 'hills', development: 'night', education: 'baobab', operations: 'seeds' };

export const ENTRIES: Entry[] = [
  { path: '/', name: 'Home', description: SEO['/'].description!, photo: 'dusk' },
  fromPage('/products', PRODUCTS.OVERVIEW),
  fromPage('/products/mansa-ai', PRODUCTS.MANSA_AI),
  fromPage('/products/mansa-agent', PRODUCTS.MANSA_AGENT),
  fromPage('/products/interpret', PRODUCTS.INTERPRET),
  fromPage('/products/translate', PRODUCTS.TRANSLATE),
  fromPage('/products/transcribe', PRODUCTS.TRANSCRIBE),
  fromPage('/products/text-to-speech', PRODUCTS.SPEECH),
  fromPage('/products/voice-agents', PRODUCTS.VOICE_AGENTS),
  { path: '/products/plugins', name: 'Plugins and connectors', description: SEO['/products/plugins'].description!, photo: 'night' },
  { path: '/products/mansa-nano', name: 'Mansa Nano', description: SEO['/products/mansa-nano'].description!, photo: 'meadow' },
  ...Object.entries(CAPABILITIES).map(([slug, page]) => fromPage(`/capabilities/${slug}`, page)),
  fromPage('/enterprise', ENTERPRISE.OVERVIEW),
  fromPage('/enterprise/api', ENTERPRISE.API),
  fromPage('/enterprise/teams', ENTERPRISE.TEAMS),
  fromPage('/enterprise/mansa-for-enterprise', ENTERPRISE.ENTERPRISE),
  fromPage('/enterprise/customers', ENTERPRISE.CUSTOMER_STORIES),
  fromPage('/enterprise/contact-sales', ENTERPRISE.CONTACT_SALES),
  { path: '/privacy', name: 'Privacy Policy', description: 'How African Languages Lab AI Solutions LTD collects, uses and protects personal information across Mansa and related services.', photo: 'hills' },
  { path: '/terms', name: 'Terms of Service', description: 'The terms for using Mansa, operated by African Languages Lab.', photo: 'hills' },
  ...STORY_PAGES.map((s): Entry => ({ path: `/enterprise/customers/${s.slug}`, name: s.title, description: s.about, photo: s.photo })),
  fromPage('/pricing', PRICING.INDIVIDUAL),
  fromPage('/pricing/enterprise', PRICING.ENTERPRISE_PRICING),
  fromPage('/pricing/api', PRICING.API_PRICING),
  ...INDUSTRIES.map((i): Entry => ({ path: `/industries/${i.slug}`, name: `Mansa for ${i.short}`, description: i.lead, photo: i.photo })),
  ...USE_CASES.map((u): Entry => ({ path: `/use-cases/${u.slug}`, name: `${u.name} with Mansa`, description: u.lead, photo: USE_CASE_PHOTOS[u.slug] ?? 'dusk' })),
  fromPage('/resources/blog', RESOURCES.BLOG),
  fromPage('/resources/news', RESOURCES.NEWS),
  fromPage('/resources/guides', RESOURCES.GUIDES),
  fromPage('/resources/tutorials', RESOURCES.TUTORIALS),
  fromPage('/resources/community', RESOURCES.COMMUNITY),
  fromPage('/resources/supported-languages', RESOURCES.SUPPORTED),
  fromPage('/resources/use-cases', RESOURCES.USES),
  ...ARTICLES.map((a): Entry => ({ path: articleHref(a), name: a.title, description: a.lead, photo: a.photo, article: a })),
  ...VIDEOS.map((v): Entry => ({ path: `/resources/${v.shelf}/${v.slug}`, name: v.title, description: v.about, photo: v.photo })),
  ...WORKSHOPS.map((w): Entry => ({ path: `/resources/events/${w.slug}`, name: w.title, description: w.about, photo: w.photo })),
];

const BY_PATH = new Map(ENTRIES.map((e) => [e.path, e]));
export const entryOf = (path: string) => {
  const entry = BY_PATH.get(path);
  if (!entry) throw new Error(`${path} is missing from ENTRIES in components/seo.tsx`);
  return { ...entry, title: SEO[path]?.title ?? entry.name, description: SEO[path]?.description ?? entry.description };
};

/** The 1200 × 630 picture shown when a page is shared, drawn by app/og. */
export const cardOf = (path: string) => urlOf(`/og${path === '/' ? '' : path}/card.jpg`);

export function metaOf(path: string): Metadata {
  const { title, description, article } = entryOf(path);
  const url = urlOf(path);
  const images = [{ url: cardOf(path), width: 1200, height: 630, alt: title }];
  const branded = title.includes('Mansa') || title.length > 52; // the layout adds " | Mansa" to the rest
  return {
    title: branded ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: 'Mansa', locale: 'en_US', images,
      ...(article ? { type: 'article', ...(article.date && { publishedTime: article.date }) } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', site: '@mymansaai', title, description, images },
  };
}

// Structured data. Only facts that are on the page: no prices, ratings or reviews, since those are still samples.

const ORG = `${LIVE_SITE}/#organization`;
const organization = {
  '@type': 'Organization', '@id': ORG, name: 'Mansa', url: LIVE_SITE, logo: urlOf('/img/logo.webp'), email: CONTACT_EMAIL,
  sameAs: SOCIAL.map((s) => s.href),
  parentOrganization: { '@type': 'Organization', name: 'African Languages Lab', url: LINKS.lab },
};

function graphOf(path: string): object[] {
  const { title, description, page, article } = entryOf(path);
  const url = urlOf(path);
  const graph: object[] = [];

  if (path === '/') graph.push(organization, { '@type': 'WebSite', '@id': `${LIVE_SITE}/#website`, name: 'Mansa', url: urlOf('/'), inLanguage: 'en', publisher: { '@id': ORG } });

  // Each page's place in the site, through the pages above it that exist.
  const parts = path.split('/').filter(Boolean);
  if (parts.length) {
    const trail = parts.map((_, i) => `/${parts.slice(0, i + 1).join('/')}`).filter((p) => BY_PATH.has(p));
    const crumbs = ['/', ...trail].map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p === '/' ? 'Mansa' : BY_PATH.get(p)!.name, item: urlOf(p) }));
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs });
  }

  if (/^\/products\/(?!plugins|mansa-nano)/.test(path)) {
    graph.push({ '@type': 'SoftwareApplication', name: entryOf(path).name, description, url, image: cardOf(path), applicationCategory: 'BusinessApplication', publisher: { '@id': ORG } });
  }

  if (article) {
    const type = { blog: 'BlogPosting', news: 'NewsArticle', guides: 'Article' }[article.shelf];
    graph.push({
      '@type': type, headline: article.title, description, url, mainEntityOfPage: url, image: cardOf(path), inLanguage: 'en',
      ...(article.date && { datePublished: article.date }), author: { '@id': ORG }, publisher: { '@id': ORG },
    });
  }

  const questions = page?.sections.flatMap((s) => (s.kind === 'faq' ? [...(s.items ?? []), ...(s.groups ?? []).flatMap((g) => g.items)] : [])) ?? [];
  if (questions.length) {
    graph.push({ '@type': 'FAQPage', name: title, mainEntity: questions.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  return graph;
}

/** The page's structured data, for search engines. Put it once on each page. */
export function Schema({ path }: { path: string }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graphOf(path) }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
