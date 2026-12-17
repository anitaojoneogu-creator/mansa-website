import type { IconName } from '@/components/ui';
import { LANGUAGE_COUNT, LINKS } from '../site';
import type { Item, Page, Question } from '../types';

// The product pages. Sections of kind "custom" are drawn by components/ProductParts.tsx and Stories.tsx, with the words kept here. `told` tells a section by scrolling.
// The Figma has the FAQ questions but not the answers. The answers were written from facts elsewhere in the designs.
// CONFIRM anything about privacy, encryption, retention and pricing before launch.

const ALL = `${LANGUAGE_COUNT} African languages and accents`;
const TRY = { label: 'Try Mansa', href: LINKS.app };
const SALES = { label: 'Contact sales', href: LINKS.sales };
const DOCS = { label: 'Read the docs', href: LINKS.docs };
const LANGS = '/resources/supported-languages';

const which: Question = ['Which languages does Mansa support?', `Mansa works across ${ALL}, including Yoruba, Hausa, Igbo, Swahili, Amharic, Zulu, Twi and Nigerian Pidgin. The supported languages page shows what each product covers.`];
const different: Question = ['How is Mansa different from other AI assistants?', 'Mansa is trained on African languages directly, so it does not answer by translating through English. It follows messages that mix languages, and replies in the language you choose.'];

export const OVERVIEW: Page = {
  title: 'Products', description: `Chat, agents, translation, transcription and speech in ${ALL}, in one place.`,
  crumbs: [{ label: 'Products', href: '' }, { label: 'Overview', href: '' }],
  sections: [
    { kind: 'hero', title: 'Build with Africa’s AI platform', text: `Chat, agents, translation, transcription and speech in ${ALL}, in one place.`, actions: [TRY, { label: 'See developer docs', href: LINKS.docs }], media: { screen: 'ai', photo: 'evening' }, big: true },
    {
      kind: 'media', told: 'passing', label: 'What people do with Mansa', title: 'Hand Mansa the work in your language', columns: 6,
      items: [
        { title: 'Language preservation', media: { screen: 'transcribe', photo: 'hands' } },
        { title: 'Education', media: { screen: 'swahili', photo: 'hills' } },
        { title: 'Customer support', media: { screen: 'order', photo: 'market' } },
        { title: 'Media localization', media: { screen: 'translate', photo: 'night' } },
        { title: 'Healthcare communication', media: { screen: 'discharge', photo: 'pottery' } },
        { title: 'Research and intelligence', media: { screen: 'brief', photo: 'grass' } },
      ],
    },
    {
      kind: 'media', items: [
        { label: '01', title: 'Use Mansa', text: 'Mansa Chat, Mansa Agent, Mansa Translate, Mansa Transcribe and Mansa TTS, ready in the app.', media: { screen: 'speech', photo: 'gourds' }, action: { label: 'Open Mansa', href: LINKS.app } },
        { label: '02', title: 'Build with Mansa APIs', text: 'Self-serve access, usage-based pricing and guides for Chat, Translate, Transcribe, TTS, web search and web fetch.', media: { screen: 'code', photo: 'savanna' }, action: { label: 'See the API', href: '/enterprise/api' } },
        { label: '03', title: 'Enterprise AI solutions', text: 'Onboarding support, custom rate limits and invoicing, dedicated language work and help with deployment.', media: { screen: 'team-week', photo: 'evening' }, action: { label: 'See Enterprise', href: '/enterprise' } },
      ],
    },
    { kind: 'custom', name: 'work' },
    // "People who work in their language" (Voices in components/ProductParts.tsx) is hidden for now. Put this line back to show it:
    // { kind: 'custom', name: 'voices' },
    {
      kind: 'features', tone: 'dark', title: 'Change the way you work', look: 'numbered',
      items: [
        { title: 'You don’t need to switch languages', text: 'Ask the way you speak, mix languages, and get answers you understand.' },
        { title: 'You stay in control', text: 'Mansa shows its work and you decide what gets sent or saved.' },
        { title: 'You don’t need to start over', text: 'Mansa remembers your projects and picks up where you left off.' },
      ],
    },
    {
      kind: 'features', id: 'capabilities', title: 'See what Mansa can do',
      items: [
        { title: 'Mansa Chat', links: [{ label: 'Ask in any language', href: '/products/mansa-ai' }, { label: 'Mix languages', href: '/capabilities/language-mixing' }, { label: 'Choose the reply language', href: '/capabilities/reply-language' }] },
        { title: 'Mansa Agent', links: [{ label: 'Research the web', href: '/products/mansa-agent' }, { label: 'Manage email and calendar', href: '/products/plugins' }, { label: 'Run recurring tasks', href: '/resources/tutorials/setting-up-an-automation' }] },
        { title: 'Mansa Translate', links: [{ label: 'Text and documents', href: '/products/translate' }, { label: 'Batch translation', href: '/resources/blog/translating-whole-documents' }, { label: 'Translate files you upload', href: '/capabilities/file-and-image-upload' }] },
        { title: 'Mansa Transcribe', links: [{ label: 'Upload audio', href: '/products/transcribe' }, { label: 'Mixed-language speech', href: '/resources/blog/following-code-switching' }, { label: 'Copy or translate text', href: '/resources/guides/transcribing-recordings' }] },
        { title: 'Mansa TTS', links: [{ label: 'Read text aloud', href: '/products/text-to-speech' }, { label: 'Voice notes', href: '/resources/tutorials/recording-a-voice-note' }, { label: 'African accents', href: LANGS }] },
        { title: 'Mansa Interpret', links: [{ label: 'Talk face to face', href: '/products/interpret' }, { label: 'See how it works', href: '/resources/blog/introducing-interpret' }, { label: 'Phone agents', href: '/products/voice-agents' }] },
      ],
    },
    {
      kind: 'faq', items: [
        ['What is Mansa?', 'Mansa is an AI platform built by African Languages Lab. It brings chat, agents, translation, transcription, speech and live interpretation together for African languages.'],
        which,
        ['How do people use Mansa?', 'To write and reply in their own language, translate documents, turn recordings into text, make voice notes, talk across languages, and hand routine work to Mansa Agent.'],
        ['How does Mansa help teams?', 'One account covers every product, so support, marketing, research and operations can each use the parts they need. Larger teams get custom pricing and onboarding.'],
        ['Can I try Mansa before deploying it?', 'Yes. The Free plan includes Mansa Chat and the Mansa Tools with monthly credits, and no card is needed to start.'],
        different,
        ['How do I connect Mansa to my tools?', 'Mansa Agent connects to email, calendar, Google Workspace and GitHub from its settings. Developers can use the Mansa API.'],
        ['How does Mansa handle my data?', 'Mansa only uses the files and tools you give it, and anything Mansa Agent wants to send waits for your approval. Our privacy policy has the details.'],
      ],
    },
    { kind: 'cta', title: 'Start building with Africa’s AI platform', actions: [TRY, { label: 'See pricing', href: '/pricing' }, SALES] },
  ],
};

/** "Put Mansa to work": the tabs show the tasks meant for that group. */
export const WORK_GROUPS = ['Everyone', 'Support', 'Education', 'Healthcare', 'Finance', 'Developers'];
export const WORK: { for: string[]; title: string; prompt: string; product: string; steps: string[] }[] = [
  { for: ['Everyone', 'Support'], title: 'Catch up on your inbox', prompt: 'Summarize today’s email and draft replies to anything urgent, in English and Yoruba.', product: 'Mansa Agent', steps: ['Reads your connected email', 'Groups messages by priority', 'Drafts replies for you to send'] },
  { for: ['Everyone', 'Support', 'Finance'], title: 'Reply to customers in their language', prompt: 'Answer these three Hausa messages and hand off the refund request to a person.', product: 'Mansa Chat', steps: ['Detects each customer’s language', 'Replies in the same mix', 'Flags the refund for a person'] },
  { for: ['Everyone', 'Education'], title: 'Explain a topic at three levels', prompt: 'Explain photosynthesis for a class of ten-year-olds in Swahili, then add five quiz questions.', product: 'Mansa Chat', steps: ['Writes the explanation', 'Checks the reading level', 'Adds a short quiz'] },
  { for: ['Support', 'Finance'], title: 'Find out why people call', prompt: 'Transcribe these recorded Pidgin calls, then list the top reasons customers phoned.', product: 'Mansa Transcribe', steps: ['Turns each call into text', 'Groups calls by reason', 'Quotes the customer’s own words'] },
  { for: ['Education'], title: 'Write to every family', prompt: 'Translate this school newsletter into Yoruba and Igbo and keep the tone warm.', product: 'Mansa Translate', steps: ['Keeps the layout', 'Keeps names and dates as they are', 'Gives you both files back'] },
  { for: ['Education'], title: 'Turn a lesson into audio', prompt: 'Read this Igbo lesson aloud so students can listen and revise.', product: 'Mansa TTS', steps: ['Uses a natural Igbo voice', 'Reads at a steady pace', 'Gives you a file to share'] },
  { for: ['Healthcare'], title: 'Explain a discharge note', prompt: 'Put this discharge note into simple Hausa and read it aloud.', product: 'Mansa Translate', steps: ['Uses plain words', 'Keeps doses and dates exact', 'Reads it aloud for the patient'] },
  { for: ['Healthcare'], title: 'Turn a visit into notes', prompt: 'Turn this consultation recording in Swahili into notes the doctor can check.', product: 'Mansa Transcribe', steps: ['Writes down both speakers', 'Summarizes in English', 'Lists the follow-up dates'] },
  { for: ['Healthcare'], title: 'Talk with a patient', prompt: 'Interpret between a nurse in English and a patient in Hausa.', product: 'Mansa Interpret', steps: ['Listens to each person', 'Says the translation aloud', 'Keeps a transcript'] },
  { for: ['Finance'], title: 'Make loan terms clear', prompt: 'Explain these loan terms in simple Yoruba, with the total to repay.', product: 'Mansa Chat', steps: ['Explains fees and interest', 'Works out the total', 'Keeps the figures from your document'] },
  { for: ['Developers'], title: 'Tidy your open issues', prompt: 'Group the open GitHub issues for our app and suggest what to fix first.', product: 'Mansa Agent', steps: ['Reads your connected repository', 'Groups similar issues', 'Suggests an order for you to approve'] },
  { for: ['Developers'], title: 'Translate your app text', prompt: 'Translate this file of app strings into Amharic. Keep {name} and {amount} unchanged.', product: 'Mansa Translate', steps: ['Keeps placeholders as they are', 'Keeps the file’s structure', 'Gives you a file to ship'] },
  { for: ['Developers'], title: 'Make your first request', prompt: 'Write a script that sends a message to the Mansa Chat endpoint and prints the reply.', product: 'Mansa Chat', steps: ['Writes the script', 'Explains each line', 'Adds simple error handling'] },
];

export const MANSA_AI: Page = {
  title: 'Mansa Chat', description: 'Chat in your language. Translate, transcribe and listen, all in one conversation.',
  sections: [
    { kind: 'custom', name: 'hero' },
    { kind: 'custom', name: 'fluent' },
    { kind: 'custom', name: 'chat' },
    {
      kind: 'tabs', told: 'deck', id: 'work', center: true, title: 'From first question to finished work', text: 'Go deep on any document, voice note or conversation, in the language it happened in.',
      items: [
        { id: 'ask', name: 'Ask', title: '', media: { screen: 'feedback', photo: 'dusk' } },
        { id: 'translate', name: 'Translate', title: '', media: { screen: 'translate', photo: 'savanna' } },
        { id: 'transcribe', name: 'Transcribe', title: '', media: { screen: 'transcribe', photo: 'hills' } },
        { id: 'listen', name: 'Listen', title: '', media: { screen: 'speech', photo: 'meadow' } },
      ],
    },
    { kind: 'custom', name: 'trusted' },
    {
      kind: 'faq', items: [
        ['What is Mansa Chat?', 'Mansa Chat is a chat assistant for African languages. Ask, write, translate, transcribe and listen in one conversation.'],
        ['Which African languages does Mansa support?', which[1]],
        different,
        ['Can I mix English and my language in one message?', 'Yes. Write or speak the way you normally do. Mansa understands every part of the message, and replies in the same mix or in a language you pick.'],
        ['How does Mansa protect my data?', 'A chat is private until you share it. Our privacy policy explains what is stored and how to remove it.'],
        ['How much does Mansa cost?', 'You can start free. Plus is $12, Pro is $35 and Max is $100 a month. The pricing page compares what each one includes.'],
        ['Can I send voice notes and documents in a chat?', 'Yes. Attach documents, spreadsheets, images or voice notes, up to 50 MB for each file, and ask about them in any language.'],
      ],
    },
  ],
};

export const AI = {
  prompt: 'Explain how mobile money works, in Yoruba',
  greetings: [
    { language: 'Swahili', text: 'Habari! Ninaweza kukusaidia kuandika barua ya kazi.', lang: 'sw' },
    { language: 'Hausa', text: 'Sannu! Ga yadda ake rubuta gayyatar buɗe shago.', lang: 'ha' },
    { language: 'Yoruba', text: 'Ẹ káàrọ̀! Mo lè ràn yín lọ́wọ́ láti kọ ìwé.', lang: 'yo' },
    { language: 'Igbo', text: 'Ndewo! Kedu ka m ga-esi nyere gị aka taa?', lang: 'ig' },
  ],
  /** The languages around the title. Each has a letter or word that gives it away. */
  ring: [['Hausa', 'Ɗ'], ['Swahili', 'Ng’'], ['Igbo', 'Ụ'], ['Pidgin', 'Na'], ['Twi', 'Ɔ'], ['Zulu', 'Hl'], ['Yoruba', 'Ṣ']],
  fluent: [
    ['Fluent in African languages', `Answers that read naturally in Yoruba, Hausa, Igbo, Swahili and more across ${ALL}.`],
    ['Built for language mixing', 'Move between English and your language in one message. Mansa follows every part of it.'],
    ['Every language tool, in the chat', 'Translate a document, transcribe a voice note or hear a reply without leaving the conversation.'],
    ['Remembers the conversation', 'Follow up, change language or come back later. Mansa keeps the context.'],
  ] as [string, string][],
  chat: [
    { icon: 'chat', name: 'Ask', text: 'Ask anything in your language and keep going with follow-ups. Mansa keeps the context.', action: 'Start a chat', screen: 'mpesa', photo: 'hills' },
    { icon: 'translate', name: 'Translate', text: 'Paste text or drop in a document and get it back in Hausa, Yoruba, Swahili and more.', action: 'Translate in chat', screen: 'notice', photo: 'evening' },
    { icon: 'wave', name: 'Transcribe and listen', text: 'Send a voice note to get a transcript, then hear any reply read aloud.', action: 'Try a voice note', screen: 'voice-note', photo: 'market' },
    { icon: 'mic', name: 'Interpret', text: 'Switch on interpret mode for a live, two-way conversation between two languages.', action: 'Start interpreting', screen: 'enugu', photo: 'night' },
  ] as const,
  trusted: {
    title: 'Used daily by individuals, trusted by organizations',
    items: [
      { icon: 'user', name: 'For individuals', text: 'The full power of Mansa Chat, free to start.', action: { label: 'Start free', href: LINKS.app } },
      { icon: 'users', name: 'For teams', text: 'Give every team Mansa Chat and Mansa Agent to research, write, translate and follow up faster.', action: { label: 'Explore Enterprise', href: '/enterprise' } },
      { icon: 'phone', name: 'On your phone', text: 'Mansa Chat on iPhone and Android, with voice built in.', action: { label: 'Get the app', href: '/download' } },
    ],
  },
} as const;

export const MANSA_AGENT: Page = {
  title: 'Mansa Agent', description: 'A digital worker that speaks your language and uses the same tools you do.',
  sections: [
    { kind: 'custom', name: 'hero' },
    { kind: 'custom', name: 'orbit' },
    { kind: 'custom', name: 'rail' },
    { kind: 'custom', name: 'steps' },
    { kind: 'custom', name: 'wall' },
    { kind: 'custom', name: 'end' },
  ],
};

export const AGENT = {
  line: 'Gets it done',
  tasks: ['Compare snack supplier prices in Lagos', 'Reply to 12 customer emails in Yoruba', 'Book a call with the Kano team for Friday'],
  about: ['Mansa Agent is a digital worker that speaks your language and uses the same tools you do.', 'It plans and carries out whole workflows, from a quick errand to work that runs for weeks.', 'Mansa Chat answers. Mansa Agent gets it done.'],
  unifies: ['Web research', 'Email assistant', 'Calendar management', 'GitHub integration', 'Recurring automations', 'Long-term goals', 'Multilingual by default', 'Persistent memory'],
  demos: [{ name: 'Research', screen: 'hunting' }, { name: 'Automations', screen: 'agent' }, { name: 'Answers', screen: 'delivery' }],
  tools: [
    { name: 'Email', icon: 'mail', tint: 'blue' }, { name: 'Calendar', icon: 'calendar', tint: 'purple' }, { name: 'GitHub', icon: 'branch', tint: 'grey' },
    { name: 'Google Drive', icon: 'file', tint: 'pink' }, { name: 'The web', icon: 'globe', tint: 'teal' },
  ] as { name: string; icon: IconName; tint: string }[],
  connect: { title: 'Connect your tools', text: 'Email, calendar, GitHub and the apps your team already uses, all in one place.', action: { label: 'See connections', href: '/products/plugins' } },
  does: [
    { title: 'Scheduled tasks and monitoring', text: 'Set recurring work like weekly price checks or a daily inbox summary, and Mansa Agent keeps it running.', action: { label: 'See how to set one up', href: '/resources/tutorials/setting-up-an-automation' }, media: { screen: 'agent', photo: 'night' } },
    { title: 'Research and browsing at once', text: 'It searches the web, reads the pages, pulls out the facts and writes them up for you.', action: { label: 'Start a task', href: LINKS.app }, media: { screen: 'brief', photo: 'hills' } },
    { title: 'Create and deliver', text: 'Reports, emails, documents and simple sites, ready to share in the language your reader needs.', action: { label: 'Read the guide', href: '/resources/guides/mansa-agent' }, media: { screen: 'suppliers', photo: 'evening' } },
  ] as Item[],
  steps: [
    { title: 'Give Mansa Agent a task', text: 'Describe it in plain words, in English or your language. Mansa Agent plans the steps.', screen: 'tasks' },
    { title: 'Mansa Agent works', text: 'It researches, writes, books and connects your tools in the background.', screen: 'hunting' },
    { title: 'Review and refine', text: 'Approve what goes out, adjust the plan, or start a new task.', screen: 'suppliers' },
  ],
  made: [
    { screen: 'suppliers', title: 'Bulk prices, compared', team: 'Operations' }, { screen: 'delivery', title: 'Why deliveries were late', team: 'Logistics' }, { screen: 'brief', title: 'A research brief', team: 'Finance' },
    { screen: 'tasks', title: 'Tasks in any language', team: 'Small business' }, { screen: 'agent', title: 'The weekly sales report', team: 'Sales' }, { screen: 'team-week', title: 'A week of team work', team: 'Support' },
  ],
  end: { text: 'Available on Mansa Plus, on the web and in the Mansa apps.', actions: [{ label: 'Try Mansa Agent', href: LINKS.app }, { label: 'Compare plans', href: '/pricing#compare' }] },
};

export const INTERPRET: Page = {
  title: 'Mansa Interpret', description: `Mansa Interpret listens, translates and speaks across ${ALL}, so two people can talk naturally on one device.`,
  sections: [
    { kind: 'custom', name: 'hero' },
    { kind: 'logos', text: 'Built for clinics, banks, classrooms and field teams' },
    { kind: 'custom', name: 'window' },
    {
      kind: 'alternate', label: 'Mansa Interpret', title: 'Understanding is just the start. What you do with the conversation is everything.',
      items: [
        { title: 'Speak or type, both sides', text: 'Each person can talk or type. The translation appears for the other person and can be read aloud.', action: { label: 'Try it now', href: LINKS.app }, media: { screen: 'typing' } },
        { title: 'Every conversation saved', text: 'Look back at both languages later, share a transcript, or pick up where you left off.', action: { label: 'Open Mansa', href: LINKS.app }, media: { screen: 'history' } },
      ],
    },
    { kind: 'custom', name: 'places' },
    {
      kind: 'features', items: [
        { icon: 'user', title: 'Serve every customer', text: 'Talk with people in the language they are most comfortable in, even when no interpreter is available.' },
        { icon: 'globe', title: 'Use it where you already work', text: 'On the web, on iPhone and on Android, at a counter, in a clinic or out in the field.' },
        { icon: 'shield', title: 'Handle detailed conversations', text: 'Numbers, names and dates come through clearly, with a saved transcript in both languages.' },
      ],
    },
    {
      kind: 'features', tone: 'sand', center: true, look: 'card', title: 'Keep every conversation private', text: 'Mansa handles your conversations with care.',
      items: [
        { icon: 'shield', title: 'Data privacy', text: 'Clear rules on how conversation data is stored and used.' },
        { icon: 'clock', title: 'Retention controls', text: 'Choose how long transcripts are kept, or delete them automatically.' },
        { icon: 'users', title: 'User management', text: 'Control who can start sessions, view history and share transcripts.' },
        { icon: 'link', title: 'Single sign-on', text: 'Sign in with your organization’s identity provider.' },
        { icon: 'check', title: 'Audit logs', text: 'See who used Mansa Interpret and when, for compliance reviews.' },
        { icon: 'globe', title: 'Data location', text: 'Options for where your data is hosted.' },
      ],
    },
    {
      kind: 'tabs', id: 'teams', center: true, title: 'Mansa Interpret for every team across your organization',
      items: [
        { id: 'healthcare', name: 'Healthcare', title: 'Help patients describe symptoms in their own words', text: 'Nurses and doctors hear the translation instantly, and both sides keep a transcript to check details later.', media: { screen: 'headache', photo: 'hills' } },
        { id: 'banking', name: 'Banking', title: 'Explain accounts and loans at the counter', text: 'Staff and customers talk through fees, forms and repayments, each in their own language.', media: { screen: 'banking', photo: 'market' } },
        { id: 'government', name: 'Government', title: 'Help citizens at the service desk', text: 'Officers explain which documents to bring and what happens next, face to face.', media: { screen: 'government', photo: 'evening' } },
        { id: 'education', name: 'Education', title: 'Talk with every parent', text: 'Teachers and families discuss progress without waiting for a relative to translate.', media: { screen: 'education', photo: 'baobab' } },
        { id: 'retail', name: 'Retail', title: 'Serve customers in a busy shop', text: 'Answer questions about price and stock, even with traders calling out nearby.', media: { screen: 'market', photo: 'savanna' } },
        { id: 'ngos', name: 'NGOs', title: 'Listen to communities in the field', text: 'Program staff and residents talk directly, and the transcript goes into the report.', media: { screen: 'nonprofits', photo: 'seeds' } },
        { id: 'support', name: 'Support', title: 'Understand every caller', text: 'Support staff follow what the customer means and reply in the language the customer used.', media: { screen: 'telecoms', photo: 'night' } },
      ],
    },
    { kind: 'custom', name: 'bento' },
    {
      kind: 'faq', items: [
        ['What is Mansa Interpret?', 'Mansa Interpret lets two people who speak different languages talk out loud on one device. It listens, translates and speaks the reply.'],
        ['Which languages can I interpret between?', `Pick any two of the ${ALL}, or one of them and English.`],
        ['Can both people use one phone?', 'Yes. The screen splits in two, and the top half turns around so the person facing you can read it.'],
        ['Can I type instead of speaking?', 'Yes. Each person can talk or type, and the translation can be read aloud either way.'],
        ['Does it work in noisy places like markets and clinics?', 'It is designed to keep up with background noise, short replies and quick changes of speaker. Holding the phone close to the person speaking still helps.'],
        ['Are conversations saved, and who can see them?', 'Conversations are saved to your history in both languages, so you can look back or share a transcript. Teams can control who sees them.'],
        ['How is Mansa Interpret different from Mansa Translate?', 'Mansa Interpret is for live, spoken conversations between two people. Mansa Translate is for text and documents.'],
        ['How is Mansa Interpret priced for teams?', 'Mansa Interpret is part of the Enterprise plan. Contact sales with your team size and languages for a price.'],
      ],
    },
    { kind: 'cta', photo: 'hills', title: 'Get started with Mansa Interpret today', actions: [{ label: 'Get started', href: LINKS.app }, { label: 'Contact sales', href: LINKS.sales }] },
  ],
};

export const PLACES: { title: string; text: string; photo: 'market' | 'hills' | 'evening'; screen: string }[] = [
  { title: 'Markets', text: 'Picks out the voice in front of it, even with traders calling out and traffic passing by.', photo: 'market', screen: 'market' },
  { title: 'Clinics', text: 'Follows quiet voices and short answers in a full waiting room.', photo: 'hills', screen: 'headache' },
  { title: 'Front desks', text: 'Keeps track when one visitor leaves and the next one starts talking.', photo: 'evening', screen: 'government' },
];

export const TRANSLATE: Page = {
  title: 'Mansa Translate', description: `Translate between ${ALL}, keeping meaning, tone and cultural context.`,
  sections: [
    { kind: 'custom', name: 'hero' },
    {
      kind: 'media', told: 'journey', columns: 2, center: true, title: 'From copy and paste to ready to send',
      items: [
        { title: 'Translate text in seconds', text: `Paste a message, a post or a paragraph and get it back in ${ALL}.`, media: { screen: 'text', photo: 'hills' } },
        { title: 'Translate whole documents', text: 'Translate a whole document in one go, not just a sentence at a time.', media: { screen: 'lease', photo: 'market' } },
        { title: 'Translate in batches', text: 'Send many files at once and track each one, or connect Mansa to Phrase TMS.', media: { screen: 'batch', photo: 'savanna' } },
        { title: 'Translate in chat or through the API', text: 'Use it in a Mansa Chat conversation, or build it into your app with the Translation API.', media: { screen: 'translate-api', photo: 'dusk' } },
      ],
    },
    { kind: 'custom', name: 'everyday' },
    {
      kind: 'split', tone: 'sand', boxed: true, flip: true, icon: 'lock', title: 'Translate privately', text: 'Your documents and messages stay under your control.', media: { screen: 'translate', photo: 'night' },
      items: [
        { title: 'You choose what to share', text: 'Translate a whole file, or only the paragraph you select.' },
        { title: 'Protected by design', text: 'Files are encrypted while they move and while they are stored.' },
        { title: 'Delete when you are done', text: 'Remove a translation and its source file at any time.' },
      ],
    },
    { kind: 'custom', name: 'grass' },
  ],
};

type Icons = [icon: IconName, name: string][];
export const EVERYDAY: { icon: IconName; tag: string; title: string; tries: string[]; icons: Icons }[] = [
  { icon: 'file', tag: 'Documents', title: 'Translate whole documents', tries: ['Translate this tenancy agreement into Swahili.', 'Turn our price list into Hausa.', 'Translate the school newsletter into Yoruba and Igbo.'], icons: [['file', 'Contracts'], ['book', 'Notices'], ['grid', 'Price lists'], ['mail', 'Letters'], ['pen', 'Forms'], ['layers', 'Reports']] },
  { icon: 'chat', tag: 'Messages', title: 'Reply to customers in their language', tries: ['Translate this complaint from Pidgin and draft a polite reply.', 'Rewrite our delivery update in Twi for SMS.', 'Translate these 40 reviews and tell me what people are saying.'], icons: [['chat', 'Chat'], ['phone', 'SMS'], ['mail', 'Email'], ['users', 'Social'], ['star', 'Reviews'], ['mic', 'Voice notes']] },
  { icon: 'code', tag: 'Websites and apps', title: 'Localize your product, one string at a time', tries: ['Translate this file of app strings into Amharic.', 'Check our Swahili checkout page for mistakes.', 'Keep {name} and {amount} unchanged while translating.'], icons: [['phone', 'App text'], ['globe', 'Websites'], ['mail', 'Emails'], ['book', 'Help center'], ['link', 'Phrase TMS'], ['code', 'API']] },
];

export const TRANSCRIBE: Page = {
  title: 'Mansa Transcribe', description: `Upload audio and get clear, readable text in seconds, in ${ALL}.`,
  sections: [
    { kind: 'hero', photo: 'night', label: 'Mansa Transcribe', title: 'Accurate speech to text for African languages', text: `Upload audio and get clear, readable text in seconds, in ${ALL}.`, actions: [{ label: 'Try Mansa Transcribe', href: LINKS.app }] },
    {
      kind: 'media', tone: 'dark', center: true, title: 'Built to hear it right', text: 'Trained on African voices, accents and the way people really talk.',
      items: [
        { title: 'Accurate speech to text', text: 'Trained on African voices and accents, so words come out right the first time.', media: { screen: 'heard' } },
        { title: 'Upload audio to text', text: 'Upload a recording and get clear, readable text in seconds.', media: { screen: 'upload' } },
        { title: 'Handles language mixing', text: 'Speech that moves between English and an African language is still understood.', media: { screen: 'mixed' } },
      ],
    },
    {
      kind: 'split', told: 'listening', tone: 'dark', title: 'Your calls, your meetings, your voice notes. One transcript.', text: 'Upload a recording and get one clean transcript you can copy, translate and share.', media: { screen: 'meeting' },
      items: [
        { title: 'Voice notes and calls', text: 'From short voice notes to long recorded calls.' },
        { title: 'Meetings and interviews', text: 'Turn recorded meetings and interviews into text you can search.' },
        { title: 'Videos and podcasts', text: 'Get the words from any recording, ready to edit and share.' },
        { title: 'Translate the transcript', text: 'Send the text to Mansa Translate for English or another language.' },
      ],
    },
    {
      kind: 'features', tone: 'dark', center: true, look: 'card', title: 'What will you transcribe?',
      items: [
        { label: 'Journalism', title: 'Interviews', text: 'Transcribe this recorded interview in Hausa, then translate the key quotes into English.' },
        { label: 'Research', title: 'Focus groups', text: 'Transcribe our focus groups in Yoruba and Pidgin, then group what people said by theme.' },
        { label: 'Healthcare', title: 'Consultations', text: 'Turn this consultation recording in Swahili into notes the doctor can check.' },
        { label: 'Customer support', title: 'Call recordings', text: 'Transcribe these recorded Pidgin calls, then ask Mansa Chat for the top reasons customers phoned.' },
        { label: 'Education', title: 'Lessons', text: 'Transcribe this recorded Igbo lesson so students can read along and revise.' },
        { label: 'Faith and community', title: 'Sermons and talks', text: 'Transcribe Sunday’s Twi sermon and translate it into English for the newsletter.' },
      ],
    },
    {
      kind: 'tabs', told: 'stops', id: 'flow', tone: 'dark', center: true, title: 'From recording to text, then wherever you need it',
      items: [
        { id: 'upload', name: 'Upload', title: 'Add a recording', text: 'Upload audio up to 50 MB from your phone or computer.', media: { screen: 'upload' } },
        { id: 'transcribe', name: 'Transcribe', title: 'Get a clean transcript', text: 'Read it through, fix names and local terms, and copy what you need.', action: { label: 'Try Mansa Transcribe', href: LINKS.app }, media: { screen: 'board' } },
        { id: 'translate', name: 'Translate', title: 'Read it in another language', text: 'Send the transcript to Mansa Translate for English or another language.', action: { label: 'See Mansa Translate', href: '/products/translate' }, media: { screen: 'field' } },
        { id: 'ask', name: 'Ask Mansa Chat', title: 'Pull out what matters', text: 'Ask Mansa Chat to summarize it, list the decisions and find the quotes you need.', action: { label: 'Try Mansa Chat', href: LINKS.app }, media: { screen: 'feedback' } },
      ],
    },
    { kind: 'cta', photo: 'evening', title: 'Where every voice gets heard', actions: [{ label: 'Try Mansa Transcribe', href: LINKS.app }] },
  ],
};

export const SPEECH: Page = {
  title: 'Mansa TTS', description: `Turn written text into clear, natural speech with African accents and dialects, in ${ALL}.`,
  sections: [
    { kind: 'custom', name: 'hero' },
    { kind: 'custom', name: 'samples' },
    {
      kind: 'media', columns: 4, center: true, title: 'Made for the way people listen', text: 'From reading a message aloud to voice notes and lessons.',
      items: [
        { title: 'Read text aloud', text: 'Listen to messages, articles and documents instead of reading them.', media: { screen: 'speech', photo: 'grass' } },
        { title: 'Text to voice notes', text: 'Turn what you type into a voice note you can send in any chat.', media: { screen: 'voice-note', photo: 'gourds' } },
        { title: 'Learn by listening', text: 'Hear words and lessons in the language you are learning.', media: { screen: 'swahili', photo: 'pottery' } },
        { title: 'Accessible communication', text: 'Reach people who prefer listening, or who cannot read the script.', media: { screen: 'discharge', photo: 'hills' } },
      ],
    },
    { kind: 'custom', name: 'languages' },
    {
      kind: 'features', columns: 4, center: true, look: 'rule', title: 'Developed with African language expertise', text: 'Research-driven language technology from African Languages Lab.',
      items: [
        { icon: 'users', title: 'Ethical data collection', text: 'Speech is gathered with consent from native speakers across the continent.' },
        { icon: 'layers', title: 'Language model training', text: 'Models are trained for African languages, tones and accents.' },
        { icon: 'check', title: 'Human-in-the-loop evaluation', text: 'Native speakers and linguists listen, review and score every release.' },
        { icon: 'spark', title: 'Continuous model improvement', text: 'Voices get clearer and more natural with every update.' },
      ],
    },
    { kind: 'custom', name: 'figures' },
    {
      kind: 'features', center: true, look: 'card', title: 'Use it on the web, on your phone or through the API',
      items: [
        { icon: 'chat', title: 'Mansa web app', text: 'Type or paste text and listen right away in the Mansa app.', action: { label: 'Open Mansa', href: LINKS.app } },
        { icon: 'phone', title: 'Mansa mobile apps', text: 'Create voice notes on iPhone and Android and share them anywhere.', action: { label: 'Download apps', href: '/download' } },
        { icon: 'code', title: 'Mansa TTS API', text: 'Add natural African voices to your own app or service.', action: DOCS },
      ],
    },
    {
      kind: 'faq', items: [
        ['What is Mansa TTS?', 'It turns written text into natural speech in African languages and accents, for reading aloud, voice notes, lessons and announcements.'],
        ['Which languages and accents are supported?', `Mansa TTS is part of the ${ALL} that Mansa covers. The supported languages page shows which languages have a voice today.`],
        ['Can I turn text into a voice note?', 'Yes. Type or paste your message, choose a language and accent, then download the audio and share it in any chat.'],
        ['Can I use the audio for my business?', 'Teams use it for radio spots, voice prompts and announcements. Check our terms, or contact sales if you plan to use it at scale.'],
        ['Is there an API for Mansa TTS?', 'Yes. The Mansa API has a TTS endpoint, billed by the number of characters.'],
        ['How is my text kept private?', 'Our privacy policy explains what is stored and how to remove it. If your organization has its own rules, talk to us first.'],
        ['How much does it cost?', 'Every plan includes monthly credits you can spend on speech. Through the API it costs $12 for 1 million characters.'],
      ],
    },
    { kind: 'custom', name: 'updates' },
    { kind: 'cta', photo: 'evening', title: 'Give your words a voice', actions: [{ label: 'Try Mansa TTS', href: LINKS.app }] },
  ],
};

export const VOICES: { language: string; text: string; lang: string; english: string }[] = [
  { language: 'Swahili', text: 'Karibu sana! Duka letu liko wazi kila siku.', lang: 'sw', english: 'Welcome! Our shop is open every day.' },
  { language: 'Hausa', text: 'Barka da zuwa. Za mu fara taron yanzu.', lang: 'ha', english: 'Welcome. We will start the meeting now.' },
  { language: 'Igbo', text: 'Nnọọ! Biko nọdụ ala.', lang: 'ig', english: 'Welcome! Please sit down.' },
  { language: 'Zulu', text: 'Sawubona! Siyakwamukela.', lang: 'zu', english: 'Hello! You are welcome.' },
  { language: 'Amharic', text: 'Selam! Enkuan dehna metachihu.', lang: 'am-Latn', english: 'Hello! Welcome.' },
];

const CALL_LANGUAGES = 'Hausa, Yoruba, Igbo, Pidgin, Swahili';
export const VOICE_AGENTS: Page = {
  title: 'Mansa Voice Agents', description: 'AI phone agents that speak your customers’ languages, day and night.',
  sections: [
    { kind: 'custom', name: 'hero' },
    { kind: 'logos', tone: 'dark', text: 'Built for teams that serve customers across Africa', count: 5 },
    {
      kind: 'media', columns: 2, center: true, title: 'Give every customer a voice that answers', text: 'Many customers would rather speak than type. Put an agent on the line that understands them the first time.',
      items: [
        { title: 'Answer in the caller’s language', text: 'Agents detect the language on the first sentence and reply in it, including mixed speech.', media: { screen: 'address', photo: 'evening' } },
        { title: 'Handle routine calls end to end', text: 'Check orders, book appointments and take payment details, then send a confirmation.', media: { screen: 'outcome', photo: 'market' } },
      ],
    },
    { kind: 'quote', story: 'Kora Bank', tone: 'sand' },
    {
      kind: 'split', told: 'ringing', title: 'Stay in control of every call', text: 'Decide what agents can say and do, and when a person should take over.', media: { screen: 'rules', photo: 'savanna' },
      items: [
        { title: 'Rules and limits', text: 'Set the topics, actions and amounts an agent is allowed to handle.' },
        { title: 'Hand off to a person', text: 'Transfer to your team with the full transcript when a call needs it.' },
        { title: 'Review every call', text: 'Recordings, transcripts and summaries in both languages.' },
      ],
    },
    {
      kind: 'split', flip: true, title: 'Launch on the number you already have', text: 'Connect your phone line, choose a voice and go live in days, not months.', media: { screen: 'week', photo: 'night' },
      items: [
        { title: 'Bring your own number', text: 'Route calls from your existing line or get a new one.' },
        { title: 'See results as they happen', text: 'Call volumes, outcomes and languages on one dashboard.' },
      ],
    },
    {
      kind: 'features', tone: 'sand', columns: 4, look: 'card', label: 'Mansa templates', title: 'Ready-made agents for everyday calls', text: 'Start from a template and change the script, voice and languages to fit your business.',
      items: [
        { icon: 'clock', title: 'Order status', text: CALL_LANGUAGES, action: { label: 'Use template', href: LINKS.console } },
        { icon: 'calendar', title: 'Appointment booking', text: CALL_LANGUAGES, action: { label: 'Use template', href: LINKS.console } },
        { icon: 'bank', title: 'Payment reminders', text: CALL_LANGUAGES, action: { label: 'Use template', href: LINKS.console } },
        { icon: 'star', title: 'Customer survey', text: CALL_LANGUAGES, action: { label: 'Use template', href: LINKS.console } },
      ],
    },
    {
      kind: 'split', tone: 'dark', title: 'How to launch your first voice agent', text: 'Everything you need to get a Mansa Voice Agent live and answering calls.', media: { screen: 'balance', photo: 'night' }, actions: [{ label: 'Read the launch guide', href: '/resources/blog/hausa-phone-agent' }],
      items: [
        { title: 'Create the agent', text: 'Start from a template and set the default language.' },
        { title: 'Connect your data', text: 'Add the order or booking lookup the agent should use.' },
        { title: 'Test, then go live', text: 'Call the test number first, then point your own line at it.' },
      ],
    },
    {
      kind: 'faq', tone: 'dark', items: [
        ['What is Mansa Voice Agents?', 'Phone agents that answer calls in African languages, carry out the tasks you allow, and pass the call to a person when they should.'],
        ['Which languages can an agent speak?', 'The ready-made templates cover Hausa, Yoruba, Igbo, Pidgin and Swahili. Talk to us about the other languages you need.'],
        ['Can I use my existing phone number?', 'Yes. Route calls from your existing line, or get a new number.'],
        ['What happens when a caller needs a person?', 'The agent transfers the call to your team with the full transcript, so the caller does not have to repeat themselves.'],
        ['Can I listen to calls and read transcripts?', 'Yes. You get recordings, transcripts and summaries in both languages. Tell callers that the call is recorded.'],
        ['How do I keep agents from saying the wrong thing?', 'Set the topics, actions and amounts an agent may handle. Anything outside them is blocked or goes to a person. Read real transcripts in the first weeks and adjust.'],
        ['How is Mansa Voice Agents priced?', 'Mansa Voice Agents is part of the Enterprise plan. Contact sales with your call volume and languages for a price.'],
      ],
    },
    { kind: 'cta', photo: 'meadow', title: 'Get started with Mansa Voice Agents', actions: [{ label: 'Build an agent', href: LINKS.console }, { label: 'Talk to sales', href: LINKS.sales }] },
  ],
};

export const CALLS = {
  list: [['Order status', 'Hausa · 02:14'], ['Book appointment', 'Yoruba · 00:48'], ['Payment reminder', 'Swahili · 01:05'], ['Delivery change', 'Pidgin · 05:31'], ['Store hours', 'Igbo · 00:22']] as [string, string][],
  notes: [['phone', 'Incoming call', 'Caller speaks Hausa'], ['calendar', 'Booking confirmed', 'SMS sent in Yoruba'], ['users', 'Handed to a person', 'Full transcript attached']] as [IconName, string, string][],
};

/* ---------- Plugins ---------- */
export type Plugin = { icon: IconName; name: string; kind: 'Plugin' | 'Connector'; by: string; topic: string; text: string; soon?: boolean };
export const PLUGIN_TOPICS = ['Research and facts', 'News', 'Learning', 'Productivity', 'Communication', 'Developer tools'];
export const PLUGINS: Plugin[] = [
  { icon: 'search', name: 'Fact check', kind: 'Plugin', by: 'Built by Mansa', topic: 'Research and facts', text: 'Checks claims against live web evidence and shows sources.' },
  { icon: 'globe', name: 'Local news', kind: 'Plugin', by: 'Built by Mansa', topic: 'News', text: 'Brings in recent local news so answers reflect your area.' },
  { icon: 'cap', name: 'Study', kind: 'Plugin', by: 'Built by Mansa', topic: 'Learning', text: 'Turns your notes into explanations and practice questions.' },
  { icon: 'mail', name: 'Email', kind: 'Connector', by: 'Mansa Agent', topic: 'Communication', text: 'Read, search, summarize and draft replies to your email.' },
  { icon: 'calendar', name: 'Calendar', kind: 'Connector', by: 'Mansa Agent', topic: 'Productivity', text: 'Check your schedule, find time and book meetings.' },
  { icon: 'file', name: 'Documents and Drive', kind: 'Connector', by: 'Mansa Agent', topic: 'Productivity', text: 'Work with your documents, sheets and shared files.' },
  { icon: 'branch', name: 'GitHub', kind: 'Connector', by: 'Mansa Agent', topic: 'Developer tools', text: 'Review repositories, issues and pull requests.' },
  { icon: 'search', name: 'Web research', kind: 'Connector', by: 'Mansa Agent', topic: 'Research and facts', text: 'Search the web and read pages and PDFs for you.' },
  { icon: 'clock', name: 'Automations', kind: 'Connector', by: 'Mansa Agent', topic: 'Productivity', text: 'Run recurring tasks on a schedule, even when the app is closed.' },
  { icon: 'chart', name: 'Market prices', kind: 'Plugin', by: 'Coming soon', topic: 'News', text: 'Daily prices from local markets, right in the chat.', soon: true },
  { icon: 'sun', name: 'Weather and farming', kind: 'Plugin', by: 'Coming soon', topic: 'News', text: 'Forecasts and planting advice for your area.', soon: true },
  { icon: 'book', name: 'Exam prep', kind: 'Plugin', by: 'Coming soon', topic: 'Learning', text: 'Past questions and practice tests by subject.', soon: true },
];
