import { LANGUAGE_COUNT, LINKS } from '../site';
import type { Example, Page } from '../types';

// The four capability pages. The Figma has the FAQ questions but not the answers. CONFIRM the answers about plans and privacy before launch.

const ALL = `${LANGUAGE_COUNT} African languages and accents`;
const TRY = { label: 'Try Mansa Chat', href: LINKS.app };
const crumbs = (name: string) => [{ label: 'Products', href: '/products' }, { label: 'Capabilities', href: '' }, { label: name, href: '' }];

export const DEPTHS: (Example & { name: string })[] = [
  { id: 'quick', name: 'Quick', tone: 'sand', title: 'Quick', text: '', tags: [], photo: 'market', prompt: 'Help me plan a monthly budget for a small food stall in Accra. Keep it short.', screen: 'budget-quick', point: 'Get the number and move on', detail: 'Quick mode gives a short, direct answer when you only need the fact or the next step.' },
  { id: 'balanced', name: 'Balanced', tone: 'olive', title: 'Balanced', text: '', tags: [], photo: 'market', prompt: 'Help me plan a monthly budget for a small food stall in Accra.', screen: 'budget-balanced', point: 'Enough detail to act on', detail: 'Balanced mode explains where the numbers come from without showing every step.' },
  { id: 'thorough', name: 'Thorough', tone: 'blush', title: 'Thorough', text: '', tags: [], photo: 'market', prompt: 'Help me plan a monthly budget for a small food stall in Accra. Show your working.', screen: 'budget', point: 'Plan a budget, step by step', detail: 'Thorough mode shows its working and lays out the numbers, so you can check each step before you act.' },
];

export const CAPABILITIES: Record<string, Page> = {
  'answer-modes': {
    title: 'Answer modes', description: 'Get a quick reply, a balanced answer or a thorough one. Switch modes any time in the same chat.', crumbs: crumbs('Answer modes'),
    sections: [
      { kind: 'hero', big: true, label: 'Answer modes', title: 'Choose how Mansa answers', text: 'Get a quick reply, a balanced answer or a thorough one. Switch modes any time in the same chat.', actions: [{ label: 'Try answer modes', href: LINKS.app }], media: { screen: 'budget-balanced', photo: 'savanna' } },
      { kind: 'custom', name: 'depth' },
      {
        kind: 'list', icon: 'spark', center: true, title: 'How it works',
        items: [
          { icon: 'sliders', title: 'Pick a mode in the composer', text: 'Choose Quick, Balanced or Thorough before you send, or leave it on Balanced.' },
          { icon: 'clock', title: 'Quick for everyday questions', text: 'Short, direct answers when you just need the fact or the next step.' },
          { icon: 'check', title: 'Balanced by default', text: 'A clear answer with enough detail to act on, for most questions.' },
          { icon: 'search', title: 'Thorough when it matters', text: 'Mansa takes longer, shows its working and checks the details.' },
          { icon: 'swap', title: 'Change it mid-conversation', text: 'Ask again in a different mode and keep the same chat and context.' },
        ],
      },
      {
        kind: 'features', tone: 'cream', icon: 'download', center: true, look: 'rule', title: 'Yours to keep and share',
        items: [
          { icon: 'copy', title: 'Copy it', text: 'Paste any answer into a message, a document or an email.' },
          { icon: 'speaker', title: 'Listen to it', text: 'Hear the answer read aloud in the language you chose.' },
          { icon: 'link', title: 'Share it', text: 'Send a link to the chat. It stays private until you share it.' },
        ],
      },
      { kind: 'quotes', stories: ['Kora Bank', 'Sahel Agro', 'Savanna Health'], title: 'From people who use Mansa every day' },
      {
        kind: 'faq',
        items: [
          ['What are answer modes?', 'Answer modes set how much detail Mansa gives you. Choose Quick, Balanced or Thorough in the composer, next to Reply in.'],
          ['What is the difference between Quick, Balanced and Thorough?', 'Quick gives a short, direct answer. Balanced adds enough detail to act on. Thorough takes longer, shows its working and checks the details.'],
          ['Which mode should I use?', 'Leave it on Balanced for most questions. Use Quick when you just need a fact, and Thorough for budgets, plans and anything you want to check step by step.'],
          ['Does Thorough take longer?', 'Yes. Mansa works through the problem before it answers, so expect to wait a little longer than with Quick or Balanced.'],
          ['Do answer modes work with every language?', `Yes. The mode changes how much detail you get, not the language. You can use each one across ${ALL}.`],
          ['Are answer modes included on the free plan?', 'Yes, you can use answer modes on the free plan, within its usage limits. The pricing page compares what each plan includes.'],
        ],
      },
    ],
  },
  'file-and-image-upload': {
    title: 'File and image upload', description: 'Attach a document, a photo or a spreadsheet in Mansa Chat or Mansa Agent and ask about it in your language.', crumbs: crumbs('File and image upload'),
    sections: [
      { kind: 'hero', big: true, label: 'File and image upload', title: 'Bring your files into the conversation', text: 'Attach a document, a photo or a spreadsheet in Mansa Chat or Mansa Agent and ask about it in your language. Summaries, translations and answers come back in the language you choose.', actions: [TRY, { label: 'See examples', href: '#examples' }], media: { screen: 'contract', photo: 'meadow' } },
      {
        kind: 'features', label: 'What you can bring', title: 'Documents, sheets and photos, in one chat', text: 'Works in Mansa Chat and Mansa Agent. Documents, spreadsheets and images up to 50 MB per file.', columns: 4, look: 'rule',
        items: [
          { icon: 'file', title: 'Documents', text: 'Letters, contracts, reports and forms. Ask for a summary, a translation or the key dates.' },
          { icon: 'sheet', title: 'Spreadsheets', text: 'Price lists, budgets and records. Ask what changed, what stands out or what to do next.' },
          { icon: 'image', title: 'Images', text: 'Photos of notices, receipts, labels or handwritten notes. Ask Mansa to read and explain them.' },
          { icon: 'book', title: 'Notes and text', text: 'Class notes, scripts and drafts. Ask for a clearer version, questions to study or a reply.' },
        ],
      },
      {
        kind: 'split', tone: 'cream', title: 'How it works',
        items: [
          { title: 'Attach', text: 'Add a file or photo up to 50 MB in Mansa Chat or Mansa Agent, from your phone or computer.' },
          { title: 'Ask in your language', text: 'Write or speak your question in any language you use, or mix two.' },
          { title: 'Pick the reply language', text: 'Reply in Auto answers in your language, or choose one for everyone reading.' },
          { title: 'Keep working', text: 'Translate the result, turn it into a voice note, or hand the task to Mansa Agent.' },
        ],
      },
      {
        kind: 'media', id: 'examples', label: 'Everyday uses', title: 'Made for the paperwork of daily life',
        items: [
          { title: 'Understand a letter from the clinic', text: 'Take a photo of the letter and ask what it says and what to do next, in Hausa.', media: { screen: 'discharge', photo: 'hands' } },
          { title: 'Make sense of a contract', text: 'Upload the document and ask for the payment terms, side by side in both languages.', media: { screen: 'translate', photo: 'night' } },
          { title: 'Study from your own notes', text: 'Share your class notes and ask for the hard parts to be explained in Yoruba.', media: { screen: 'leaf', photo: 'gourds' } },
        ],
      },
      {
        kind: 'faq',
        items: [
          ['What kinds of files can I upload?', 'Documents, spreadsheets, images and plain text. That covers most letters, contracts, price lists, forms, receipts and class notes.'],
          ['Is there a size limit?', 'Yes. Each file can be up to 50 MB.'],
          ['Can Mansa read handwriting and photos?', 'Yes. Take a clear, well-lit photo and Mansa can read printed text and most handwriting. Check names, numbers and doses against the original.'],
          ['Can I ask about a file in one language and get the answer in another?', 'Yes. Ask in any language you use, then choose the language you want back from the Reply in menu.'],
          ['Are my files kept private?', 'Your files are used to answer you, and you can delete them at any time. The privacy policy explains how they are stored.'],
          ['Can Mansa Agent work with my files?', 'Yes. Attach a file to a task and Mansa Agent can compare it, summarize it or use it to draft a message for you to approve.'],
        ],
      },
      { kind: 'cta', photo: 'hills', title: 'Bring your next file to Mansa', actions: [TRY, { label: 'See pricing', href: '/pricing' }] },
    ],
  },
  'language-mixing': {
    title: 'Language mixing', description: `Mix English with Yoruba, Pidgin, Swahili or any of ${ALL} in one message.`, crumbs: crumbs('Language mixing'),
    sections: [
      { kind: 'hero', big: true, label: 'Language mixing', title: 'Speak the way you actually speak', text: `Mix English with Yoruba, Pidgin, Swahili or any of ${ALL} in one message. Mansa understands every part and keeps up.`, actions: [TRY, { label: 'See examples', href: '#examples' }], media: { screen: 'landlord', photo: 'dusk' } },
      {
        kind: 'tiles',
        items: [
          { letter: 'Y', title: 'Yoruba + English', text: '“Ṣé you’ll be at the meeting?”', lang: 'yo' },
          { letter: 'P', title: 'Pidgin + English', text: '“I don dey come, give me five minutes.”', lang: 'pcm' },
          { letter: 'S', title: 'Swahili + English', text: '“Niko on the way, nitafika soon.”', lang: 'sw' },
          { letter: 'H', title: 'Hausa + English', text: '“Ina so in confirm order na.”', lang: 'ha' },
          { letter: 'I', title: 'Igbo + English', text: '“Biko send me the invoice.”', lang: 'ig' },
          { letter: 'T', title: 'Twi + English', text: '“Me pa wo kyɛw, call me later.”', lang: 'tw' },
          { letter: 'Z', title: 'Zulu + English', text: '“Sawubona, can we talk tomorrow?”', lang: 'zu' },
          { letter: 'A', title: 'Amharic + English', text: '“Selam, the report is ready.”', lang: 'am-Latn' },
        ],
      },
      {
        kind: 'list', icon: 'layers', center: true, title: 'How it works',
        items: [
          { icon: 'pen', title: 'Write how you talk', text: 'Type or speak in any mix of languages. There is no need to pick one first.' },
          { icon: 'search', title: 'Mansa reads every part', text: 'Each phrase is understood in its own language, so nothing gets lost in between.' },
          { icon: 'translate', title: 'Choose the reply language', text: 'Reply in Auto matches the way you wrote, or pick the language you want back.' },
          { icon: 'layers', title: 'Keep the context', text: 'Switch languages halfway through a chat and Mansa still remembers what came before.' },
        ],
      },
      {
        kind: 'examples', title: 'Start from an example', text: 'Browse conversations that mix languages, then make one your own.', actions: [TRY],
        items: [
          { id: 'customers', tone: 'sand', photo: 'market', title: 'Talk to customers the way they talk', text: 'Read and reply to messages that mix Pidgin, English and local languages, without rewriting them first.', tags: ['Support replies', 'Order updates', 'Reviews', 'Complaints'], prompt: 'Reply to this customer in the same mix of Pidgin and English they used. Keep it warm and short.', screen: 'order', point: 'Reply in the customer’s own mix', detail: 'Mansa answers in the same blend of languages, so the reply sounds like your team, not a template.' },
          { id: 'voice-notes', tone: 'blush', photo: 'evening', title: 'Voice notes, understood', text: 'Send a voice note that moves between languages and get a clear summary back.', tags: ['Voice notes', 'Calls', 'Meetings'], prompt: 'Summarize this voice note in English and list anything I need to do.', screen: 'amina', point: 'Hear the whole message', detail: 'Speech that switches between Swahili and English is transcribed and understood as one message.' },
          { id: 'study', tone: 'olive', photo: 'hills', title: 'Study in the languages you think in', text: 'Ask about anything and get explanations that use your language where it helps most.', tags: ['Homework', 'Explanations', 'Revision'], prompt: 'Explain photosynthesis simply. Use Yoruba for the hard parts.', screen: 'leaf', point: 'Learn without translating in your head', detail: 'Explanations mix in your language where a word or idea is easier to grasp.' },
        ],
      },
      {
        kind: 'faq',
        items: [
          ['What is language mixing?', 'Language mixing, or code-switching, is moving between two or more languages in one message or sentence. Mansa follows it without asking you to choose a language first.'],
          ['Which language pairs work best?', 'English mixed with Yoruba, Hausa, Igbo, Swahili, Twi and Nigerian Pidgin is tested most often. The leaderboard page shows our latest results.'],
          ['Do I need to tell Mansa which languages I am using?', 'No. Mansa works it out from what you write or say.'],
          ['Can I mix more than two languages in one message?', 'Yes. Write the way you normally would, and Mansa reads each part in its own language.'],
          ['Does language mixing work with voice notes?', 'Yes. A voice note that moves between languages is transcribed and understood as one message.'],
          ['Is language mixing included on the free plan?', 'Yes. It is part of how Mansa understands language, so it works on every plan, including the free one.'],
        ],
      },
    ],
  },
  'reply-language': {
    title: 'Reply language', description: `Ask in any language and choose how Mansa replies. Leave it on Auto, or pick one of ${ALL}.`, crumbs: crumbs('Reply language'),
    sections: [
      { kind: 'hero', big: true, label: 'Reply language', title: 'Get answers in the language you choose', text: `Ask in any language and choose how Mansa replies. Leave it on Auto to match you, or pick one of ${ALL}.`, actions: [TRY, { label: 'See languages', href: '/resources/supported-languages' }], media: { screen: 'reply-hausa', photo: 'baobab' } },
      {
        kind: 'tiles',
        items: [
          { letter: 'Y', title: 'Yoruba', text: '“Ẹ káàbọ̀” means welcome.', lang: 'yo' },
          { letter: 'H', title: 'Hausa', text: '“Barka da zuwa” means welcome.', lang: 'ha' },
          { letter: 'I', title: 'Igbo', text: '“Nnọọ” means welcome.', lang: 'ig' },
          { letter: 'S', title: 'Swahili', text: '“Karibu” means welcome.', lang: 'sw' },
          { letter: 'T', title: 'Twi', text: '“Akwaaba” means welcome.', lang: 'tw' },
          { letter: 'Z', title: 'Zulu', text: '“Siyakwamukela” means welcome.', lang: 'zu' },
          { letter: 'N', title: 'Nigerian Pidgin', text: '“Welcome o” means welcome.', lang: 'pcm' },
          { letter: '+', title: 'And more', text: `See all ${ALL}.`, href: '/resources/supported-languages' },
        ],
      },
      {
        kind: 'list', icon: 'layers', center: true, title: 'How it works',
        items: [
          { icon: 'spark', title: 'Auto by default', text: 'Mansa replies in the language you wrote in, without you setting anything.' },
          { icon: 'translate', title: 'Pick a reply language', text: 'Choose any supported language from the Reply in menu in the composer.' },
          { icon: 'swap', title: 'Change it any time', text: 'Switch the reply language halfway through a chat without starting over.' },
          { icon: 'speaker', title: 'Hear it read aloud', text: 'Listen to any reply spoken in the language you chose.' },
        ],
      },
      {
        kind: 'examples', title: 'Start from an example', text: 'See how people use reply language for family, work and study, then try your own.', actions: [TRY],
        items: [
          { id: 'ask-english', tone: 'sand', photo: 'pottery', title: 'Ask in English, read in your language', text: 'Get everyday answers in the language that feels most natural to read.', tags: ['Everyday questions', 'Money', 'Health info'], prompt: 'Tell me what to do if my phone is stolen. Reply in Hausa.', screen: 'stolen', point: 'Read it the way you think it', detail: 'Ask in whatever language is quickest to type, and read the answer in the one you understand best.' },
          { id: 'many-languages', tone: 'blush', photo: 'market', title: 'Share one message in many languages', text: 'Write a notice once and get it back in the languages your community reads.', tags: ['Community notices', 'Family updates', 'Team news'], prompt: 'Write a short notice about tomorrow’s water outage. Reply in Swahili.', screen: 'water', point: 'One message, every reader', detail: 'Change the reply language and ask again to get the same notice in Yoruba, Hausa or Igbo.' },
          { id: 'learn', tone: 'olive', photo: 'hills', title: 'Learn a language by reading it', text: 'Practice reading with replies in the language you are learning, with English to check yourself.', tags: ['Practice', 'Vocabulary', 'Pronunciation'], prompt: 'Reply in Igbo and put the English under each line.', screen: 'morning', point: 'Read, listen, repeat', detail: 'Pair a reply language with Listen to hear how each line is said.' },
        ],
      },
      {
        kind: 'faq',
        items: [
          ['What does Reply in Auto do?', 'Auto matches you. If you write in Pidgin, Mansa answers in Pidgin. If you mix two languages, the answer can mix them too.'],
          ['How do I choose a reply language?', 'Open the Reply in menu in the composer and pick a language before you send. You can also ask for one in your message.'],
          ['Can I ask in one language and get answers in another?', 'Yes. Ask in whichever language is easiest to type, and set the reply to the one you want to read.'],
          ['Which languages can Mansa reply in?', `Mansa replies in ${ALL}. The supported languages page lists them.`],
          ['Does the reply language change for voice replies?', 'Yes. When you listen to a reply, you hear it in the language it was written in. Not every language has a voice yet.'],
          ['Will Mansa remember my reply language next time?', 'Your choice stays for the whole chat. A new chat starts on Auto.'],
        ],
      },
    ],
  },
};
