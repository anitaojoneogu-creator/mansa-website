import { LANGUAGE_COUNT, LINKS } from '../site';
import type { Page } from '../types';

// The index pages under Resources. Sections of kind "custom" are drawn by components/Resources.tsx.
// Posts, guides and news are in content/articles.ts, and videos and workshops in content/videos.ts.
// The Figma has the FAQ questions but not the answers. CONFIRM the answers before launch.

const ALL = `${LANGUAGE_COUNT} African languages and accents`;
const crumbs = (name: string) => [{ label: 'Resources', href: '' }, { label: name, href: '' }];
const TRY = { label: 'Try Mansa', href: LINKS.app };
const SALES = { label: 'Talk to sales', href: LINKS.sales };

export const BLOG: Page = { title: 'Blog', description: 'Research, products and ideas from African Languages Lab.', sections: [{ kind: 'custom', name: 'blog' }] };
// Slugs from content/articles.ts, in the order they appear.
// While the research posts are on hold (LAUNCH-HOLD.md), the research list hides. Before the hold: lead 'following-code-switching', featured ending 'hausa-phone-agent', research ['measuring-accuracy', 'community-radio-dataset', 'tone-matters'].
export const BLOG_HOME = { lead: 'introducing-interpret', beside: 'mansa-agent-connectors', featured: ['why-african-languages', 'reply-language', 'translating-whole-documents'], research: [] as string[] };

export const COMMUNITY: Page = {
  title: 'Community', description: 'Join the people using, testing and shaping Mansa across the continent and beyond.', crumbs: crumbs('Community'),
  sections: [
    { kind: 'hero', photo: 'market', label: 'Community', title: 'Building AI for Africa, together', text: 'Join the people using, testing and shaping Mansa across the continent and beyond.', actions: [{ label: 'Follow Mansa', href: '#follow' }, { label: 'Join the newsletter', href: '#newsletter' }] },
    { kind: 'custom', name: 'follow' },
    { kind: 'split', tone: 'cream', label: 'Contribute', title: 'Help more languages reach AI', text: 'African Languages Lab works with speakers, linguists and researchers to grow the data behind Mansa.', actions: [{ label: 'See research', href: LINKS.research }, { label: 'See opportunities', href: LINKS.careers }], media: { screen: 'ai', photo: 'market' } },
    { kind: 'custom', name: 'newsletter' },
  ],
};

export const EVENTS: Page = {
  title: 'Events and workshops', description: 'Live sessions, recordings and short videos to help you get more from Mansa.', crumbs: crumbs('Events'),
  sections: [
    { kind: 'custom', name: 'top' }, { kind: 'custom', name: 'upcoming' }, { kind: 'custom', name: 'recordings' }, { kind: 'custom', name: 'short' }, { kind: 'custom', name: 'academy' },
    { kind: 'cta', photo: 'hills', title: 'Ready to take the next step?', text: 'Discover how Mansa can change the way you work.', actions: [TRY, SALES] },
  ],
};
export const ACADEMY = ['your-first-chat', 'translating-a-document', 'setting-up-an-automation'];

export const GUIDES: Page = {
  title: 'Guides and research', description: 'Practical guides for getting more from Mansa, plus research from African Languages Lab.', crumbs: crumbs('Guides'),
  sections: [
    { kind: 'custom', name: 'top' }, { kind: 'custom', name: 'featured' }, { kind: 'custom', name: 'all' },
    { kind: 'cta', photo: 'dusk', title: 'Ready to take the next step?', text: 'See how Mansa can change the way you work in your language.', actions: [TRY, SALES] },
  ],
};

export const LEADERBOARD: Page = {
  title: 'Leaderboard', description: 'How Mansa compares on African languages, on public benchmarks for translation, speech recognition and text to speech.', crumbs: crumbs('Leaderboard'),
  sections: [
    { kind: 'hero', photo: 'meadow', label: 'Leaderboard', title: 'How Mansa compares on African languages', text: 'Results on public benchmarks for translation, speech recognition and text to speech, tested the same way for every model.', actions: [{ label: 'See the results', href: '#results' }, { label: 'How we test', href: '#method' }], note: 'Last updated · December 2026' },
    { kind: 'custom', name: 'ranking' },
    { kind: 'custom', name: 'benchmarks' },
    {
      kind: 'features', tone: 'cream', look: 'card', columns: 4, label: 'Benchmarks', title: 'Public test sets, so anyone can check',
      items: [
        { icon: 'translate', title: 'FLORES-200', text: 'Translation between English and African languages, scored with chrF++ and COMET.' },
        { icon: 'mic', title: 'FLEURS', text: 'Speech recognition across African languages, scored by word error rate.' },
        { icon: 'speaker', title: 'Listener ratings', text: 'Text to speech judged by native speakers on naturalness, as a mean opinion score.' },
        { icon: 'chat', title: 'AfroBench', text: 'Understanding and reasoning tasks across many African languages.' },
      ],
    },
    { kind: 'custom', name: 'method' },
    { kind: 'custom', name: 'proof' },
    { kind: 'cta', photo: 'evening', title: 'See the difference in your language', actions: [TRY, SALES] },
  ],
};
export const METHOD = {
  title: 'How we test', text: 'Every model gets the same test sets, prompts and scoring. Native speakers review samples before results go live, and every table shows when it was last run.',
  steps: [
    ['Same test sets', 'Every model runs on the same public benchmarks and language pairs.'],
    ['Same prompts', 'Prompts and settings are fixed and published with the results.'],
    ['Native-speaker review', 'Speakers check samples so scores match what people hear and read.'],
    ['Dated results', 'Each table shows when it was run, so you know how fresh it is.'],
  ],
};

export const NEWS: Page = {
  title: 'News and announcements', description: 'The latest from Mansa and African Languages Lab.', crumbs: crumbs('News'),
  sections: [{ kind: 'custom', name: 'top' }, { kind: 'custom', name: 'all' }, { kind: 'custom', name: 'press' }],
};
export const NEWS_TOPICS = ['Announcements', 'Press'];

export const SUPPORTED: Page = {
  title: 'Supported languages', description: `Mansa works across ${ALL}, built on research and data from across the continent.`, crumbs: crumbs('Supported languages'),
  sections: [
    { kind: 'custom', name: 'top' }, { kind: 'custom', name: 'languages' },
    {
      kind: 'faq',
      items: [
        ['Which languages does Mansa support?', `${ALL}, from Amharic and Hausa to Wolof, Yoruba and Zulu. Search the list above to find yours.`],
        ['Do all products support the same languages?', 'No. Most languages work in Mansa Translate, Mansa Transcribe and Mansa TTS, and some work in one or two of them. The icons beside each language show which.'],
        ['Can I mix two languages in one message?', 'Yes. Mansa follows messages that move between languages, like Pidgin and English or Swahili and Sheng, without you choosing one first.'],
        ['Which accents does Mansa understand?', 'Mansa is built on recordings of people speaking in everyday places across the continent, including English spoken with African accents. If it struggles with yours, please tell us.'],
        ['How do I request a new language?', 'Write to us through the contact page with the language and where it is spoken. New languages are added as research and data grow.'],
      ],
    },
    { kind: 'cta', photo: 'evening', title: 'Try Mansa in your language', actions: [TRY] },
  ],
};

export const TUTORIALS: Page = {
  title: 'Tutorials', description: 'Quick tutorials for every product, from your first chat to automations with Mansa Agent.', crumbs: crumbs('Tutorials'),
  sections: [
    { kind: 'custom', name: 'top' }, { kind: 'custom', name: 'videos' },
    {
      kind: 'faq',
      items: [
        ['Who are these tutorials for?', 'Anyone who uses Mansa. “Getting started” assumes no experience, “Advanced workflows” is for people who use Mansa Agent or the API, and “Admin and teams” is for people who set Mansa up for others.'],
        ['Are the tutorials free?', 'Yes. You don’t need a paid plan to watch them.'],
        ['Can I watch them in other languages?', 'They are in English for now. Tell us which language you would like to see next.'],
        ['How often are new videos added?', 'We add them as Mansa changes. New videos go up on the Mansa YouTube channel first.'],
      ],
    },
    { kind: 'cta', photo: 'hills', title: 'Ready to take the next step?', actions: [TRY] },
  ],
};

export const USES: Page = {
  title: 'Use cases', description: 'Here’s how everyone is solving real African-language problems with Mansa.', crumbs: crumbs('Use cases'),
  sections: [{ kind: 'custom', name: 'gallery' }, { kind: 'cta', photo: 'dusk', title: 'Find the right Mansa for your work', actions: [TRY, { label: 'Contact sales', href: LINKS.sales }] }],
};
