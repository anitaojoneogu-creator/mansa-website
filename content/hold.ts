import { ARTICLES } from './articles';
import { STORY_PAGES } from './stories';
import { VIDEOS, WORKSHOPS } from './videos';

/**
 * False for a link to a page that is on hold until it is confirmed (see LAUNCH-HOLD.md), so lists of links can leave it out.
 * Links to anything else, including other sites, always pass.
 */
export function onSite(href: string) {
  if (/^\/(resources\/(events|leaderboard)|enterprise\/customers)\/?$/.test(href)) return false;
  const story = href.match(/^\/enterprise\/customers\/([^/?#]+)/);
  if (story) return STORY_PAGES.some((p) => p.slug === story[1]);
  const page = href.match(/^\/resources\/(blog|news|guides|events|tutorials)\/([^/?#]+)/);
  if (!page) return true;
  const [, shelf, slug] = page;
  if (shelf === 'events') return WORKSHOPS.some((w) => w.slug === slug) || VIDEOS.some((v) => v.shelf === 'events' && v.slug === slug);
  if (shelf === 'tutorials') return VIDEOS.some((v) => v.shelf === 'tutorials' && v.slug === slug);
  return ARTICLES.some((a) => a.shelf === shelf && a.slug === slug);
}
