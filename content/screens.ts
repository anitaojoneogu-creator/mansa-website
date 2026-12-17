import { PRODUCTS } from './products';
import { LANGUAGE_COUNT } from './site';
import type { Block, Card, ScreenData } from './types';

// Every product screen used on the inner pages, by name. All of them are examples, not live data.
// A native speaker should check every phrase before launch.
const product = (id: string): ScreenData => {
  const p = PRODUCTS.find((x) => x.id === id)!;
  return { title: p.name, badge: p.badge, live: p.live, blocks: p.screen };
};
const withButtons = (screen: ScreenData, ...items: string[]): ScreenData => ({ ...screen, blocks: [...screen.blocks, { kind: 'buttons', items }] });

type Turn = { who: string; text: string; lang?: string; note?: string; noteLang?: string };
const said = (side: 'in' | 'out', { who, ...rest }: Turn): Block => ({ kind: 'bubble', side, label: who, ...rest });
const talk = (title: string, badge: string, theirs: Turn, ours: Turn): ScreenData => ({ title, badge, blocks: [said('in', theirs), said('out', ours)] });
/** Mansa Interpret: they speak and it is translated, then the reply is translated back. */
const interpret = ([from, theirs, replyForThem]: [string, string, string], lang: string, theirsInEnglish: string, reply: string): ScreenData => ({
  title: 'Mansa Interpret',
  blocks: [{ kind: 'cards', top: { label: 'Speak', language: from, text: theirs, next: replyForThem, lang, mic: true }, bottom: { label: 'Translation', language: 'English', text: theirsInEnglish, next: reply } }],
});
const translate = (top: Omit<Card, 'label'>, bottom: Omit<Card, 'label'>): ScreenData => ({ title: 'Mansa Translate', blocks: [{ kind: 'cards', top: { label: 'From', ...top }, bottom: { label: 'To', ...bottom } }] });
const transcribe = (top: Omit<Card, 'label'>, bottom: Omit<Card, 'label'>): ScreenData => ({ title: 'Mansa Transcribe', blocks: [{ kind: 'cards', top: { label: 'Record', button: 'Transcribe', ...top }, bottom: { label: 'Transcript', ...bottom } }] });
const report = (title: string, items: [string, string][]): ScreenData => ({ title, blocks: [{ kind: 'facts', items }] });
const code = (title: string, text: string): ScreenData => ({ title, look: 'code', blocks: [{ kind: 'code', text }] });

export const SCREENS: Record<string, ScreenData> = {
  ai: product('ai'),
  agent: withButtons(product('agent'), 'Review and send', 'Edit'),
  interpret: product('interpret'),
  translate: product('translate'),
  transcribe: withButtons(product('transcribe'), 'Copy', 'Translate'),
  speech: product('speech'),
  voice: product('voice'),

  swahili: {
    title: 'Mansa Chat', badge: 'Swahili',
    blocks: [
      { kind: 'bubble', side: 'out', text: 'Nisaidie: je, 1/2 ni kubwa kuliko 1/3?', lang: 'sw' },
      { kind: 'bubble', side: 'in', label: 'Mansa Chat', text: 'Ndiyo. Ukigawa mkate kwa watu wawili, kila mmoja anapata kipande kikubwa kuliko ukigawa kwa watu watatu.', lang: 'sw' },
    ],
  },
  loan: {
    title: 'Mansa Chat', badge: 'Pidgin',
    blocks: [
      { kind: 'bubble', side: 'out', text: 'How much I go pay every month if I borrow ₦500,000 for 12 months?', lang: 'pcm' },
      { kind: 'bubble', side: 'in', label: 'Mansa Chat', text: 'For 2% every month, you go pay about ₦47,280 each month. Total na ₦567,360 for the 12 months.', lang: 'pcm' },
    ],
  },
  discharge: translate(
    { language: 'English', text: 'Take one tablet twice a day after meals. Come back to the clinic in two weeks.' },
    { language: 'Hausa', text: 'Sha ƙwaya ɗaya sau biyu a rana bayan cin abinci. Ka dawo asibiti bayan makonni biyu.', lang: 'ha' },
  ),
  field: transcribe(
    { language: 'Hausa', audio: '1:24' },
    { text: 'Shekarar nan ruwan sama ya zo a makare.', lang: 'ha', note: 'This year the rains came late. 3 of 5 farmers reported late rains. Most plan to plant maize two weeks later.' },
  ),
  code: code('POST /v1/translate', `curl https://api.mymansa.ai/v1/translate \\
  -H "Authorization: Bearer $MANSA_API_KEY" \\
  -d '{"text": "Welcome to our store",
       "target": "yo"}'

{
  "translation": "Ẹ kú àbọ̀ sí ilé ìtajà wa",
  "language": "yo"
}`),
  news: {
    title: 'Now available', look: 'news',
    blocks: [
      { kind: 'task', text: `Mansa is live in ${LANGUAGE_COUNT} African languages and accents`, note: '' },
      { kind: 'tags', items: ['Chat', 'Agent', 'Translate', 'Transcribe', 'TTS', 'Interpret'] },
    ],
  },
  errors: { title: 'Word error rate · Yoruba', badge: 'Lower is better', blocks: [{ kind: 'bars', items: [['Mansa AI', 14.1], ['GPT', 27.5], ['Gemini', 30.2], ['Claude', 35.8]] }] },
  balance: {
    title: 'Mansa Voice Agents', badge: 'On call · 02:14', live: true,
    blocks: [
      { kind: 'bubble', side: 'in', label: 'Customer', text: 'Ina son in duba ma’aunin asusuna.', lang: 'ha', note: 'I would like to check my account balance.' },
      { kind: 'bubble', side: 'out', label: 'Voice agent', text: 'Tabbas. Ma’aunin ku na yanzu shine ₦45,200.', lang: 'ha', note: 'Of course. Your current balance is ₦45,200.' },
      { kind: 'buttons', items: ['Hand off to a person'] },
    ],
  },

  review: {
    title: 'Native-speaker review', badge: 'Hausa, sample 14',
    blocks: [{ kind: 'rules', items: [
      { text: 'Meaning', note: 'Keeps every part of the message', status: 'Yes', state: 'good' },
      { text: 'Fluency', note: 'Reads the way people write', status: 'Yes', state: 'good' },
      { text: 'Tone', note: 'The greeting is too casual for an elder', status: 'Needs work', state: 'warn' },
    ] }],
  },
  tones: {
    title: 'Yoruba tones', badge: 'Same letters',
    blocks: [
      { kind: 'line', label: 'Husband', text: 'ọkọ', lang: 'yo' },
      { kind: 'line', label: 'Hoe', text: 'ọkọ́', lang: 'yo' },
      { kind: 'line', label: 'Vehicle', text: 'ọkọ̀', lang: 'yo' },
    ],
  },

  // Industries: one conversation and one report each
  agriculture: interpret(['Hausa', 'Tsutsotsi suna cin ganyen masara na.', 'Aiko da hoton ganyen, zan taimaka maka mu duba.'], 'ha', 'Worms are eating my maize leaves.', 'Send a photo of the leaves and I will help you check.'),
  education: talk('Mansa Chat', 'Yoruba and English',
    { who: 'Student · Yoruba', text: 'Kí ni photosynthesis túmọ̀ sí?', lang: 'yo', note: 'What does photosynthesis mean?' },
    { who: 'Mansa · English', text: 'It is how plants make food from sunlight, water and air.', note: 'Ọ̀nà tí ewéko fi ń ṣe oúnjẹ láti inú oòrùn ni.', noteLang: 'yo' }),
  banking: interpret(['Hausa', 'Ina so in san nawa ne ribar lamunina.', 'Bari in duba bayanan lamuninka yanzu.'], 'ha', 'I want to know how much interest is on my loan.', 'Let me check your loan details now.'),
  government: interpret(['Swahili', 'Nahitaji kubadilisha kitambulisho changu.', 'Tafadhali leta kitambulisho chako cha zamani na picha ya pasipoti.'], 'sw', 'I need to renew my ID card.', 'Please bring your old card and a passport photo.'),
  healthcare: interpret(['Swahili', 'Nina maumivu ya tumbo tangu jana usiku.', 'Je, maumivu ni makali au ya kawaida?'], 'sw', 'I have had stomach pain since last night.', 'Is the pain sharp or dull?'),
  nonprofits: interpret(['Swahili', 'Kisima kiko mbali sana na kijiji.', 'Asante. Tutashiriki hili na timu ya maji.'], 'sw', 'The well is very far from the village.', 'Thank you. We will share this with the water team.'),
  telecoms: talk('Agent assist', 'Pidgin and English',
    { who: 'Subscriber · Pidgin', text: 'My data don finish but I never use am.', lang: 'pcm', note: 'My data has run out but I did not use it.' },
    { who: 'Agent · English', text: 'Let me check your usage for today.', note: 'Make I check wetin you use today.', noteLang: 'pcm' }),
  'agriculture-report': report('Helpline summary · Kaduna', [['Calls this week', '1,248'], ['Languages', 'Hausa, English'], ['Top topics', 'Pests, rain, prices'], ['Voice notes sent', '312']]),
  'education-report': report('School summary · Ibadan', [['Lessons supported', '1,248'], ['Languages', 'Yoruba, English'], ['Top subjects', 'Science, maths, reading'], ['Parent letters sent', '312']]),
  'banking-report': report('Contact center summary · Lagos', [['Conversations this week', '1,248'], ['Languages', 'Pidgin, Yoruba, Hausa, English'], ['Top reasons', 'Transfers, card issues, loans'], ['Resolved without escalation', '312']]),
  'government-report': report('Service desk summary · Nairobi', [['Visits this week', '1,248'], ['Languages', 'Swahili, English, Kikuyu'], ['Top services', 'ID renewal, certificates, permits'], ['Follow-ups booked', '312']]),
  'healthcare-report': report('Community health report · Kano', [['Visits this month', '1,248'], ['Languages used', 'Hausa, English, Fulfulde'], ['Top reasons for visits', 'Fever, antenatal care, follow-ups'], ['Follow-ups booked', '312']]),
  'nonprofits-report': report('Feedback summary · Kisumu', [['Responses this month', '1,248'], ['Languages', 'Swahili, Luo, English'], ['Top themes', 'Water, health, schools'], ['Follow-ups planned', '312']]),
  'telecoms-report': report('Care summary · Lagos', [['Calls this week', '1,248'], ['Languages', 'Pidgin, Yoruba, Hausa, Igbo'], ['Top issues', 'Data, airtime, SIM'], ['Resolved by Voice Agents', '312']]),

  // Mansa Interpret
  typing: {
    title: 'Mansa Interpret',
    blocks: [{ kind: 'cards', top: { label: 'Type', language: 'English', text: 'Is there a later appointment on Friday?' }, bottom: { label: 'Translation', language: 'Swahili', text: 'Kuna miadi ya baadaye siku ya Ijumaa?', lang: 'sw' } }],
  },
  history: {
    title: 'History',
    blocks: [{ kind: 'rules', items: [
      { text: 'Savings account questions', note: 'English and Swahili', status: 'Today, 09:40' },
      { text: 'Pharmacy counter', note: 'English and Hausa', status: 'Yesterday' },
      { text: 'Delivery to Enugu', note: 'Igbo and English', status: 'Mon' },
      { text: 'Parent and teacher meeting', note: 'English and Yoruba', status: 'Sun' },
    ] }],
  },
  market: {
    title: 'Mansa Interpret', badge: 'Noise reduced',
    blocks: [{ kind: 'cards', top: { label: 'Speak', language: 'Twi', text: 'Saa ntoma yi bo yɛ sɛn?', lang: 'ak', mic: true }, bottom: { label: 'Translation', language: 'English', text: 'How much is this cloth?' } }],
  },
  headache: {
    title: 'Mansa Interpret',
    blocks: [{ kind: 'cards', top: { label: 'Speak', language: 'Hausa', text: 'Ina jin ciwon kai tun jiya da dare.', lang: 'ha', mic: true }, bottom: { label: 'Translation', language: 'English', text: 'I have had a headache since last night.' } }],
  },

  // Mansa Translate
  text: translate(
    { language: 'Nigerian Pidgin', text: 'Abeg, una fit deliver am before weekend?', lang: 'pcm' },
    { language: 'English', text: 'Please, can you deliver it before the weekend?' },
  ),
  lease: translate(
    { language: 'English', file: ['tenancy_agreement.docx', '12 pages'] },
    { language: 'Swahili', text: 'Mkataba huu unafanywa kati ya mwenye nyumba na mpangaji...', lang: 'sw', note: 'Page 9 of 12' },
  ),
  batch: {
    title: 'Batch translation', badge: '4 files',
    blocks: [{ kind: 'rules', items: [
      { text: 'product_strings.txt', note: 'Swahili', status: 'Done', state: 'good' },
      { text: 'faq_page.docx', note: 'Hausa', status: 'Done', state: 'good' },
      { text: 'price_list.docx', note: 'Yoruba', status: 'Working', state: 'warn' },
      { text: 'welcome_letter.docx', note: 'Amharic', status: 'Queued' },
    ] }],
  },
  'translate-api': code('POST /v1/translate', `{
  "text": "Welcome back",
  "source": "en",
  "target": "ha"
}

→ "Barka da dawowa"`),

  // Mansa Transcribe
  meeting: transcribe(
    { language: 'Hausa', audio: '42:10' },
    { text: 'Mun gama kashi na farko na aikin.', lang: 'ha', note: 'We have finished the first part of the work.' },
  ),
  heard: transcribe(
    { language: 'Auto-detect', audio: '0:14' },
    { language: 'Yoruba', text: 'Ẹ káàárọ̀, ẹ kú àbọ̀ sí ìpàdé wa lónìí.', lang: 'yo', note: 'Good morning, welcome to our meeting today.' },
  ),
  upload: transcribe(
    { language: 'Hausa', file: ['interview_kano.m4a', 'Up to 50 MB'] },
    { text: 'Mun gama kashi na farko na aikin.', lang: 'ha' },
  ),
  mixed: transcribe(
    { language: 'Auto-detect', audio: '0:09' },
    { language: 'Yoruba and English', text: 'Ẹ jọ̀ọ́, can we move the meeting to Monday? Ọjọ́ Ajé dára fún mi.', lang: 'yo', note: 'Please, can we move the meeting to Monday? Monday works for me.' },
  ),
  board: withButtons(transcribe(
    { language: 'Swahili', audio: '12:04' },
    { text: 'Tuanze na ripoti ya fedha ya robo ya tatu. Mapato yamepanda kwa asilimia kumi na mbili, na gharama zimebaki sawa. Timu ya mauzo imefungua ofisi mpya Mombasa mwezi huu.', lang: 'sw' },
  ), 'Copy', 'Translate', 'Mansa Chat'),

  // Mansa Voice Agents
  address: {
    title: 'Language detected', badge: 'Yoruba and English',
    blocks: [
      { kind: 'bubble', side: 'in', label: 'Caller', text: 'Mo fẹ́ change delivery address mi, please.', lang: 'yo' },
      { kind: 'bubble', side: 'out', label: 'Agent reply · Yoruba', text: 'Ó dáa. Kí ni àdírẹ́sì tuntun yín?', lang: 'yo' },
    ],
  },
  outcome: {
    title: 'Call outcome',
    blocks: [{ kind: 'rules', items: [
      { text: 'Identified caller', note: 'Phone number on file', status: 'Done', state: 'good' },
      { text: 'Booked appointment', note: 'Tue, 10:30 · Ikeja clinic', status: 'Done', state: 'good' },
      { text: 'Sent confirmation', note: 'SMS in Yoruba', status: 'Done', state: 'good' },
      { text: 'Logged to CRM', note: 'Ticket 4821', status: 'Done', state: 'good' },
    ] }],
  },
  rules: {
    title: 'Agent rules',
    blocks: [{ kind: 'rules', items: [
      { text: 'Check order status', status: 'Allowed', state: 'good' },
      { text: 'Change delivery address', status: 'Allowed', state: 'good' },
      { text: 'Issue refunds', status: 'Needs a person', state: 'warn' },
      { text: 'Share account balance', status: 'Blocked' },
      { text: 'Book appointments', status: 'Allowed', state: 'good' },
    ] }],
  },
  week: report('This week', [['Calls answered', '4,820'], ['Resolved without a person', '78%'], ['Average call length', '2m 14s'], ['Languages heard', 'Hausa, Yoruba, Pidgin, Igbo']]),

  // Mansa Chat
  mpesa: {
    title: 'Mansa Chat', badge: 'Swahili',
    blocks: [
      { kind: 'bubble', side: 'out', text: 'Eleza jinsi M-Pesa inavyofanya kazi', lang: 'sw' },
      { kind: 'bubble', side: 'in', label: 'Mansa · Swahili', text: 'M-Pesa ni huduma ya kutuma na kupokea pesa kwa simu. Unaweka pesa kwa wakala, kisha...', lang: 'sw' },
    ],
  },
  notice: {
    title: 'Mansa Chat', badge: 'Hausa',
    blocks: [
      { kind: 'file', text: 'shop_notice.pdf', note: '1 page' },
      { kind: 'bubble', side: 'out', text: 'Translate this notice into Hausa' },
      { kind: 'bubble', side: 'in', label: 'Mansa · Hausa', text: 'Sanarwa: Za a rufe shago ranar Juma’a domin gyara. Za mu sake buɗewa ranar Asabar da safe.', lang: 'ha' },
    ],
  },
  'voice-note': {
    title: 'Mansa Chat', badge: 'Pidgin',
    blocks: [
      { kind: 'wave', time: '0:21' },
      { kind: 'bubble', side: 'out', text: 'Transcribe this and reply in Pidgin' },
      { kind: 'bubble', side: 'in', label: 'Mansa · Transcript', text: '“Abeg, the order wey I send yesterday never land. Wetin dey happen?”', lang: 'pcm' },
    ],
  },
  enugu: {
    title: 'Mansa Interpret',
    blocks: [{ kind: 'cards', top: { label: 'Speak', language: 'Igbo', text: 'Ego ole ka ọ ga-efu iji ziga ya Enugu?', lang: 'ig', mic: true }, bottom: { label: 'Translation', language: 'English', text: 'How much will it cost to send it to Enugu?' } }],
  },
  feedback: {
    title: 'Customer feedback review · Q3',
    blocks: [
      { kind: 'task', text: 'Three themes from Yoruba and Pidgin reviews', note: 'From 1,240 rows in reviews_q3.csv' },
      { kind: 'table', head: ['Theme', 'What customers said'], rows: [['Delivery', 'Orders arrive a day late outside Lagos. Riders call in English only.'], ['Price', 'Bulk packs feel good value. Requests for weekly bulk offers.'], ['Taste', 'Third most mentioned.']] },
    ],
  },

  // Mansa Agent
  hunting: {
    title: 'Mansa Agent', badge: 'Running', live: true,
    blocks: [
      { kind: 'bubble', side: 'out', text: 'Find three snack suppliers in Lagos who deliver to Abuja. Compare bulk prices for plantain chips, then email each one for a quote in English and Yoruba.' },
      { kind: 'check', text: 'Searching supplier directories' },
      { kind: 'check', text: 'Reading 14 supplier pages' },
      { kind: 'check', text: 'Building the price table' },
      { kind: 'check', text: 'Drafting emails in English and Yoruba' },
      { kind: 'passage', text: 'Waiting for your approval before sending.' },
    ],
  },
  suppliers: {
    title: 'Plantain chips, bulk pricing', badge: 'Ready to send',
    blocks: [
      { kind: 'table', head: ['Supplier', 'Pack', 'Per carton', 'To Abuja'], rows: [['Supplier A', '24 × 100g', '₦48,500', '3 days'], ['Supplier B', '36 × 80g', '₦52,000', '2 days'], ['Supplier C', '20 × 150g', '₦46,800', '5 days']] },
      { kind: 'passage', text: '3 quote requests, in English and Yoruba', note: 'Prices pulled from three suppliers this morning.' },
      { kind: 'buttons', items: ['Review and send', 'Edit plan'] },
    ],
  },
  tasks: {
    title: 'Tasks', badge: 'In any language',
    blocks: [{ kind: 'rules', items: [
      { text: 'Compare snack supplier prices in Lagos', note: '2 files', status: 'Running', state: 'warn' },
      { text: 'Reply to 12 customer emails in Yoruba', note: '12 drafts', status: 'Needs approval', state: 'warn' },
      { text: 'Weekly market price summary, every Monday', note: '1 report', status: 'Scheduled' },
      { text: 'Book a call with the Kano distributor', note: 'Calendar', status: 'Done', state: 'good' },
      { text: 'Summarize the Swahili board minutes', note: '1 document', status: 'Done', state: 'good' },
      { text: 'Translate the price list into Hausa', note: '1 sheet', status: 'Done', state: 'good' },
    ] }],
  },
  tools: {
    title: 'Connected tools', badge: 'Mansa Agent',
    blocks: [{ kind: 'rules', items: [
      { text: 'Email', note: 'Read, draft and reply', status: 'Connected', state: 'good' },
      { text: 'Calendar', note: 'Find time and book meetings', status: 'Connected', state: 'good' },
      { text: 'Documents and Drive', note: 'Read documents and sheets', status: 'Connected', state: 'good' },
      { text: 'GitHub', note: 'Issues and pull requests', status: 'Connected', state: 'good' },
    ] }],
  },
  delivery: {
    title: 'Mansa Agent',
    blocks: [
      { kind: 'bubble', side: 'out', label: 'You', text: 'Why were Abuja deliveries late this week? Check the delivery sheet and the driver notes.' },
      { kind: 'bubble', side: 'in', label: 'Mansa Agent', text: 'On it. Reading the delivery sheet in Google Drive and the driver notes in Hausa and English.' },
      { kind: 'bubble', side: 'in', label: 'Mansa Agent', text: 'Found it: two vans were rerouted on Tuesday. Here is a short summary and a draft message for customers.' },
    ],
  },

  // Teams and enterprise
  'team-week': {
    title: 'This week with Mansa Agent', badge: '4 tasks',
    blocks: [{ kind: 'rules', items: [
      { text: 'Weekly sales summary in English and Yoruba', note: 'Automation, every Monday', status: 'Running', state: 'warn' },
      { text: 'Reply to Hausa support emails', note: '12 drafts ready to review', status: 'Review', state: 'warn' },
      { text: 'Translate the new price list into Swahili', note: 'Mansa Translate, document', status: 'Done', state: 'good' },
      { text: 'Transcribe the field interviews from Kano', note: 'Mansa Transcribe, 3 recordings', status: 'Done', state: 'good' },
    ] }],
  },
  brief: {
    title: 'Research brief', badge: 'Mansa Agent',
    blocks: [
      { kind: 'check', text: 'Compared five supplier price lists' },
      { kind: 'check', text: 'Read 12 local news pages' },
      { kind: 'check', text: 'Summarized risks in English and Yoruba' },
      { kind: 'table', head: ['Supplier', 'Price change', 'Risk'], rows: [['Adeola Mills, Ibadan', '+8%', 'Medium'], ['Northern Grains, Kano', '+14%', 'High'], ['Coastal Foods, Lagos', '+3%', 'Low'], ['Ashanti Agro, Kumasi', '+6%', 'Medium']] },
    ],
  },
  chat: code('request.sh', `curl https://api.mymansa.ai/v1/chat \\
  -H "Authorization: Bearer $MANSA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "mansa-ai",
    "messages": [{
      "role": "user",
      "content": "Summarize my order in Yoruba."
    }]
  }'`),
  contract: {
    title: 'Mansa Chat', badge: 'Reply in Hausa',
    blocks: [
      { kind: 'rules', items: [{ text: 'supply_contract.pdf', note: 'PDF, 12 pages' }, { text: 'market_prices.xlsx', note: 'Spreadsheet' }, { text: 'notice_photo.jpg', note: 'Image' }] },
      { kind: 'bubble', side: 'out', text: 'Summarize the contract in Hausa and list every payment date. Compare the prices with the market sheet.' },
      { kind: 'line', label: 'Dates', text: 'Payments are due on three days:' },
      { kind: 'tags', items: ['15 Jan', '15 Apr', '15 Jul'] },
    ],
  },

  // Capabilities
  budget: {
    title: 'Mansa Chat', badge: 'Thorough',
    blocks: [
      { kind: 'passage', label: '1. Money in', text: 'GHC 240 average daily sales × 25 days open = GHC 6,000.' },
      { kind: 'passage', label: '2. Money out', text: 'Ingredients, stall fee, gas and transport come to GHC 4,200.' },
      { kind: 'passage', label: '3. What is left', text: 'GHC 1,800. Keep GHC 300 aside each week before paying yourself.' },
      { kind: 'table', head: ['Item', 'Per month'], rows: [['Ingredients', 'GHC 2,800'], ['Stall fee', 'GHC 600'], ['Gas and transport', 'GHC 800']] },
    ],
  },
  'budget-balanced': {
    title: 'Mansa Chat', badge: 'Balanced',
    blocks: [
      { kind: 'passage', text: 'You bring in about GHC 6,000 a month and spend about GHC 4,200 on ingredients, the stall fee, gas and transport. That leaves GHC 1,800.' },
      { kind: 'passage', text: 'Keep GHC 300 aside each week before paying yourself.' },
    ],
  },
  'budget-quick': { title: 'Mansa Chat', badge: 'Quick', blocks: [{ kind: 'passage', text: 'Plan for about GHC 4,200 in costs a month, and keep GHC 300 aside each week.' }] },
  landlord: {
    title: 'Mansa Chat', badge: 'Reply in Auto',
    blocks: [
      { kind: 'bubble', side: 'out', text: 'Abeg help me write message to my landlord, tell am say the rent go late small this month.', lang: 'pcm' },
      { kind: 'check', text: 'Writing in Pidgin and English, matching the way you asked' },
    ],
  },
  'reply-hausa': {
    title: 'Mansa Chat', badge: 'Reply in Hausa',
    blocks: [
      { kind: 'bubble', side: 'out', text: 'Write it in English, but reply to me in Hausa.' },
      { kind: 'check', text: 'Replying in Hausa' },
    ],
  },
  order: {
    title: 'Mansa Chat', badge: 'Reply in Auto',
    blocks: [
      { kind: 'bubble', side: 'out', label: 'Pidgin and English', text: 'Abeg my order never reach. I don wait since Monday, wetin dey happen?', lang: 'pcm' },
      { kind: 'bubble', side: 'in', label: 'Pidgin and English', text: 'Sorry o! Your order dey on the way. E go reach you tomorrow before 12. We go send you the tracking link now.', lang: 'pcm' },
    ],
  },
  amina: {
    title: 'Mansa Chat', badge: 'Reply in English',
    blocks: [
      { kind: 'file', text: 'voice_note_amina.m4a', note: '1:12' },
      { kind: 'bubble', side: 'out', text: 'Summarize this for me in English.' },
      { kind: 'bubble', side: 'in', label: 'English', text: 'Amina says the delivery to Mombasa is delayed until Thursday. She needs you to confirm the new address by tonight.', note: 'Heard: Swahili and English' },
    ],
  },
  leaf: {
    title: 'Mansa Chat', badge: 'Reply in Auto',
    blocks: [
      { kind: 'bubble', side: 'out', text: 'Explain photosynthesis, but use Yoruba for the hard parts.' },
      { kind: 'bubble', side: 'in', label: 'English and Yoruba', text: 'Plants make their own food using sunlight. Ewé (the leaf) takes in light, water and air, and turns them into sugar. Ìyẹn ni oúnjẹ ọ̀gbìn.', lang: 'yo' },
    ],
  },
  stolen: {
    title: 'Mansa Chat', badge: 'Reply in Hausa',
    blocks: [
      { kind: 'bubble', side: 'out', label: 'English', text: 'What should I do first if my phone is stolen?' },
      { kind: 'bubble', side: 'in', label: 'Hausa', text: 'Da farko, kira bankinka domin a toshe katinka da manhajar banki.', lang: 'ha', note: 'First, call your bank so they can block your card and banking app.' },
    ],
  },
  water: {
    title: 'Mansa Chat', badge: 'Reply in Swahili',
    blocks: [
      { kind: 'bubble', side: 'out', label: 'English', text: 'Water will be off tomorrow from 10am to 2pm. Write the notice.' },
      { kind: 'bubble', side: 'in', label: 'Swahili', text: 'Tangazo: Maji yatakatika kesho kuanzia saa nne asubuhi hadi saa nane mchana. Tunaomba radhi kwa usumbufu.', lang: 'sw' },
    ],
  },
  morning: {
    title: 'Mansa Chat', badge: 'Reply in Igbo',
    blocks: [
      { kind: 'bubble', side: 'out', label: 'English', text: 'How do I greet someone in the morning?' },
      { kind: 'bubble', side: 'in', label: 'Igbo', text: 'Ụtụtụ ọma! Kedu ka ị mere?', lang: 'ig', note: 'Good morning! How are you?' },
    ],
  },
};
