import type { IconName } from '@/components/ui';
import { LANGUAGE_COUNT, LINKS } from '../site';
import type { Action, Item, Page, Question } from '../types';

// The enterprise pages. Sections of kind "custom" are drawn by components/EnterpriseParts.tsx.
// The Figma has the FAQ questions but not the answers, and only the first tab of each set of tabs. The rest was written from facts elsewhere in the designs.
// CONFIRM every claim about privacy, admin controls, support and pricing before launch.

const ALL = `${LANGUAGE_COUNT} African languages and accents`;
const SALES: Action = { label: 'Contact sales', href: LINKS.sales };
const PLANS: Action = { label: 'See pricing', href: '/pricing' };
const DOCS: Action = { label: 'Read the docs', href: LINKS.docs };
const crumbs = (name: string) => [{ label: 'Enterprise', href: '/enterprise' }, { label: name, href: '' }];

const PRIVACY = 'Your organization’s data stays under your control. Talk to our team about where it is stored, how long it is kept and who can see it. The privacy policy has the full terms.';
const handled: Question = ['How is our data handled?', PRIVACY];

export const OVERVIEW: Page = {
  title: 'Mansa for organizations', description: `Understand, build and work in your language. Every Mansa product on one platform, in ${ALL}.`,
  crumbs: [{ label: 'Enterprise', href: '' }, { label: 'Overview', href: '' }],
  sections: [
    { kind: 'custom', name: 'hero' },
    {
      kind: 'features', label: 'What we do', title: 'AI that understands Africa', columns: 4,
      items: [
        { icon: 'chat', title: 'Accurate in African languages', text: `Built on research and data from ${ALL}, so answers read the way people speak.` },
        { icon: 'layers', title: 'Chat, agents and speech together', text: 'Talk, write, listen and act in one place, with the same language understanding everywhere.' },
        { icon: 'bot', title: 'Work that gets done', text: 'Mansa Agent researches, plans and acts across email, calendars and documents.' },
        { icon: 'code', title: 'Powerful APIs', text: 'Chat, Translate, Transcribe and TTS endpoints with usage-based pricing.' },
      ],
    },
    {
      kind: 'media', title: 'One place to understand, build and ship', columns: 4, boxed: true,
      items: [
        { title: 'Mansa Chat', text: 'Chat, write and solve problems in your language.', media: { screen: 'ai', photo: 'market' }, action: { label: 'Try Mansa Chat', href: LINKS.app } },
        { title: 'Mansa Agent', text: 'Hand off research, email and recurring work.', media: { screen: 'agent', photo: 'evening' }, action: { label: 'Meet Mansa Agent', href: '/products/mansa-agent' } },
        { title: 'Mansa Interpret', text: 'Talk face to face across languages, out loud.', media: { screen: 'interpret', photo: 'seeds' }, action: { label: 'See Mansa Interpret', href: '/products/interpret' } },
        { title: 'Mansa API', text: 'Build Mansa into your own products.', media: { screen: 'chat', photo: 'night' }, action: DOCS },
      ],
    },
    {
      kind: 'tabs', tone: 'cream', center: true, title: 'From first question to finished work',
      items: [
        { id: 'research', name: 'Research', title: 'Research', media: { screen: 'brief' } },
        { id: 'translate', name: 'Translate', title: 'Translate', media: { screen: 'translate' } },
        { id: 'build', name: 'Build', title: 'Build', media: { screen: 'chat' } },
        { id: 'automate', name: 'Automate', title: 'Automate', media: { screen: 'team-week' } },
      ],
    },
    {
      kind: 'features', tone: 'dark', center: true, look: 'card', title: 'Used daily by individuals, trusted by organizations',
      items: [
        { icon: 'user', title: 'For individuals', text: 'Ask, learn and get things done in your own language.', action: { label: 'Try Mansa', href: LINKS.app } },
        { icon: 'users', title: 'For teams', text: 'Streamline team work with Mansa Chat, Mansa Agent and Mansa Translate.', action: { label: 'Mansa for Teams', href: '/enterprise/teams' } },
        { icon: 'code', title: 'For developers', text: 'Build with Chat, Translate, Transcribe and TTS APIs.', action: DOCS },
      ],
    },
    { kind: 'custom', name: 'follow' },
    {
      kind: 'faq',
      items: [
        ['What is Mansa?', `Mansa is an AI platform built for Africa by African Languages Lab. It brings chat, agents, translation, transcription, interpreting and speech together in ${ALL}.`],
        ['How can my organization use Mansa?', 'Teams use it to answer customers, translate documents, transcribe calls and interviews, and hand routine work to Mansa Agent. Developers build it into their own products through the API.'],
        ['How is Mansa different from other AI assistants?', 'Mansa is trained on African languages directly, so it does not answer by translating through English. It follows messages that mix languages, and replies in the one you choose.'],
        ['How does Mansa protect our information?', PRIVACY],
        ['How much does Mansa cost?', 'Individual plans start free, with paid plans from $12 a month. Teams start from $35 per person, and Enterprise has custom pricing. API usage is billed separately.'],
        ['What do Teams and Enterprise plans add?', 'Teams gives each person the plan that suits their work, under one account. Enterprise adds onboarding support, custom rate limits, invoicing, dedicated language work and help with deployment.'],
        ['How do we get started?', 'Contact sales with your team size, the languages you need and what you want to do. Anyone can also start on the Free plan today.'],
      ],
    },
    { kind: 'cta', photo: 'dusk', title: 'Bring Mansa to your organization', actions: [SALES, PLANS] },
  ],
};

export const TEAMS: Page = {
  title: 'Mansa for Teams', description: `Give every team Mansa Chat, Mansa Agent, Mansa Translate, Mansa Transcribe and Mansa TTS in ${ALL}.`, crumbs: crumbs('Mansa for Teams'),
  sections: [
    { kind: 'hero', tone: 'cream', label: 'Mansa for Teams', title: 'Your whole team, working in every language', text: `Give every team Mansa Chat, Mansa Agent, Mansa Translate, Mansa Transcribe and Mansa TTS to streamline daily work in ${ALL}.`, actions: [{ label: 'See plans', href: '/pricing/enterprise' }, SALES], media: { screen: 'team-week' } },
    { kind: 'logos', text: 'Trusted by teams across Africa' },
    {
      kind: 'features', look: 'rule', label: 'How teams use Mansa', title: 'One set of tools for the whole team',
      items: [
        { icon: 'chat', title: 'Ask and write in any language', text: 'Use Mansa Chat to draft messages, explain documents and answer questions in the languages your team and customers use.' },
        { icon: 'bot', title: 'Hand off routine work', text: 'Mansa Agent researches, manages email and calendars, works with your documents and runs recurring automations.' },
        { icon: 'translate', title: 'Translate and transcribe at scale', text: 'Translate whole documents and batches, connect Phrase TMS, and turn recordings into text you can share.' },
      ],
    },
    {
      kind: 'split', tone: 'cream', label: 'Workflows', title: 'Streamline the work your teams already do', text: 'Each team uses the Mansa products it needs, from the same account.',
      items: [
        { title: 'Support', text: 'Reply to customers in Hausa, Yoruba, Pidgin or Swahili, and turn call recordings into notes.', tag: 'Mansa Chat · Mansa Transcribe' },
        { title: 'Marketing and communications', text: 'Adapt campaigns, scripts and captions with local tone, and turn copy into voice notes.', tag: 'Mansa Translate · Mansa TTS' },
        { title: 'Operations', text: 'Hand off email, scheduling and weekly reports, and run tasks on a schedule.', tag: 'Mansa Agent' },
        { title: 'Research and field teams', text: 'Transcribe interviews, translate sources and pull out what people said.', tag: 'Mansa Transcribe · Mansa Translate · Mansa Agent' },
      ],
    },
    { kind: 'custom', name: 'plans' },
    {
      kind: 'faq',
      items: [
        ['Which Mansa products can my team use?', 'All of them: Mansa Chat, Mansa Agent, Mansa Interpret, Mansa Translate, Mansa Transcribe and Mansa TTS. What each person can use depends on their plan.'],
        ['Which plan is right for each person?', 'Plus suits everyday chat and quick agent tasks. Pro adds deep research, delegation and up to 15 active automations. Max is for people who use Mansa heavily every day.'],
        ['Can Mansa Agent work with our email and calendar?', 'Yes. Connect an email account and calendar, and Mansa Agent can read, summarize and draft. It asks for approval before anything is sent.'],
        ['Can we translate whole documents and batches?', 'Yes. Send whole files or many at once, and track each one. You can also connect Mansa to Phrase TMS.'],
        ['Do you offer custom pricing for large teams?', 'Yes. Contact sales with your team size and the languages you need.'],
        handled,
      ],
    },
    { kind: 'cta', photo: 'seeds', title: 'Get your team started with Mansa', actions: [{ label: 'See plans', href: '/pricing/enterprise' }, SALES] },
  ],
};

export const ENTERPRISE: Page = {
  title: 'Mansa for Enterprise', description: 'Give every team Mansa Chat, Mansa Agent, Mansa Interpret and Mansa Voice Agents, with the controls, privacy and support an enterprise needs.', crumbs: crumbs('Mansa for Enterprise'),
  sections: [
    { kind: 'custom', name: 'hero' },
    { kind: 'custom', name: 'proof' },
    { kind: 'custom', name: 'difference' },
    {
      kind: 'features', tone: 'cream', icon: 'grid', center: true, title: 'Built for enterprise teams', text: 'Roll out and manage Mansa across your whole organization.',
      items: [
        { icon: 'sliders', title: 'Admin settings', text: 'Set which products, languages and connectors each team can use, from one admin panel.' },
        { icon: 'clock', title: 'Usage and audit logs', text: 'Export activity logs for compliance reviews and security teams.' },
        { icon: 'chart', title: 'Usage dashboard', text: 'See which teams use Mansa, in which languages, and for what.' },
        { icon: 'lock', title: 'Access and sign-in', text: 'Single sign-on, user provisioning and role-based permissions.' },
        { icon: 'bank', title: 'Spend controls', text: 'Set limits for the organization, for groups or for individuals.' },
        { icon: 'globe', title: 'Language settings', text: 'Choose default and allowed languages for every team.' },
      ],
    },
    {
      // The design links to nine documents that don't exist yet. These go to pages that do.
      kind: 'features', icon: 'shield', center: true, title: 'Protection at every layer, from model to platform', id: 'privacy',
      items: [
        { title: 'Controls you set', text: 'Admin rules for products, languages, connectors and data apply to everyone in your organization.', links: [{ label: 'Team rollout guide', href: '/resources/guides/team-rollout' }, { label: 'Privacy policy', href: LINKS.privacy }] },
        { title: 'Models built with care', text: 'Mansa models are tested on African languages before every release.', links: [{ label: 'Leaderboard', href: '/resources/leaderboard' }, { label: 'How we measure accuracy', href: '/resources/blog/measuring-accuracy' }, { label: 'Research', href: LINKS.research }] },
        { title: 'Open communication', text: 'We share service status and how our safeguards work.', links: [{ label: 'Developer docs', href: LINKS.docs }, { label: 'Terms', href: LINKS.terms }, { label: 'Ask our team', href: LINKS.sales }] },
      ],
    },
    {
      kind: 'tabs', tone: 'cream', icon: 'bot', center: true, title: 'Hand off tasks, not oversight', actions: [{ label: 'Get Enterprise plan', href: LINKS.sales }],
      items: [
        { id: 'tools', name: 'Connected tools', title: 'Work across the tools you already use', text: 'Connect Mansa Agent to your email, calendar and documents. Ask in your language and it gathers what it needs, then reports back with a summary and next steps.', media: { screen: 'delivery' } },
        { id: 'scheduled', name: 'Scheduled tasks', title: 'Keep recurring work on time', text: 'Set a weekly report or a daily summary once. Mansa Agent runs it on schedule and leaves the result for someone to check.', media: { screen: 'agent' } },
        { id: 'email', name: 'Email', title: 'Nothing is sent without a yes', text: 'Mansa Agent drafts replies in the sender’s language and waits for approval. Your team stays in charge of what goes out.', media: { screen: 'team-week' } },
      ],
    },
    { kind: 'custom', name: 'pair' },
    { kind: 'logos', text: 'Trusted by teams at organizations across Africa', count: 12 },
    { kind: 'custom', name: 'api' },
    {
      kind: 'faq',
      items: [
        ['Is Mansa for Enterprise right for my organization?', 'It suits organizations that serve people in several languages and need central control over who uses what. Smaller teams can start with Mansa for Teams.'],
        ['How does Mansa work with our existing tools?', 'Mansa Agent connects to email, calendars, documents and GitHub. Developers can bring Mansa into your own systems through the API.'],
        ['Can we control which languages and products teams use?', 'Yes. Admins choose the products, languages and connectors each team can use.'],
        ['What is included in the Enterprise plan?', 'Everything in Team, plus Mansa Interpret, Mansa Voice Agents and API access, single sign-on, audit logs, custom language settings and dedicated support.'],
        ['How do you protect our data?', PRIVACY],
        ['Do you offer onboarding and training?', 'Yes. We help you plan the rollout, set up the first teams and train the people who will support everyone else.'],
      ],
    },
    {
      kind: 'features', tone: 'cream', icon: 'book', center: true, look: 'card', title: 'Get the technical rundown',
      items: [
        { title: 'Admin setup', text: 'Invite people, choose plans and set the first rules.', action: { label: 'Read the guide', href: '/resources/guides/team-rollout' } },
        { title: 'Language coverage', text: 'See what each product supports, language by language.', action: { label: 'See the list', href: '/resources/supported-languages' } },
        { title: 'Connecting your tools', text: 'Link email and calendars to Mansa Agent.', action: { label: 'See the tutorial', href: '/resources/tutorials/connecting-email-and-calendar' } },
        { title: 'Rolling out Mansa Interpret', text: 'Set up face-to-face interpreting at counters and clinics.', action: { label: 'See Mansa Interpret', href: '/products/interpret' } },
        { title: 'API for enterprise', text: 'Endpoints, limits and billing for business use.', action: { label: 'See the API', href: '/enterprise/api' } },
        { title: 'Security and privacy', text: 'How information is collected, used and stored.', action: { label: 'Read the policy', href: LINKS.privacy } },
      ],
    },
    { kind: 'cta', look: 'glow', title: 'Start your Mansa rollout', actions: [{ label: 'Get Enterprise plan', href: LINKS.sales }, { label: 'Compare plans', href: '/pricing/enterprise' }] },
  ],
};

export const API: Page = {
  title: 'Mansa API for business', description: 'Chat, Translate, Transcribe and TTS through one API, billed by usage in Mansa Credits.', crumbs: crumbs('Mansa API for business'),
  sections: [
    { kind: 'hero', photo: 'night', label: 'Mansa API', title: 'Build African languages into your product', text: 'Chat, Translate, Transcribe and TTS through one API, billed by usage in Mansa Credits.', actions: [{ label: 'Get an API key', href: LINKS.console }, { label: 'Talk to sales', href: LINKS.sales }], media: { screen: 'chat' } },
    {
      kind: 'features', look: 'card', label: 'Endpoints', title: 'Everything you need in one API',
      items: [
        { icon: 'chat', title: 'Chat', text: 'Conversations, writing and reasoning in African languages.' },
        { icon: 'translate', title: 'Translate', text: 'Context-aware translation for text, documents and batches.' },
        { icon: 'mic', title: 'Transcribe', text: 'Speech to text for African accents and dialects.' },
        { icon: 'speaker', title: 'TTS', text: 'Natural speech in African languages and accents.' },
        { icon: 'search', title: 'Web search', text: 'Search the web from inside your app.' },
        { icon: 'globe', title: 'Web fetch', text: 'Read and use content from web pages.' },
      ],
    },
    {
      kind: 'features', tone: 'cream', look: 'numbered', columns: 4, title: 'Built for business',
      items: [
        { title: 'Usage-based pricing', text: 'Pay for what you use with Mansa Credits. No minimums to start.' },
        { title: 'Custom rate limits and invoicing', text: 'Higher limits and monthly invoicing for larger teams.' },
        { title: 'Dedicated language work', text: 'Work with our research team on the languages and domains you need.' },
        { title: 'Help with deployment', text: 'Onboarding support from first call to launch.' },
      ],
    },
    {
      kind: 'features', look: 'card', title: 'Live in three steps',
      items: [
        { label: 'Step 01', title: 'Get a key', text: 'Create an account and generate an API key in the console.' },
        { label: 'Step 02', title: 'Make your first call', text: 'Send a request to the Chat endpoint with the model mansa-ai.' },
        { label: 'Step 03', title: 'Scale with support', text: 'Talk to us about limits, invoicing and language work.' },
      ],
    },
    {
      kind: 'faq',
      items: [
        ['How is API usage billed?', 'By what you use, from your Mansa Credits balance. Chat is billed by token, Translate and TTS by character, and Transcribe by audio minute. The API pricing page has every rate.'],
        ['What are Mansa Credits?', 'One balance that pays for usage across Mansa. You can spend it in the app or through the API.'],
        ['Which languages does the API support?', `${ALL}. Coverage differs between endpoints, and the supported languages page shows each one.`],
        ['Can we get higher rate limits?', 'Yes. Tell us the volume you expect and we will agree limits that fit.'],
        ['Do you offer invoicing?', 'Yes, monthly invoicing is available for larger teams. Contact sales to set it up.'],
        ['Where is the API documentation?', 'On the Mansa platform site, with examples for every endpoint.'],
      ],
    },
    { kind: 'cta', photo: 'dusk', title: 'Start building with the Mansa API', actions: [DOCS, { label: 'Talk to sales', href: LINKS.sales }] },
  ],
};

export const CUSTOMER_STORIES: Page = {
  title: 'Customer stories', description: 'How teams across Africa use Mansa to serve people in the languages they speak.', crumbs: crumbs('Customers'),
  sections: [
    { kind: 'hero', label: 'Customer stories', title: 'Built with Mansa', text: 'How teams across Africa use Mansa to serve people in the languages they speak.', actions: [{ label: 'Get started', href: LINKS.app }, SALES] },
    { kind: 'logos', count: 8 },
    { kind: 'custom', name: 'results' },
    { kind: 'custom', name: 'all' },
    { kind: 'cta', photo: 'hills', title: 'Tell us what you want to build', actions: [SALES, { label: 'Try Mansa', href: LINKS.app }] },
  ],
};

export const CONTACT_SALES: Page = {
  title: 'Contact sales', description: 'Tell us how you want to use Mansa and we will help you choose the right setup.', crumbs: crumbs('Contact sales'),
  sections: [
    { kind: 'custom', name: 'top' },
    {
      kind: 'features', columns: 2, look: 'card', title: 'For quick results',
      items: [
        { icon: 'users', title: 'Get Mansa for Teams', text: `See how your team can use Mansa Chat, Mansa Agent, Mansa Translate and Mansa Transcribe to work faster in ${ALL}.`, action: { label: 'See Mansa for Teams', href: '/enterprise/teams' } },
        { icon: 'chat', title: 'Chat with Mansa', text: 'Ask Mansa about plans, languages and features and get answers in your language.', action: { label: 'Start a chat', href: LINKS.app } },
      ],
    },
    { kind: 'custom', name: 'form' },
    { kind: 'cta', photo: 'dusk', title: 'Transform how your organization works with Mansa', actions: [{ label: 'Try Mansa', href: LINKS.app }, PLANS] },
  ],
};

/* ---------- Words for the custom parts ---------- */
export const CHIPS: [icon: IconName, name: string, href: string][] = [
  ['chat', 'Mansa Chat', '/products/mansa-ai'], ['bot', 'Mansa Agent', '/products/mansa-agent'], ['translate', 'Mansa Translate', '/products/translate'],
  ['wave', 'Mansa Transcribe', '/products/transcribe'], ['speaker', 'Mansa TTS', '/products/text-to-speech'], ['mic', 'Mansa Interpret', '/products/interpret'],
];
export const ASK = 'Summarize this week’s customer messages in Hausa and English';

export const DIFFERENCE: Item[] = [
  { title: 'Built for African languages', text: `Trained on 100B+ African language tokens, so Mansa understands Yoruba, Hausa, Swahili and more across ${ALL}, including mixed speech.` },
  { title: 'One platform, every product', text: 'Mansa Chat, Mansa Agent, Mansa Interpret, Mansa Translate, Mansa Transcribe, Mansa TTS and Mansa Voice Agents under one plan and one admin.' },
  { title: 'Private by design', text: 'Your organization’s data stays under your control, with admin rules that apply to everyone.' },
  { title: 'Grounded in research', text: 'Every model is backed by research from African Languages Lab.' },
];

export type Plan = { name: string; about: string; price: string; action: Action; points: string[]; dark?: boolean };
export const TEAM_PLANS: Plan[] = [
  { name: 'Team', about: 'For growing teams', price: 'From $35 per person / month', action: { label: 'Get Team plan', href: LINKS.sales }, points: ['Mansa Chat and Mansa Agent for everyone', 'Mansa Translate, Mansa Transcribe and Mansa TTS for every team', 'Deep research, delegation and automations with Mansa Agent', 'Standard support'] },
  { name: 'Enterprise', about: 'For organizations at scale', price: 'Custom pricing', action: SALES, points: ['Everything in Team', 'Mansa Interpret, Mansa Voice Agents and API access', 'Single sign-on and audit logs', 'Custom language settings', 'Dedicated support'], dark: true },
];

export const HELP = ['Custom rate limits and invoicing', 'Dedicated language and domain work', 'Onboarding and deployment support'];
