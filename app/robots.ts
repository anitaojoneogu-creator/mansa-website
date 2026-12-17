import type { MetadataRoute } from 'next';
import { urlOf } from '@/components/seo';
import { BASE } from '@/content/site';

// The preview on GitHub Pages stays out of search engines. The live site is open to all of them.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (BASE) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: urlOf('/sitemap.xml') };
}
