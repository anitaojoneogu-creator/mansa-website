import { LANGUAGE_COUNT } from './site';

// What search engines and link previews show for a page. None of it appears on the page itself.
// A page's own title and description are used unless it's listed here.
// Titles: under 60 characters, the words people search for first. " | Mansa" is added when the title doesn't name Mansa and there is room.
// Descriptions: 110 to 160 characters, made only from what the page says.

const LANGS = `${LANGUAGE_COUNT} African languages`;

export const SEO: Record<string, { title?: string; description?: string }> = {
  '/': {
    title: `Mansa | AI for ${LANGS} and accents`,
    description: `Chat, translate, transcribe and speak in ${LANGS} and accents, including Yoruba, Hausa, Igbo, Swahili and Pidgin. Built by African Languages Lab.`,
  },

  // Products
  '/products': { title: 'African language AI: chat, translate, transcribe' },
  '/products/mansa-ai': {
    title: 'Mansa Chat: AI chat assistant for African languages',
    description: 'Chat in your language with Mansa Chat. Ask in Yoruba, Hausa, Swahili or Pidgin, then translate, transcribe and listen, all in one conversation.',
  },
  '/products/mansa-agent': {
    title: 'Mansa Agent: an AI agent that works in your language',
    description: 'A digital worker that speaks your language and uses the same tools you do. Mansa Agent researches, plans and acts across email, calendar and documents.',
  },
  '/products/interpret': { title: 'Mansa Interpret: live interpreting in African languages' },
  '/products/translate': {
    title: 'Mansa Translate: translate African languages',
    description: `Translate text, documents and conversations in ${LANGS} and accents, keeping meaning, tone and cultural context.`,
  },
  '/products/transcribe': {
    title: 'Mansa Transcribe: speech to text for African languages',
    description: `Upload audio and get clear, readable text in seconds, in ${LANGS} and accents, including recordings where people switch languages.`,
  },
  '/products/text-to-speech': { title: 'Mansa TTS: text to speech in natural African voices' },
  '/products/voice-agents': {
    title: 'Mansa Voice Agents: AI phone agents in local languages',
    description: 'AI phone agents that speak your customers’ languages, day and night. They reply in the caller’s language, handle routine calls and hand off to a person.',
  },
  '/products/plugins': {
    title: 'Plugins and connectors for Mansa',
    description: 'Bring the tools and sources you already use into every Mansa conversation: email, calendar, documents, GitHub, web research, fact checking and more.',
  },
  '/products/mansa-nano': {
    title: 'Mansa Nano: a smaller, faster Mansa for phones',
    description: 'A smaller, faster Mansa for phones, low bandwidth and quick everyday tasks. Coming soon.',
  },
  '/capabilities/language-mixing': { title: 'Language mixing: chat in English and African languages' },
  '/capabilities/reply-language': { title: 'Reply language: answers in the language you choose' },
  '/capabilities/answer-modes': { title: 'Answer modes: quick, balanced or thorough' },
  '/capabilities/file-and-image-upload': { title: 'Ask about files and images in your language' },

  // Enterprise and pricing
  '/enterprise': { title: 'Mansa for organizations: AI in African languages' },
  '/enterprise/api': { title: 'Mansa API: build African languages into your product' },
  '/enterprise/teams': { title: 'Mansa for Teams: your whole team, in every language' },
  '/enterprise/mansa-for-enterprise': { title: 'Mansa for Enterprise: work in every language you serve' },
  '/enterprise/customers': {
    title: 'Customer stories: teams across Africa using Mansa',
    description: 'How teams across Africa use Mansa to serve people in the languages they speak, from banks and telecoms to clinics, schools, farms and logistics.',
  },
  '/enterprise/contact-sales': {
    title: 'Contact sales',
    description: 'Tell us how you want to use Mansa and we will help you choose the right setup, from Mansa for Teams and Enterprise to Mansa Voice Agents and the API.',
  },
  '/pricing': { title: 'Mansa pricing: free and paid plans' },
  '/pricing/enterprise': { title: 'Mansa pricing for Teams and Enterprise' },
  '/pricing/api': { title: 'Mansa API pricing: pay for what you use' },

  // Industries and use cases
  '/industries/fintech-and-banking': {
    title: 'AI for banking in African languages',
    description: 'Help customers understand their accounts, loans and payments in Hausa, Yoruba, Swahili and more, by chat, by phone and in branch.',
  },
  '/industries/healthcare': { title: 'Healthcare AI that speaks your patients’ languages' },
  '/industries/government-and-legal': { title: 'AI for public services and legal teams in Africa' },
  '/industries/education': { title: 'AI for schools: teach in the languages students think in' },
  '/industries/agriculture': { title: 'Farm advice by voice and text in African languages' },
  '/industries/telecoms': { title: 'AI customer care for telecoms in African languages' },
  '/industries/nonprofits': { title: 'AI for nonprofits: reach every community in its language' },
  '/use-cases/support': {
    title: 'AI customer support in African languages',
    description: 'Build support agents that understand Hausa, Yoruba, Swahili, Pidgin and more, answer from your help center and act in the tools your team uses.',
  },
  '/use-cases/localization': { title: 'Localization for African markets and languages' },
  '/use-cases/research': { title: 'Transcribe and translate research interviews' },
  '/use-cases/development': { title: 'Build apps that speak African languages' },
  '/use-cases/education': { title: 'AI for learning in African languages' },
  '/use-cases/operations': { title: 'Run operations across every language with AI' },

  // Resources
  '/resources/blog': {
    title: 'Blog: research and ideas on African language AI',
    description: 'Research, product news and ideas from African Languages Lab, on speech recognition, translation, language mixing and AI for African languages.',
  },
  '/resources/news': {
    title: 'News and announcements',
    description: 'The latest from Mansa and African Languages Lab: the launch of Mansa, the launch video and press coverage, including TechCabal.',
  },
  '/resources/guides': { title: 'Mansa guides and research' },
  '/resources/tutorials': { title: 'Mansa video tutorials' },
  '/resources/events': {
    title: 'Mansa events, workshops and recordings',
    description: 'Live workshops, recordings and short videos to help you get more from Mansa, from your first chat to automations and the Mansa API.',
  },
  '/resources/community': { title: 'Community: building AI for Africa, together' },
  '/resources/leaderboard': { title: 'African language AI leaderboard' },
  '/resources/supported-languages': { title: `Supported languages: ${LANGS} and accents` },
  '/resources/use-cases': {
    title: 'Use cases: what people do with Mansa',
    description: 'See how people solve real African-language problems with Mansa, in customer support, localization, research, development, education and operations.',
  },

  // Articles, stories and events
  '/resources/news/mansa-launches': { title: 'African Languages Lab launches Mansa, AI built for Africa' },
  '/resources/news/launch-video': { title: 'Watch the Mansa launch video' },
  '/resources/blog/following-code-switching': { title: 'How Mansa follows code-switching in real conversations' },
  '/resources/blog/measuring-accuracy': {
    title: `How we measure accuracy across ${LANGS}`,
    description: `Automatic scores tell part of the story. Native speakers tell the rest. How African Languages Lab tests Mansa across ${LANGS}.`,
  },
  '/resources/blog/why-african-languages': { title: 'Why African languages need their own AI' },
  '/resources/blog/hausa-phone-agent': {
    description: 'Build a phone agent that answers order questions in Hausa, switches to English or Pidgin with the caller and hands off to a person, step by step.',
  },
  '/resources/blog/mansa-agent-connectors': {
    description: 'Mansa Agent now works with your email, calendar, documents and GitHub. Hand off research and routine work, and approve what goes out.',
  },
  '/resources/blog/reply-language': {
    description: 'Ask in one language, read the answer in another. How Reply in Auto works in Mansa, and how to choose the language Mansa answers in.',
  },
  '/resources/blog/five-ways-clinics-use-mansa': {
    description: 'Five ways health teams use Mansa Interpret and Mansa Transcribe to talk with patients in their own language, from the bedside to consultation notes.',
  },
  '/resources/guides/mansa-api': {
    title: 'Building with the Mansa API: a developer guide',
    description: 'The Mansa API gives you Chat, Translate, Transcribe and TTS endpoints. Make your first request, pick an endpoint and go to production.',
  },
  '/resources/guides/transcribing-recordings': {
    description: 'Turn interviews and field recordings in African languages into text you can read, search and share. Get consent, upload, clean up and translate.',
  },
  '/resources/guides/mansa-agent': {
    description: 'Connect your tools, give Mansa Agent a clear goal, run tasks on a schedule and approve what goes out. A practical guide to handing work to the agent.',
  },
  '/resources/guides/translating-documents': {
    description: 'Translate contracts, notices and long documents with Mansa Translate, keeping tone, meaning and layout. Add context, or send many files at once.',
  },
  '/enterprise/customers/nile-learning': { title: 'How Nile Learning gives students homework help in Swahili' },
  '/resources/events/building-with-the-mansa-api': { title: 'Building with the Mansa API: workshop recording' },
  '/resources/events/getting-started-with-mansa': {
    description: 'A live, hands-on introduction to Mansa: set up an account, try Mansa Chat in your language, translate a document and make a voice note.',
  },
  '/resources/events/reply-in-auto': {
    description: 'A short video on how Mansa picks the reply language when you mix languages, and how to choose the language it answers in.',
  },
  '/resources/events/your-first-automation': {
    description: 'A short video: turn a weekly task into a Mansa Agent automation in a few steps, set the schedule and review what it did.',
  },
};
