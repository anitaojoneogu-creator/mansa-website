import type { IconName } from '@/components/ui';
import { LANGUAGE_COUNT, LINKS } from './site';
import type { Action } from './types';

// The six use case pages. They share one layout: app/(site)/use-cases/[slug]/page.tsx.
const ALL = `${LANGUAGE_COUNT} African languages and accents`;

type Three = [icon: IconName, title: string, text: string][];

export type UseCase = {
  slug: string;
  name: string;
  icon: IconName;
  title: string;
  lead: string;
  action: Action;
  values: { title: string; text: string; items: Three };
  build: { title: string; text: string; label: string; code: string; test?: string; note?: string; points: [title: string, text: string][] };
  voices: { title: string; session: string; stories: [string, string] };
  resources: { title: string; links: [title: string, kind: string, href: string][] };
};

const sales: Action = { label: 'Start building', href: LINKS.console };

export const USE_CASES: UseCase[] = [
  {
    slug: 'support', name: 'Support', icon: 'chat',
    title: 'Build support agents that speak your customers’ languages',
    lead: `Mansa understands Hausa, Yoruba, Swahili, Pidgin and more across ${ALL}, uses your help center to answer, and takes action in the tools your team already uses.`,
    action: sales,
    values: {
      title: 'Transform support with Mansa', text: 'Mansa listens closely, follows your instructions and handles the way people really write and talk.',
      items: [['branch', 'Route every conversation to the right place', 'Mansa reads the message in any language, works out what the customer needs and sends it to the right team.'], ['chat', 'Reply in any language, on any channel', 'Answer by chat, email, SMS or phone, in the language the customer used.'], ['clock', 'Resolve faster and lower support costs', 'Handle routine questions automatically so your team can focus on the hard ones.']],
    },
    build: {
      title: 'Get to production faster with the Mansa API', text: 'One platform to build, test and improve your support agent.', label: 'System prompt',
      code: `You are a support assistant for a delivery company in Nigeria. Customers write in English, Pidgin, Yoruba, Hausa and Igbo, often mixed in one message.

1. Work out the customer’s language and what they need.
2. Choose one category: {{CATEGORY_LIST}}
3. Reply in the customer’s own language and tone.
4. If they ask for a refund, hand off to a person.

Ticket: {{TICKET_CONTENT}}`,
      test: 'Abeg my parcel never reach, I wan refund.',
      points: [['Test prompts in many languages at once', 'Try the same prompt on samples in each language your customers use.'], ['Keep costs down as you grow', 'Reuse instructions across calls and pay only for what you use.']],
    },
    voices: { title: 'See what support teams are saying', session: 'mansa-for-customer-support', stories: ['Kora Bank', 'Lumo Telecom'] },
    resources: { title: 'Support resources', links: [['Build a phone agent in Hausa with the Mansa Voice Agents API', 'Article', '/resources/blog/hausa-phone-agent'], ['Building with the Mansa API', 'Guide', '/resources/guides/mansa-api'], ['How Kora Bank answers customers in Hausa, Yoruba and Pidgin', 'Customer story', '/enterprise/customers/kora-bank']] },
  },
  {
    slug: 'localization', name: 'Localization', icon: 'translate',
    title: 'Localize products and content for every African market',
    lead: `Translate apps, websites and campaigns into ${ALL}, keeping meaning, tone and cultural context.`,
    action: { label: 'Start localizing', href: LINKS.app },
    values: {
      title: 'Transform localization with Mansa', text: 'Mansa translates for meaning and context, not word by word.',
      items: [['translate', 'Translate with context', 'Meaning, tone and cultural context carry across, not just the words.'], ['branch', 'Fit your workflow', 'Document and batch translation, plus a Phrase TMS integration.'], ['users', 'Reviewed by people', 'Native speakers and linguists help improve quality over time.']],
    },
    build: {
      title: 'Localize faster with the Mansa API', text: 'Translate strings, documents and batches from one API.', label: 'Batch translation (sample)',
      code: `POST https://api.mymansa.ai/v1/translate

{
  "texts": ["Add to cart", "Checkout", "Free delivery"],
  "source": "en",
  "target": "sw"
}

→ ["Ongeza kwenye kikapu", "Lipa", "Usafirishaji bure"]`,
      test: 'Your order is on the way.',
      points: [['Document and batch translation', 'Send whole documents or many strings in one request.'], ['Phrase TMS integration', 'Bring Mansa into the translation workflow you already use.']],
    },
    voices: { title: 'See what localization teams are saying', session: 'translating-a-document', stories: ['Lumo Telecom', 'Kora Bank'] },
    resources: { title: 'Localization resources', links: [['Translating documents with context', 'Guide', '/resources/guides/translating-documents'], ['Translating whole documents without losing the layout', 'Article', '/resources/blog/translating-whole-documents'], ['How Lumo Telecom launched in four markets with one team', 'Customer story', '/enterprise/customers/lumo-telecom']] },
  },
  {
    slug: 'research', name: 'Research', icon: 'search',
    title: 'Research across languages without losing meaning',
    lead: `Transcribe recorded interviews, translate sources and make sense of what people said, in ${ALL}.`,
    action: { label: 'Start researching', href: LINKS.app },
    values: {
      title: 'Transform research with Mansa', text: 'From fieldwork to findings, in the language it happened in.',
      items: [['wave', 'Transcribe fieldwork', 'Upload recorded interviews and focus groups and get clear text.'], ['translate', 'Translate sources', 'Read documents and responses in any supported language.'], ['spark', 'Find themes faster', 'Ask Mansa Chat to summarize and group what people said.']],
    },
    build: {
      title: 'Analyze at scale with the Mansa API', text: 'Transcribe, translate and summarize large datasets from your own scripts.', label: 'System prompt',
      code: `You are a research assistant. Responses are in Yoruba, Hausa and Pidgin.

1. Translate each response into English.
2. Tag the main theme: {{THEME_LIST}}
3. Quote the strongest line in the original language.

Response: {{RESPONSE_TEXT}}`,
      test: 'Water no dey reach our area since last month.',
      points: [['Works with your pipeline', 'Call the API from notebooks, scripts and data tools.'], ['Keep the original', 'Every translation can be checked against the source text.']],
    },
    voices: { title: 'See what research teams are saying', session: 'transcribing-an-interview', stories: ['Sahel Agro', 'Nile Learning'] },
    resources: { title: 'Research resources', links: [['Transcribing interviews and field recordings', 'Guide', '/resources/guides/transcribing-recordings'], ['Transcribing an interview', 'Tutorial', '/resources/tutorials/transcribing-an-interview'], ['Research from African Languages Lab', 'Research', LINKS.research]] },
  },
  {
    slug: 'development', name: 'Development', icon: 'code',
    title: 'Build apps that speak African languages',
    lead: `Add chat, translation, transcription and speech in ${ALL} to your product with one API.`,
    action: { label: 'Get an API key', href: LINKS.console },
    values: {
      title: 'Build faster with Mansa', text: 'One platform for every language capability your product needs.',
      items: [['layers', 'One API for language', 'Chat, translate, transcribe and speak from the same platform.'], ['clock', 'Quick to integrate', '98% API integration success rate, with clear docs and examples.'], ['globe', 'Ready for African users', 'Accents, dialects and language mixing are part of the model.']],
    },
    build: {
      title: 'Get to production faster with the Mansa API', text: 'Create a key in the console and send your first request in minutes.', label: 'First request',
      code: `curl https://api.mymansa.ai/v1/chat \\
  -H "Authorization: Bearer $MANSA_API_KEY" \\
  -d '{"message": "Help me plan my week, in Yoruba."}'

{
  "data": { "message": "Ẹ ǹlẹ́! Ètò ọ̀sẹ̀ yín nìyí..." },
  "meta": { "model": "mansa-ai" }
}`,
      note: 'Try it in the console with your own message.',
      points: [['Pay with Mansa Credits', 'One usage-based balance across every API.'], ['Docs for every endpoint', 'Chat, Translate, Transcribe and TTS, with examples.']],
    },
    voices: { title: 'See what teams are saying', session: 'building-with-the-mansa-api', stories: ['Kora Bank', 'Sahel Agro'] },
    resources: { title: 'Developer resources', links: [['Building with the Mansa API', 'Guide', '/resources/guides/mansa-api'], ['Build a phone agent in Hausa with the Mansa Voice Agents API', 'Article', '/resources/blog/hausa-phone-agent'], ['Mansa API docs', 'Docs', LINKS.docs]] },
  },
  {
    slug: 'education', name: 'Education', icon: 'cap',
    title: 'Help every learner understand',
    lead: `Explain, translate and read aloud learning materials in ${ALL}, for classrooms, courses and training.`,
    action: { label: 'Start teaching', href: LINKS.app },
    values: {
      title: 'Transform learning with Mansa', text: 'Meet learners in the language they understand best.',
      items: [['book', 'Explain in the mother tongue', 'Break down hard topics in the learner’s own language.'], ['speaker', 'Read lessons aloud', 'Mansa TTS for early readers and learners with low vision.'], ['translate', 'Translate materials', 'Course notes, guides and letters in the languages people read.']],
    },
    build: {
      title: 'Build learning tools with the Mansa API', text: 'Add tutoring, translation and read-aloud to your learning platform.', label: 'System prompt',
      code: `You are a patient tutor for secondary school students. Explain in the student’s language, with English terms in brackets.

1. Check what the student already knows.
2. Explain one idea at a time.
3. End with one short practice question.

Student: {{STUDENT_MESSAGE}}`,
      test: 'Mo ò gbọ́ fractions yé, ẹ ràn mí lọ́wọ́.',
      points: [['Read aloud with Mansa TTS', 'Turn every lesson into audio in the learner’s language.'], ['Works in your platform', 'Call the API from your app, learning platform or website.']],
    },
    voices: { title: 'See what educators are saying', session: 'teaching-with-mansa', stories: ['Nile Learning', 'Savanna Health'] },
    resources: { title: 'Education resources', links: [['Teaching with Mansa', 'Recording', '/resources/events/teaching-with-mansa'], ['How Nile Learning gives every student homework help in Swahili', 'Customer story', '/enterprise/customers/nile-learning'], ['Writing prompts in your own language', 'Guide', '/resources/guides/writing-prompts']] },
  },
  {
    slug: 'operations', name: 'Operations', icon: 'sliders',
    title: 'Run operations across every language',
    lead: `Hand routine work to Mansa Agent, turn field updates into summaries and keep teams aligned, in ${ALL}.`,
    action: { label: 'Try Mansa Agent', href: LINKS.app },
    values: {
      title: 'Transform operations with Mansa', text: 'Less chasing, more doing, in the language your teams use.',
      items: [['bot', 'Hand off routine work', 'Mansa Agent handles research, email and scheduling for you.'], ['wave', 'Field updates, summarized', 'Recorded voice notes and calls turned into short written updates.'], ['calendar', 'Recurring automations', 'Daily and weekly tasks that run on their own.']],
    },
    build: {
      title: 'Automate the busywork with Mansa Agent', text: 'Describe a task once, approve the plan and let it run.', label: 'Task',
      code: `Every Monday at 8am:

1. Read last week’s delivery notes from the drivers.
2. Translate any notes in Hausa or Pidgin into English.
3. Summarize delays by city in a short table.
4. Email the summary to the ops team.

Wait for my approval before sending.`,
      note: 'Schedule: every Monday, 08:00',
      points: [['Email and calendar', 'Mansa Agent drafts emails and books meetings for approval.'], ['Persistent memory', 'It remembers your preferences and how your team works.']],
    },
    voices: { title: 'See what operations teams are saying', session: 'setting-up-an-automation', stories: ['Zuri Logistics', 'Sahel Agro'] },
    resources: { title: 'Operations resources', links: [['Handing work to Mansa Agent', 'Guide', '/resources/guides/mansa-agent'], ['Setting up an automation', 'Tutorial', '/resources/tutorials/setting-up-an-automation'], ['How Zuri Logistics hands its weekly reporting to Mansa Agent', 'Customer story', '/enterprise/customers/zuri-logistics']] },
  },
];

/** The seventeen cards on the Use cases page. */
export const FIELDS = ['Language and localization', 'Education', 'Healthcare', 'Financial services', 'Voice and conversational AI', 'Work and productivity'];
export const GALLERY: { title: string; text: string; product: string; field: string; screen: string; href: string }[] = [
  { title: 'Language preservation and documentation', text: 'Transcribe oral recordings such as cassette archives while keeping the original wording.', product: 'Mansa Transcribe', field: FIELDS[0], screen: 'transcribe', href: '/products/transcribe' },
  { title: 'Education and literacy tools', text: 'Explain science concepts at several reading levels in the learner’s mother tongue.', product: 'Mansa Chat', field: FIELDS[1], screen: 'swahili', href: '/use-cases/education' },
  { title: 'Customer support and localization', text: 'Reply to customers in their own language and tone, so one team can serve many markets.', product: 'Mansa Chat', field: FIELDS[0], screen: 'order', href: '/use-cases/support' },
  { title: 'Media and content localization', text: 'Adapt copy, scripts and captions with local tone and cultural context.', product: 'Mansa Chat', field: FIELDS[0], screen: 'text', href: '/use-cases/localization' },
  { title: 'Healthcare and clinical communication', text: 'Translate and simplify health information in patients’ preferred languages, as text or speech.', product: 'Mansa Chat', field: FIELDS[2], screen: 'discharge', href: '/industries/healthcare' },
  { title: 'Financial services', text: 'Localize customer communications and explain financial information in customers’ languages.', product: 'Mansa Chat', field: FIELDS[3], screen: 'loan', href: '/industries/fintech-and-banking' },
  { title: 'Voice and conversational AI', text: 'Combine speech recognition, understanding and speech generation for multilingual voice experiences.', product: 'Mansa Voice Agents', field: FIELDS[4], screen: 'balance', href: '/products/voice-agents' },
  { title: 'Personal AI executive assistant', text: 'A persistent assistant across your email, calendar, documents, files and web research.', product: 'Mansa Agent', field: FIELDS[5], screen: 'tasks', href: '/products/mansa-agent' },
  { title: 'Research and intelligence', text: 'Run web research, pull facts from pages and PDFs, search academic sources and delegate subtasks.', product: 'Mansa Agent', field: FIELDS[5], screen: 'hunting', href: '/use-cases/research' },
  { title: 'Business operations and productivity', text: 'Work across documents, spreadsheets, Drive, Gmail and Calendar.', product: 'Mansa Agent', field: FIELDS[5], screen: 'delivery', href: '/use-cases/operations' },
  { title: 'Email and customer communication', text: 'Read, search, summarize, draft, reply to and send emails.', product: 'Mansa Agent', field: FIELDS[5], screen: 'team-week', href: '/resources/tutorials/connecting-email-and-calendar' },
  { title: 'Software development and engineering', text: 'Work with GitHub repositories and development workflows when connected.', product: 'Mansa Agent', field: FIELDS[5], screen: 'tools', href: '/use-cases/development' },
  { title: 'Persistent projects and goals', text: 'Keep memory and work toward ongoing goals across sessions.', product: 'Mansa Agent', field: FIELDS[5], screen: 'brief', href: '/resources/guides/mansa-agent' },
  { title: 'Automated recurring work', text: 'Schedule recurring automations that run even when the app is closed.', product: 'Mansa Agent', field: FIELDS[5], screen: 'agent', href: '/resources/tutorials/setting-up-an-automation' },
  { title: 'Document and file intelligence', text: 'Analyze attached files or connected Google Workspace files.', product: 'Mansa Agent', field: FIELDS[5], screen: 'contract', href: '/capabilities/file-and-image-upload' },
  { title: 'Multilingual AI assistant', text: 'Talk with people in their preferred language while handling the work behind the scenes.', product: 'Mansa Agent', field: FIELDS[4], screen: 'address', href: '/products/mansa-agent' },
  { title: 'AI-powered business workflows', text: 'Combine tools to finish multi-step workflows instead of only explaining them.', product: 'Mansa Agent', field: FIELDS[5], screen: 'suppliers', href: '/products/mansa-agent' },
];
