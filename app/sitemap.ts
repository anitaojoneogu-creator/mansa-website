import type { MetadataRoute } from 'next';
import { ENTRIES, urlOf } from '@/components/seo';

// Every page search engines should find. Pages that aren't built yet are left out.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ENTRIES.map(({ path, article }) => ({ url: urlOf(path), ...(article?.date && { lastModified: article.date }) }));
}
