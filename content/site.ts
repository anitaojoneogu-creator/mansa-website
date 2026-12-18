// The one place the headline language count is set.
export const LANGUAGE_COUNT = '74+';

export const LIVE_SITE = 'https://www.mymansa.ai';
/** Set for the public preview on GitHub Pages, which is served from a folder. Empty everywhere else. */
export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
/** The address of a file in `public`. Links between pages don't need it. */
export const file = (path: string) => BASE + path;

export const LINKS = {
  app: 'https://chat.mymansa.ai/welcome',
  docs: 'https://platform.mymansa.ai/docs',
  console: 'https://platform.mymansa.ai',
  lab: 'https://www.africanlanguageslab.com',
  research: 'https://www.africanlanguageslab.com/research',
  careers: 'https://www.swarmintelligencehub.ai/opportunities',
  privacy: '/privacy',
  terms: '/terms',
  sales: '/enterprise/contact-sales',
};
export const CONTACT_EMAIL = 'info@africanlanguageslab.com';

/**
 * Where the forms send, on Formspree (formspree.io), so nobody's email app opens.
 * `enquiry`: contact and sales forms. Formspree emails each one to info@africanlanguageslab.com.
 * `list`: the newsletter, waiting lists and event seats. Formspree emails each one to info@ too, which is the lasting record (the free plan keeps them 30 days).
 * Paste each form's address, like 'https://formspree.io/f/abcdwxyz'. While one is empty, its forms open the visitor's
 * email app instead, as they did before. Set-up steps: "Forms" in LAUNCH-HOLD.md.
 */
export const FORMS = { enquiry: '', list: '' };

export type NavLink = { label: string; href: string };
export type Menu = { label: string; columns: { title: string; links: NavLink[] }[]; note: string; actions: NavLink[] };
const link = (label: string, href: string): NavLink => ({ label, href });
/** A page of the API docs. The Developers menu links there, not to pages of this site. */
const doc = (page: string) => `${LINKS.docs}/${page}`;

// Paths that start with "/" are pages of this site. Until a page is built, app/[...slug] shows a holding page for it.
export const MENUS: Menu[] = [
  {
    label: 'Products',
    columns: [
      { title: 'Products', links: [link('Overview', '/products'), link('Mansa Chat', '/products/mansa-ai'), link('Mansa Agent', '/products/mansa-agent'), link('Mansa Interpret', '/products/interpret'), link('Mansa Translate', '/products/translate'), link('Mansa Transcribe', '/products/transcribe'), link('Mansa TTS', '/products/text-to-speech'), link('Mansa Voice Agents', '/products/voice-agents')] },
      { title: 'Capabilities', links: [link('Language mixing', '/capabilities/language-mixing'), link('Reply language', '/capabilities/reply-language'), link('Answer modes', '/capabilities/answer-modes'), link('File and image upload', '/capabilities/file-and-image-upload'), link('Plugins', '/products/plugins')] },
      // The "Apps" column (desktop, iPhone and Android) is on hold: see LAUNCH-HOLD.md.
      { title: 'Models', links: [link('Mansa Nano', '/products/mansa-nano')] },
    ],
    note: 'What’s new in Mansa',
    actions: [link('See pricing', '/pricing'), link('Log in', LINKS.app)],
  },
  {
    label: 'Developers',
    columns: [
      { title: 'Build with', links: [link('Mansa API', doc('overview')), link('Translation API', doc('translate')), link('Speech recognition API', doc('transcribe')), link('Mansa TTS API', doc('speech')), link('Mansa Voice Agents platform', doc('voice-agents'))] },
      { title: 'For developers', links: [link('API docs', LINKS.docs), link('Quickstart', doc('quickstart')), link('Authentication', doc('authentication')), link('Rate limits', doc('rate-limits')), link('Community', '/resources/community')] }, // Developer blog is on hold: its only post is
      { title: 'Console', links: [link('Console and API keys', LINKS.console), link('Mansa Credits', doc('pricing'))] },
    ],
    note: 'Start building with the Mansa API',
    actions: [link('API docs', LINKS.docs), link('Get API key', LINKS.console)],
  },
  {
    label: 'Enterprise',
    columns: [
      { title: 'Enterprise', links: [link('Overview', '/enterprise'), link('Mansa for Teams', '/enterprise/teams'), link('Mansa for Enterprise', '/enterprise/mansa-for-enterprise'), link('Mansa API for business', '/enterprise/api')] },
      { title: 'Use cases', links: [link('Support', '/use-cases/support'), link('Localization', '/use-cases/localization'), link('Research', '/use-cases/research'), link('Development', '/use-cases/development'), link('Education', '/use-cases/education'), link('Operations', '/use-cases/operations')] },
      { title: 'Industries', links: [link('Fintech and banking', '/industries/fintech-and-banking'), link('Healthcare', '/industries/healthcare'), link('Government and legal', '/industries/government-and-legal'), link('Education', '/industries/education'), link('Agriculture', '/industries/agriculture'), link('Telecoms', '/industries/telecoms'), link('Nonprofits', '/industries/nonprofits')] },
      { title: 'Get started', links: [link('Contact sales', LINKS.sales)] } // Customers is on hold,
    ],
    note: 'Bring Mansa to your organization',
    actions: [link('Mansa for Teams', '/enterprise/teams'), link('Contact sales', LINKS.sales)],
  },
  {
    label: 'Resources',
    columns: [
      { title: 'Insights', links: [link('Blog', '/resources/blog'), link('African Languages Lab research', LINKS.research), link('News', '/resources/news')] }, // Leaderboard is on hold
      { title: 'Learn', links: [link('Guides', '/resources/guides'), link('Tutorials', '/resources/tutorials'), link('Use cases', '/resources/use-cases'), link('Supported languages', '/resources/supported-languages')] },
      { title: 'Connect', links: [link('Community', '/resources/community')] }, // Events is on hold
    ],
    note: 'Read the latest from African Languages Lab',
    actions: [link('Blog', '/resources/blog'), link('Research', LINKS.research)],
  },
  {
    label: 'Pricing',
    columns: [
      { title: 'Plans', links: [link('Individual plans', '/pricing'), link('Teams and enterprise', '/pricing/enterprise'), link('API pricing', '/pricing/api')] },
      { title: 'Billing', links: [link('Mansa Credits', '/pricing#credits'), link('Compare plans', '/pricing#compare')] },
    ],
    note: 'Find the right plan',
    actions: [link('Compare plans', '/pricing#compare'), link('Contact sales', LINKS.sales)],
  },
];

// Plain links in the top bar, each after the menu it names.
// The Leaderboard link is on hold with its page: see LAUNCH-HOLD.md.
export const NAV_LINKS: (NavLink & { after: string })[] = [];

const [products, , enterprise] = MENUS;
export const FOOTER: { title: string; groups: { title?: string; links: NavLink[] }[] }[] = [
  { title: 'Products', groups: [{ links: [...products.columns[0].links, ...products.columns.find((c) => c.title === 'Models')!.links] }] },
  {
    title: 'Solutions',
    groups: [
      { title: 'By size', links: [link('Enterprise', '/enterprise'), link('Mansa for Teams', '/enterprise/teams')] },
      { title: 'By industry', links: enterprise.columns[2].links },
      { title: 'By use case', links: enterprise.columns[1].links.filter((l) => l.label !== 'Education') },
    ],
  },
  { title: 'Developers', groups: [{ links: [link('Mansa API', '/enterprise/api'), link('API docs', LINKS.docs), link('Quickstart', doc('quickstart')), link('Console', LINKS.console)] }] },
  { title: 'Resources', groups: [{ links: [link('Blog', '/resources/blog'), link('Research', LINKS.research), link('News', '/resources/news'), link('Guides', '/resources/guides'), link('Supported languages', '/resources/supported-languages')] }] },
  { title: 'Company', groups: [{ links: [link('African Languages Lab', LINKS.lab), link('Careers', LINKS.careers), link('Contact us', '/#contact'), link('Pricing', '/pricing'), link('Privacy', LINKS.privacy), link('Terms', LINKS.terms)] }] },
];

// Mansa's own accounts, as linked from mymansa.ai (17 Dec 2026). Mansa posts on LinkedIn from the African Languages Lab page.
export const SOCIAL = [
  { name: 'X', icon: 'x', href: 'https://x.com/mymansaai' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/mymansaai/' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/company/african-languages-lab' },
  { name: 'TikTok', icon: 'tiktok', href: 'https://www.tiktok.com/@mymansaai' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@MansaAI' },
] as const;

// The large closing line in the footer, and whether the footer is dark. The first path that matches wins.
export const FOOTER_WORDS: [path: string, words: string, dark?: boolean][] = [
  ['/products/mansa-ai', 'Speak your language'],
  ['/products/mansa-agent', 'Get it done'],
  ['/products/interpret', 'The AI built for Africa', true],
  ['/products/mansa-nano', 'Small, fast, coming soon', true],
  ['/products/text-to-speech', 'Every word, out loud'],
  ['/products/transcribe', 'The AI built for Africa', true],
  ['/products/translate', 'The AI built for Africa', true],
  ['/products/voice-agents', 'The AI built for Africa', true],
  ['/products/plugins', 'Bring your tools'],
  ['/products', 'Africa’s AI platform'],
  ['/capabilities/answer-modes', 'Ask it your way'],
  ['/capabilities/file-and-image-upload', 'Every file, understood'],
  ['/capabilities/language-mixing', 'Speak how you talk'],
  ['/capabilities/reply-language', 'Your language back'],
  ['/enterprise/contact-sales', 'Let’s talk'],
  ['/enterprise/customers', 'Built with Mansa'],
  ['/enterprise/api', 'Build in every language'],
  ['/enterprise/teams', 'Work together'],
  ['/enterprise/mansa-for-enterprise', 'The AI built for Africa', true],
  ['/enterprise', 'Every language you work in', true],
  ['/industries/healthcare', 'Care in every language'],
  ['/industries/education', 'Learning in every language'],
  ['/industries/agriculture', 'Advice in every language'],
  ['/industries/fintech-and-banking', 'Banking in every language'],
  ['/industries/government-and-legal', 'Services in every language'],
  ['/industries/nonprofits', 'Every community, heard'],
  ['/industries/telecoms', 'Care in every language'],
  ['/use-cases', 'The AI built for Africa', true],
  ['/pricing/api', 'Pay as you build'],
  ['/pricing/enterprise', 'Built to scale'],
  ['/pricing', 'Simple pricing'],
  ['/resources/blog/mansa-agent-connectors', 'Mansa Agent'],
  ['/resources/blog/five-ways-clinics-use-mansa', 'Care in every language'],
  ['/resources/blog/following-code-switching', 'Language mixing'],
  ['/resources/blog/community-radio-dataset', 'Community data'],
  ['/resources/blog/hausa-phone-agent', 'Mansa Voice Agents'],
  ['/resources/blog/introducing-interpret', 'Talk across languages'],
  ['/resources/blog/measuring-accuracy', 'How we test'],
  ['/resources/blog/reply-language', 'Reply language'],
  ['/resources/blog/tone-matters', 'Tone matters'],
  ['/resources/blog/translating-whole-documents', 'Mansa Translate'],
  ['/resources/blog/why-african-languages', 'Built for Africa'],
  ['/resources/blog', 'Research, products and ideas'],
  ['/resources/community', 'Built together'],
  ['/resources/events', 'Learn together'],
  ['/resources/guides/getting-started', 'Start here'],
  ['/resources/guides/mansa-api', 'Build with Mansa'],
  ['/resources/guides/mansa-agent', 'Hand it off'],
  ['/resources/guides/team-rollout', 'Work together'],
  ['/resources/guides/transcribing-recordings', 'Every word, on record'],
  ['/resources/guides/translating-documents', 'Translate with context'],
  ['/resources/guides/writing-prompts', 'Ask clearly'],
  ['/resources/guides', 'Learn with Mansa'],
  ['/resources/leaderboard', 'Measured in our languages'],
  ['/resources/news/launch-video', 'Launch day'],
  ['/resources/news/mansa-launches', 'Mansa is here'],
  ['/resources/news/techcabal', 'In the news'],
  ['/resources/news', 'News from Mansa'],
  ['/resources/supported-languages', 'Every language counts'],
  ['/resources/tutorials', 'Keep learning'],
  ['/resources/use-cases', 'Real problems, real languages'],
];

// Pages that open on a dark photo, where the header is dark too.
export const DARK_HEADER = ['/', '/products/mansa-ai', '/products/transcribe', '/products/voice-agents', '/products/mansa-nano', '/enterprise', '/enterprise/api'];

// Pages the menus link to that have no design yet. Each shows a "Coming soon" page.
// Every menu link has a real page now, and a static export can't build a route with no pages, so the route is parked in
// app/(site)/_unused/[...slug]. If this list gets an entry again, move that folder back to app/(site)/[...slug].
export const PAGES = new Map<string, string>(
  [...MENUS.flatMap((m) => [...m.columns.flatMap((c) => c.links), ...m.actions]), ...FOOTER.flatMap((c) => c.groups.flatMap((g) => g.links))]
    .filter((l) => /^\/(developers|download)/.test(l.href))
    .map((l) => [l.href, l.label]),
);
