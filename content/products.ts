import type { IconName } from '@/components/ui';
import type { Block } from './types';

export type Product = {
  id: string;
  name: string; // used inside product screens
  short: string; // used in tabs and lists
  icon: IconName;
  href: string;
  cta: string;
  line: string; // "Built with Mansa"
  api?: string; // "Platform highlights"
  step?: string; // "Every way to work"
  badge?: string; // a small line under the app's title bar. Mansa AI shows it as the reply mode
  live?: boolean;
  screen: Block[];
  phone?: Block[]; // only when the phone shows something different from the screen
  film?: { image: string; place: string; title: string; text: string }; // "See it in action"
  demo?: { // beside the film in the hero
    status: string;
    signal: [string, string];
    facts: [string, string, string, string];
    rows: { who: string; text: string; lang?: string }[];
  };
};

// The words come from the Figma product pages. A native speaker should check every phrase before launch.
export const PRODUCTS: Product[] = [
  {
    id: 'ai', name: 'Mansa AI', short: 'Mansa AI', icon: 'chat', href: '/products/mansa-ai', cta: 'Try Mansa AI',
    line: 'Ask, write and learn in African languages.',
    api: 'Ask, write and reason in African languages.',
    step: 'Answers, writing and learning in your language.',
    badge: 'Reply in Auto',
    screen: [
      { kind: 'bubble', side: 'out', text: 'Abeg, explain wetin inflation mean for my small shop.', lang: 'pcm' },
      { kind: 'bubble', side: 'in', label: 'Mansa AI · Pidgin', text: 'Inflation mean say prices dey go up over time. For your shop, e mean say you go need more money to buy the same stock, so check your prices every month.', lang: 'pcm' },
    ],
    phone: [
      { kind: 'bubble', side: 'out', text: 'Báwo ni mo ṣe lè kọ lẹ́tà ìkíni?', lang: 'yo' },
      { kind: 'bubble', side: 'in', text: 'Ẹ kú àbọ̀! Here is a warm greeting letter in Yoruba you can send today.', lang: 'yo' },
      { kind: 'bubble', side: 'out', text: 'Make it shorter please' },
      { kind: 'bubble', side: 'in', text: 'Of course. Ẹ kú àbọ̀ o, inú wa dùn láti rí yín.', lang: 'yo' },
    ],
    film: { image: '/img/scene-ai.webp', place: 'Lagos, Nigeria', title: 'Ask in Pidgin', text: 'A shop owner asks a question and gets the answer in the same language.' },
    demo: {
      status: 'Matching the reply language', signal: ['Pidgin', 'English'],
      facts: ['Pidgin, mixed with English', 'Typed question', 'Replies the way you asked', 'Suggest a follow-up'],
      rows: [
        { who: 'Swahili', text: 'Habari! Ninaweza kukusaidia kuandika barua ya kazi.', lang: 'sw' },
        { who: 'Igbo', text: 'Ndewo! Kedu ka m ga-esi nyere gị aka taa?', lang: 'ig' },
        { who: 'Mansa', text: 'The same chat works in any of them.' },
      ],
    },
  },
  {
    id: 'agent', name: 'Mansa Agent', short: 'Mansa Agent', icon: 'bot', href: '/products/mansa-agent', cta: 'Try Mansa Agent',
    line: 'Research, email, calendar and automations.',
    badge: 'Running',
    screen: [
      { kind: 'task', text: 'Weekly sales report', note: 'Every Monday at 8:00 AM' },
      { kind: 'check', text: 'Read 42 orders from the sales sheet' },
      { kind: 'check', text: 'Compared them with last week' },
      { kind: 'check', text: 'Drafted the summary in English and Yoruba' },
    ],
  },
  {
    id: 'interpret', name: 'Mansa Interpret', short: 'Interpret', icon: 'mic', href: '/products/interpret', cta: 'Try Interpret',
    line: 'Two people, two languages, out loud.',
    api: 'Real-time, out-loud interpretation between two people.',
    step: 'Talk across languages, out loud.',
    screen: [{
      kind: 'cards',
      top: { label: 'Speak', language: 'Hausa', text: 'Yaushe ne zan dawo asibiti?', next: 'Ka dawo bayan makonni biyu.', lang: 'ha', mic: true },
      bottom: { label: 'Translation', language: 'English', text: 'When should I come back to the clinic?', next: 'Come back in two weeks.' },
    }],
    phone: [{ kind: 'face', top: { language: 'Hausa', text: 'Yaushe ne zan dawo asibiti?', lang: 'ha' }, bottom: { language: 'English', text: 'When should I come back to the clinic?' } }],
    film: { image: '/img/scene-interpret.webp', place: 'Kano, Nigeria', title: 'Language mixing', text: 'One conversation moving naturally between Hausa and English.' },
  },
  {
    id: 'translate', name: 'Mansa Translate', short: 'Translate', icon: 'translate', href: '/products/translate', cta: 'Try Translate',
    line: 'Meaning, tone and context carried across.',
    api: 'Context-aware translation between African languages and English.',
    step: 'Meaning and tone carried across.',
    screen: [
      {
        kind: 'cards',
        top: { label: 'From', language: 'English', file: ['supply_contract.pdf', '14 pages'], text: '4.2 Payment is due within 30 days of delivery. Late payments attract a 2% monthly charge.' },
        bottom: { label: 'To', language: 'Hausa', text: '4.2 Za a biya kuɗi cikin kwanaki 30 bayan isarwa. Jinkirin biya yana jawo ƙarin kashi 2% a wata.', lang: 'ha' },
      },
    ],
    film: { image: '/img/scene-translate.webp', place: 'Kano, Nigeria', title: 'A contract in two languages', text: 'Fourteen pages from English to Hausa, ready for both sides to read.' },
    demo: {
      status: 'Translating a document', signal: ['English', 'Hausa'],
      facts: ['English to Hausa', 'PDF, 14 pages', 'Keeps meaning and tone', 'Check the finished file'],
      rows: [
        { who: 'English', text: 'Payment is due within 30 days of delivery.' },
        { who: 'Hausa', text: 'Za a biya kuɗi cikin kwanaki 30 bayan isarwa.', lang: 'ha' },
        { who: 'Mansa', text: 'Clause 4.2 is translated.' },
      ],
    },
  },
  {
    id: 'transcribe', name: 'Mansa Transcribe', short: 'Transcribe', icon: 'wave', href: '/products/transcribe', cta: 'Try Transcribe',
    line: 'Recordings and live speech turned into text.',
    api: 'Accurate text from recordings and live speech.',
    step: 'Speech turned into searchable text.',
    screen: [{
      kind: 'cards',
      top: { label: 'Record', language: 'Swahili', audio: '1:24', button: 'Transcribe' },
      bottom: {
        label: 'Transcript', lang: 'sw',
        lines: [
          { at: '00:12', text: 'Tuanze na ripoti ya mauzo ya wiki hii.' },
          { at: '00:18', text: 'Mauzo yamepanda kwa asilimia nane.' },
          { at: '00:25', text: 'Tawi la Mombasa limefanya vizuri zaidi.' },
        ],
      },
    }],
    film: { image: '/img/scene-transcribe.webp', place: 'Mombasa, Kenya', title: 'From recording to text', text: 'A sales meeting in Swahili, ready to copy or translate.' },
    demo: {
      status: 'Listening to a recording', signal: ['Swahili', 'Text'],
      facts: ['Swahili speech', 'Uploaded audio, 1:24', 'Adds a time to every line', 'Copy or translate the text'],
      rows: [
        { who: '00:12', text: 'Tuanze na ripoti ya mauzo ya wiki hii.', lang: 'sw' },
        { who: '00:18', text: 'Mauzo yamepanda kwa asilimia nane.', lang: 'sw' },
        { who: 'Mansa', text: 'The next line is on its way.' },
      ],
    },
  },
  {
    id: 'speech', name: 'Mansa Text to Speech', short: 'Text to Speech', icon: 'speaker', href: '/products/text-to-speech', cta: 'Try Text to Speech',
    line: 'Natural voices in the listener’s language.',
    api: 'Natural voices that speak the listener’s language.',
    step: 'Words read aloud in local voices.',
    screen: [{
      kind: 'cards',
      top: { label: 'Text', language: 'Yoruba', text: 'Ẹ káàárọ̀! Ẹ kú àbọ̀ sí ìpàdé wa lónìí. A ó bẹ̀rẹ̀ ní agogo mẹ́wàá ààrọ̀.', lang: 'yo', note: 'Good morning! Welcome to today’s meeting. We will start at ten o’clock.' },
      bottom: { label: 'Audio', audio: '0:08' },
    }],
    film: { image: '/img/scene-speech.webp', place: 'Lagos, Nigeria', title: 'Read aloud, naturally', text: 'A meeting notice in Yoruba, in a Lagos accent.' },
    demo: {
      status: 'Generating a voice', signal: ['Text', 'Yoruba'],
      facts: ['Yoruba text', 'Typed message', 'Keeps the tone marks', 'Save it as a voice note'],
      rows: [
        { who: 'Yoruba', text: 'Ẹ kú àbọ̀ sí ìpàdé wa lónìí.', lang: 'yo' },
        { who: 'English', text: 'Welcome to today’s meeting.' },
        { who: 'Mansa', text: 'Reading it in a Lagos accent.' },
      ],
    },
  },
  {
    id: 'voice', name: 'Mansa Voice Agents', short: 'Voice Agents', icon: 'globe', href: '/products/voice-agents', cta: 'Try Voice Agents',
    line: 'Phone and voice assistants that answer in local languages.',
    api: 'Phone and voice assistants that answer in local languages.',
    step: 'Calls answered in the caller’s language.',
    badge: 'On call · 02:14', live: true,
    screen: [
      { kind: 'bubble', side: 'in', label: 'Caller', text: 'Ina so in san inda odata take.', lang: 'ha', note: 'Where is my order?' },
      { kind: 'bubble', side: 'out', label: 'Agent', text: 'Odarku tana hanya, za ta isa gobe da safe.', lang: 'ha', note: 'Your order is on the way and will arrive tomorrow morning.' },
      { kind: 'bubble', side: 'in', label: 'Caller', text: 'Na gode sosai.', lang: 'ha', note: 'Thank you very much.' },
    ],
    film: { image: '/img/scene-voice.webp', place: 'Kano, Nigeria', title: 'A call answered in Hausa', text: 'A customer asks about an order and hears the answer in their own language.' },
    demo: {
      status: 'Answering a phone call', signal: ['Caller', 'Hausa'],
      facts: ['Hausa, by phone', 'Incoming call', 'Replies in the same language', 'Hand over to a person'],
      rows: [
        { who: 'Caller', text: 'Ina so in san inda odata take.', lang: 'ha' },
        { who: 'Agent', text: 'Odarku tana hanya, za ta isa gobe da safe.', lang: 'ha' },
        { who: 'Mansa', text: 'Order found. Reply sent in Hausa.' },
      ],
    },
  },
];

/** What the app writes in its title bar. */
export const appTitle = ({ id, name, short }: Product) => ({ translate: short, transcribe: short, speech: 'Mansa TTS' })[id] ?? name;

const pick = (ids: string[]) => ids.map((id) => PRODUCTS.find((p) => p.id === id)!);
type With<K extends keyof Product> = Product & Required<Pick<Product, K>>;
export const DEMOS = pick(['ai', 'interpret', 'translate', 'transcribe', 'speech', 'voice']);
export const FILMS = pick(['interpret', 'ai', 'translate', 'transcribe', 'speech', 'voice']) as With<'film'>[];

export const INDUSTRIES = [
  { id: 'support', label: 'Customer support', title: 'Support in every language', text: 'Resolve queries, power chatbots and assist customers in real time across African languages.', cta: 'Explore support', href: '/use-cases/support' },
  { id: 'health', label: 'Healthcare', title: 'Healthcare that speaks your patients’ languages', text: 'Talk with patients, take notes and share health information in the language they know best.', cta: 'Explore healthcare', href: '/industries/healthcare' },
  { id: 'banking', label: 'Voice banking', title: 'Banking in the languages customers speak', text: 'Help customers understand their accounts, loans and payments by chat, by phone and in branch.', cta: 'Explore banking', href: '/industries/fintech-and-banking' },
  { id: 'government', label: 'Government and legal', title: 'Public services every citizen can follow', text: 'Help citizens understand forms, rights and services, and help legal teams work across languages.', cta: 'Explore government', href: '/industries/government-and-legal' },
  { id: 'education', label: 'Education and agriculture', title: 'Lessons and farm advice in local languages', text: 'Help students practice in the language they think in, and reach farmers with weather, market and crop advice.', cta: 'Explore education', href: '/industries/education' },
];
