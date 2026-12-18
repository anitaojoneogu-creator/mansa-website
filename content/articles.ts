import { CONTACT_EMAIL, LANGUAGE_COUNT, LINKS } from './site';
import type { Action, Photo } from './types';

// Every blog post, guide and news story. Where the Figma shows two dates for a post, the one on the post itself is used.

/** One part of an article. Plain text is a paragraph. */
export type Part =
  | string
  | { h: string }
  | { list: [lead: string, text: string][] }
  | { steps: [lead: string, text: string][] }
  | { figure: string; photo: Photo; caption: string }
  | { quote: string; by: string };

export type Article = {
  /** On hold until confirmed: kept here, left off the site. See LAUNCH-HOLD.md. */
  hold?: true;
  shelf: 'blog' | 'guides' | 'news';
  slug: string;
  topic: string;
  date?: string;
  minutes?: number;
  title: string;
  lead: string;
  photo: Photo;
  screen: string;
  video?: { title: string; time: string };
  body: Part[];
  action: Action;
  more: string[]; // slugs, from the same shelf
};

export const TOPICS = ['Research', 'Product news', 'Ideas', 'Developers', 'Customer stories'];

const ALL = `${LANGUAGE_COUNT} African languages and accents`;

const ALL_ARTICLES: Article[] = [
  /* ---------- Blog, newest first ---------- */
  {
    shelf: 'blog', slug: 'introducing-interpret', topic: 'Product news', date: '2026-12-10', minutes: 4, photo: 'savanna', screen: 'interpret',
    title: 'Introducing Mansa Interpret: talk across languages, out loud',
    lead: 'Two people, two languages and one phone, with live translation both ways.',
    body: [
      'Some conversations cannot wait for a translator. A patient describing symptoms, a customer at a bank counter, a farmer talking to an extension officer. Mansa Interpret lets two people talk across languages, out loud, on one phone.',
      { h: 'How it works' },
      { steps: [['Choose two languages.', `Pick the languages each person speaks, from ${ALL}.`], ['Tap and talk.', 'Each person taps to speak in their own language.'], ['Hear the reply.', 'Mansa translates and speaks the reply aloud, and shows the text on screen for both people.']] },
      { figure: 'market', photo: 'market', caption: 'Mansa Interpret in a market conversation' },
      { h: 'Built for real places' },
      'Mansa Interpret is designed for the noise and pace of real life. It keeps up with background sound, short replies and people who switch languages halfway through a sentence.',
      { list: [['Health.', 'Help patients explain symptoms and understand instructions.'], ['Banking and retail.', 'Serve customers at the counter in the language they are most comfortable in.'], ['Public services.', 'Explain forms, rights and next steps clearly.']] },
    ],
    action: { label: 'Start interpreting in Mansa', href: LINKS.app },
    more: ['following-code-switching', 'mansa-agent-connectors', 'five-ways-clinics-use-mansa'],
  },
  {
    shelf: 'blog', slug: 'mansa-agent-connectors', topic: 'Product news', date: '2026-12-03', minutes: 5, photo: 'hills', screen: 'agent',
    title: 'Mansa Agent now works across email, calendar and GitHub',
    lead: 'Hand off research and routine work, and approve what goes out.',
    body: [
      'Mansa Agent can now work directly with your email, your calendar, your documents and your GitHub repositories. Connect the tools you already use and hand Mansa the work that eats your day.',
      { h: 'What you can hand off' },
      { list: [['Email.', 'Read, search and summarize your inbox, draft replies in the right language, and send them when you approve.'], ['Calendar.', 'Check your schedule, find time and book meetings.'], ['Documents and files.', 'Analyze attached files or connected Google Workspace files and turn them into briefs, tables and reports.'], ['GitHub.', 'Review repositories, summarize open issues and pull requests, and keep development work moving.']] },
      { figure: 'tools', photo: 'evening', caption: 'The tools Mansa Agent can work with once you connect them' },
      { h: 'Work that keeps going' },
      'Mansa Agent keeps memory across sessions and can work toward long-term goals. Schedule recurring automations, like a weekly report in English and Yoruba, and they run even when the app is closed.',
      { h: 'You stay in control' },
      'Mansa Agent shows its plan and its work as it goes. Anything that leaves your account, like an email or a calendar invite, waits for your approval.',
    ],
    action: { label: 'Meet Mansa Agent', href: '/products/mansa-agent' },
    more: ['introducing-interpret', 'hausa-phone-agent', 'reply-language'],
  },
  {
    hold: true, shelf: 'blog', slug: 'following-code-switching', topic: 'Research', date: '2026-12-01', minutes: 7, photo: 'night', screen: 'address',
    title: 'How we taught Mansa to follow code-switching in real conversations',
    lead: 'People across Africa move between languages mid-sentence. Here is how we built Mansa to keep up.',
    body: [
      'Listen to a market in Lagos, a call center in Nairobi or a family chat in Accra and you will hear people switch languages without thinking about it. A sentence starts in English, picks up a Yoruba phrase, and ends in Pidgin. For people, this is normal. For most AI systems, it is where understanding breaks down.',
      'Mansa was built to treat language mixing as the default, not an edge case. That meant changing how we collect data, how we train, and how we test.',
      { h: 'Collecting the way people really talk' },
      'Most public datasets keep languages apart: one corpus for Swahili, another for English. Real conversations do not work that way. We worked with speakers and partners to gather text and speech where switching happens naturally, from customer messages and radio call-ins to everyday chats shared with consent.',
      { figure: 'order', photo: 'baobab', caption: 'A message that mixes Pidgin and English, and a reply that does the same' },
      { h: 'Training for the switch' },
      { list: [['Shared understanding.', 'Mansa learns African languages together, so a phrase in one language can inform meaning in another.'], ['Switch points.', 'Training examples include the exact moments where speakers change language, so the model does not lose the thread.'], ['Reply language.', 'Mansa separates what it understands from how it answers, so you can mix languages and still choose the language of the reply.']] },
      { h: 'Testing it the hard way' },
      'We test Mansa on held-out conversations that mix languages, scored by native speakers as well as automatic metrics. A reply only counts as right if it keeps the meaning of every part of the message, not just the English parts.',
      { quote: 'Code-switching is not noise to be cleaned up. It is how millions of people think and speak, and our models have to respect that.', by: 'African Languages Lab research team' },
    ],
    action: { label: 'Try language mixing in Mansa Chat', href: LINKS.app },
    more: ['why-african-languages', 'introducing-interpret', 'tone-matters'],
  },
  {
    shelf: 'blog', slug: 'why-african-languages', topic: 'Ideas', date: '2026-11-26', minutes: 6, photo: 'baobab', screen: 'ai',
    title: 'Why African languages need their own AI, not just translation',
    lead: 'A look at what gets lost when every answer has to go through English first.',
    body: [
      'A common way to support more languages is to translate the question into English, answer in English, and translate the answer back. It is fast to build. It is also where meaning, tone and context quietly disappear.',
      { h: 'What translation-first loses' },
      { list: [['Tone.', 'Many African languages use tone to change meaning. A pipeline that thinks in English cannot hear it.'], ['Context.', 'Proverbs, greetings and respect forms carry meaning that a word-for-word translation flattens.'], ['Mixing.', 'When a message mixes two languages, translating it piece by piece breaks the sentence apart.']] },
      { figure: 'mpesa', photo: 'market', caption: 'A question asked and answered in Swahili' },
      { h: 'A different starting point' },
      'Mansa is trained on 100B+ African language tokens and speech recordings, so it learns African languages directly. It answers in the language you asked in, or the one you choose, without a detour through English.',
      'That does not mean English is left out. Many people work across English and an African language every day, and Mansa is built for exactly that mix.',
    ],
    action: { label: 'Read more research from African Languages Lab', href: LINKS.research },
    more: ['following-code-switching', 'measuring-accuracy', 'community-radio-dataset'],
  },
  {
    hold: true, shelf: 'blog', slug: 'hausa-phone-agent', topic: 'Developers', date: '2026-11-20', minutes: 8, photo: 'evening', screen: 'balance',
    title: 'Build a phone agent in Hausa with the Mansa Voice Agents API',
    lead: 'A step-by-step guide from first call to going live.',
    body: [
      'In this guide you will build a phone agent that answers order questions in Hausa, switches to English or Pidgin when the caller does, and hands the call to a person when it should.',
      { h: 'What you need' },
      { list: [['A Mansa API key.', 'Create one in the console at platform.mymansa.ai.'], ['A phone number.', 'Bring your own number or connect your existing phone line.'], ['Your order data.', 'An endpoint the agent can call to look up an order by its number.']] },
      { h: 'Build it in five steps' },
      { steps: [['Create the agent.', 'Start from the Order status template and set the default language to Hausa.'], ['Write the instructions.', 'Describe what the agent should say, what it can look up, and when to hand off to a person.'], ['Connect your order lookup.', 'Add your endpoint as a tool so the agent can check where an order is.'], ['Test it.', 'Call the test number and try Hausa, English and a mix of both.'], ['Go live.', 'Point your phone number at the agent and watch the first calls in the dashboard.']] },
      { figure: 'rules', photo: 'seeds', caption: 'Setting what the agent may do, and when a person takes over' },
      { h: 'Tips for a better first week' },
      { list: [['Keep answers short.', 'Callers prefer one clear sentence over a paragraph.'], ['Hand off early.', 'If a caller asks for a refund or sounds upset, pass the call to a person.'], ['Read the transcripts.', 'Review real calls each day and update the instructions.']] },
    ],
    action: { label: 'Read the Mansa Voice Agents docs', href: LINKS.docs },
    more: ['mansa-agent-connectors', 'introducing-interpret', 'tone-matters'],
  },
  {
    hold: true, shelf: 'blog', slug: 'measuring-accuracy', topic: 'Research', date: '2026-11-18', minutes: 6, photo: 'dusk', screen: 'errors',
    title: `How we measure accuracy across ${ALL}`,
    lead: 'Automatic scores tell part of the story. Native speakers tell the rest.',
    body: [
      `Measuring quality across ${ALL} is hard. Test sets are uneven, many languages have several spellings, and the same sentence can be correct in more than one way. Here is how we approach it.`,
      { h: 'Public benchmarks first' },
      'We start with public test sets so anyone can compare results: FLORES-200 for translation, FLEURS for speech recognition, and AfroBench for understanding and reasoning. Every model we compare runs on the same sets with the same prompts.',
      { h: 'Then native speakers' },
      'Automatic metrics miss things that matter to people, like a greeting that is technically right but sounds rude. Native speakers review samples from every language and score them for meaning, fluency and tone.',
      { figure: 'review', photo: 'meadow', caption: 'What a native speaker scores in each sample' },
      { h: 'What we track' },
      { list: [['Translation.', 'chrF++ and COMET scores, checked by reviewers.'], ['Speech recognition.', 'Word error rate, including recordings that mix languages.'], ['Text to speech.', 'Listener ratings for naturalness and pronunciation.']] },
    ],
    action: { label: 'See the Mansa leaderboard', href: '/resources/leaderboard' },
    more: ['following-code-switching', 'community-radio-dataset', 'tone-matters'],
  },
  {
    hold: true, shelf: 'blog', slug: 'community-radio-dataset', topic: 'Research', date: '2026-11-14', minutes: 5, photo: 'baobab', screen: 'transcribe',
    title: 'Building a speech dataset with community radio stations',
    lead: 'Local radio is where many African languages are spoken every day. We partnered with stations to learn from it, with consent.',
    body: [
      'Community radio carries news, call-in shows, music and advice in languages that rarely appear online. That makes it one of the richest sources of everyday speech on the continent.',
      { h: 'Working with stations' },
      'We partner with stations that agree to share recordings, and we only use content that callers and hosts have agreed can be used. Stations get transcripts of their own shows in return, which they can use for archives and accessibility.',
      { figure: 'field', photo: 'hills', caption: 'A recording in Hausa, written down and translated' },
      { h: 'From recordings to training data' },
      { steps: [['Clean the audio.', 'Remove music and long silences, and split shows into short segments.'], ['Transcribe with speakers.', 'Native speakers transcribe and check each segment, including the parts where callers switch languages.'], ['Protect privacy.', 'Names, phone numbers and other personal details are removed before training.']] },
      'The result is speech that sounds like real life: different accents, background noise and fast, natural conversation.',
    ],
    action: { label: 'Learn about contributing to African Languages Lab', href: LINKS.lab },
    more: ['measuring-accuracy', 'tone-matters', 'following-code-switching'],
  },
  {
    hold: true, shelf: 'blog', slug: 'tone-matters', topic: 'Research', date: '2026-11-12', minutes: 6, photo: 'meadow', screen: 'speech',
    title: 'Tone matters: handling tonal languages in speech recognition',
    lead: 'In Yoruba, Igbo and many other languages, the same letters can mean different things. Here is how Mansa listens for tone.',
    body: [
      'In tonal languages, pitch changes meaning. In Yoruba, the same written letters can mean several different words depending on the tones. A speech system that ignores tone will write the wrong word, even when it hears every sound correctly.',
      { h: 'Why this is hard' },
      { list: [['Spelling varies.', 'Many people write without tone marks, so text data often leaves tone out.'], ['Context helps.', 'Often only the rest of the sentence tells you which word was meant.'], ['Speakers differ.', 'Pitch changes with age, accent and emotion.']] },
      { figure: 'tones', photo: 'savanna', caption: 'The same Yoruba letters with different tones' },
      { h: 'How Mansa handles it' },
      'Mansa learns tone from speech recordings transcribed by native speakers who include tone marks. It uses the whole sentence to choose the most likely word, and it can write with or without tone marks depending on what you need.',
    ],
    action: { label: 'Try Mansa Transcribe', href: '/products/transcribe' },
    more: ['measuring-accuracy', 'community-radio-dataset', 'following-code-switching'],
  },
  {
    shelf: 'blog', slug: 'reply-language', topic: 'Product news', date: '2026-11-05', minutes: 4, photo: 'seeds', screen: 'reply-hausa',
    title: 'Reply language: get answers in the language you choose',
    lead: 'Ask in one language, read the answer in another.',
    body: [
      'Sometimes the language you ask in is not the language you need the answer in. You might ask in English but need a reply your grandmother can read in Igbo, or write in Swahili and need the answer in English for your manager.',
      { h: 'How it works' },
      { list: [['Reply in Auto.', 'By default, Mansa answers in the language you used, even if you mixed two.'], ['Pick a language.', `Choose any of the ${ALL} and Mansa answers in that language until you change it.`], ['Switch anytime.', 'Change the reply language in the middle of a chat. Mansa keeps the context of everything before.']] },
      { figure: 'amina', photo: 'grass', caption: 'A voice note in Swahili and English, summarized in English' },
      { h: 'Where it helps' },
      { list: [['Families.', 'Write a message once and share it in the language each person reads best.'], ['Support teams.', 'Read customer messages in English and reply in the customer’s language.'], ['Learners.', 'Ask in a language you know and read the answer in the one you are learning.']] },
    ],
    action: { label: 'Try Reply language in Mansa Chat', href: LINKS.app },
    more: ['following-code-switching', 'translating-whole-documents', 'introducing-interpret'],
  },
  {
    hold: true, shelf: 'blog', slug: 'five-ways-clinics-use-mansa', topic: 'Customer stories', date: '2026-10-30', minutes: 6, photo: 'grass', screen: 'discharge',
    title: 'Five ways clinics use Mansa with patients',
    lead: 'Stories from health teams using Mansa Interpret and Mansa Transcribe.',
    body: [
      'Clear communication is part of good care. Health teams across the continent use Mansa to talk with patients in the language they are most comfortable in. Here are five ways they do it.',
      { steps: [['Talking at the bedside.', 'Nurses use Mansa Interpret to ask about symptoms and explain next steps, out loud, in the patient’s language.'], ['Turning consultations into notes.', 'Doctors record a consultation and Mansa Transcribe turns it into text they can review and file.'], ['Explaining instructions.', 'Teams turn medication and discharge instructions into plain language, then read them aloud with Mansa TTS.'], ['Reminders by phone.', 'Clinics send appointment reminders as voice notes in the patient’s language.'], ['Translating health materials.', 'Posters, leaflets and SMS messages are translated with Mansa Translate, keeping the tone right for each community.']] },
      { figure: 'healthcare', photo: 'evening', caption: 'A patient and a nurse talking through Mansa Interpret' },
      { quote: 'Patients finally understand their discharge notes. We read them aloud in their own language at the bedside.', by: 'Dr. Halima Bello, Medical Director, Savanna Health' },
    ],
    action: { label: 'See Mansa for healthcare', href: '/industries/healthcare' },
    more: ['introducing-interpret', 'translating-whole-documents', 'reply-language'],
  },
  {
    shelf: 'blog', slug: 'translating-whole-documents', topic: 'Product news', date: '2026-10-22', minutes: 5, photo: 'market', screen: 'translate',
    title: 'Translating whole documents without losing the layout',
    lead: `Contracts, price lists and newsletters, in ${ALL}.`,
    body: [
      'Copying a document into a translator paragraph by paragraph is slow, and it breaks tables, headings and lists along the way. Mansa Translate now translates whole documents and keeps their structure.',
      { h: 'What is new' },
      { list: [['Document translation.', 'Upload a file and get it back translated, with headings, tables and lists where they were.'], ['Batch translation.', 'Send many files at once and track each one as it finishes.'], ['Phrase TMS.', 'Connect Mansa to Phrase TMS to translate inside the workflow your team already uses.']] },
      { figure: 'batch', photo: 'dusk', caption: 'Four files in translation at once' },
      { h: 'Meaning, not just words' },
      'Mansa Translate keeps meaning, tone and cultural context, so a friendly newsletter stays friendly and a formal contract stays formal.',
    ],
    action: { label: 'Translate a document in Mansa', href: LINKS.app },
    more: ['reply-language', 'mansa-agent-connectors', 'five-ways-clinics-use-mansa'],
  },

  /* ---------- Guides ---------- */
  {
    shelf: 'guides', slug: 'getting-started', topic: 'Guide', minutes: 6, photo: 'market', screen: 'swahili',
    title: 'Getting started with Mansa in your language',
    lead: 'Set up your account, choose your reply language and try your first chat, translation and voice note.',
    body: [
      'This guide takes you from a new account to your first useful results in about ten minutes.',
      { h: '1. Create your account' },
      'Go to chat.mymansa.ai and sign up. The Free plan includes Mansa Chat and the Mansa Tools, with monthly credits and no card needed to start.',
      { h: '2. Choose your reply language' },
      `Leave Reply in Auto on to get answers in the language you write in, or pick one of the ${ALL}.`,
      { h: '3. Try three first tasks' },
      { steps: [['Ask a question.', 'Ask Mansa Chat anything in your language, or mix two languages in one message.'], ['Translate something.', 'Paste a message or upload a document in Mansa Translate and pick the target language.'], ['Make a voice note.', 'Type a short message in Mansa TTS and download it as audio.']] },
      { figure: 'ai', photo: 'seeds', caption: 'Your first chat in Mansa Chat' },
      { h: '4. Go further' },
      { list: [['Mansa Agent.', 'Upgrade to Plus or above to hand off research, email and recurring tasks.']] },
    ],
    action: { label: 'Open Mansa', href: LINKS.app },
    more: ['writing-prompts', 'translating-documents', 'mansa-agent'],
  },
  {
    shelf: 'guides', slug: 'writing-prompts', topic: 'Guide', minutes: 5, photo: 'hills', screen: 'mpesa',
    title: 'Writing prompts in your own language',
    lead: 'Tips for asking clearly, mixing languages and getting the reply you want.',
    body: [
      'You do not need special words to get good answers from Mansa. Write the way you would explain the task to a capable colleague. These tips help.',
      { list: [['Say who it is for.', '“Explain this to a ten-year-old” gets a different answer from “explain this to a nurse”.'], ['Give the format.', 'Ask for a list, a short message, a table or a letter.'], ['Mix languages freely.', 'If it is natural to mix English and Hausa, do it. Mansa follows.'], ['Set the reply language.', 'Say “reply in Swahili” or set it in the composer.'], ['Add the material.', 'Attach the document, photo or spreadsheet you are asking about.']] },
      { figure: 'landlord', photo: 'baobab', caption: 'A clear prompt that mixes Pidgin and English' },
      { h: 'Try these' },
      { list: [['Write.', 'Write a short, warm message to my customers in Pidgin telling them we open late on Friday.'], ['Explain.', 'Explain this contract in simple Hausa and list every date I need to remember.'], ['Plan.', 'Plan a three-day lesson on fractions for a Swahili-speaking class.']] },
    ],
    action: { label: 'Try a prompt in Mansa Chat', href: LINKS.app },
    more: ['getting-started', 'mansa-agent', 'translating-documents'],
  },
  {
    shelf: 'guides', slug: 'mansa-agent', topic: 'Guide', minutes: 7, photo: 'evening', screen: 'agent',
    title: 'Handing work to Mansa Agent',
    lead: 'How to set goals, connect tools and review what the agent did.',
    body: [
      'Mansa Agent does the work, not just the explaining. It researches, plans and acts across your email, calendar, documents and the web. Here is how to get the most from it.',
      { h: 'Connect your tools' },
      'Connect email, calendar, Google Workspace and GitHub from the agent settings. Mansa only uses the tools you connect, and anything that leaves your account waits for your approval.',
      { h: 'Give it a clear goal' },
      { list: [['Say what done looks like.', '“Send me a one-page brief comparing these three suppliers by Friday.”'], ['Share the inputs.', 'Attach files or point it to the folder or inbox to use.'], ['Set the language.', 'Tell it which language each output should be in.']] },
      { figure: 'hunting', photo: 'savanna', caption: 'Mansa Agent working through a research task' },
      { h: 'Let it run on a schedule' },
      'Turn a task you repeat into an automation, like a Monday summary of last week’s sales in English and Yoruba. Automations run even when the app is closed.',
      { h: 'Review and approve' },
      'Mansa Agent shows each step it took. Check drafts, edit anything you want, then approve emails and invites before they go out.',
    ],
    action: { label: 'Meet Mansa Agent', href: '/products/mansa-agent' },
    more: ['team-rollout', 'writing-prompts', 'getting-started'],
  },
  {
    shelf: 'guides', slug: 'translating-documents', topic: 'Guide', minutes: 5, photo: 'dusk', screen: 'translate',
    title: 'Translating documents with context',
    lead: 'Keep tone and meaning across contracts, notices and long documents.',
    body: [
      'Mansa Translate keeps meaning, tone and cultural context, and it translates whole documents without breaking their layout.',
      { h: 'Translate a document' },
      { steps: [['Upload the file.', 'Open Mansa Translate and upload your document, up to 50 MB.'], ['Choose the languages.', 'Pick the source language, or leave it on auto-detect, and choose the target language.'], ['Add context.', 'Say who will read it and the tone you want, like formal for a contract or warm for a newsletter.'], ['Review and download.', 'Check the result and download it in the same format.']] },
      { figure: 'lease', photo: 'meadow', caption: 'A tenancy agreement, page by page, in Swahili' },
      { h: 'Translating many files' },
      'Use batch translation to send many files at once and track each one. If your team already works in Phrase TMS, connect Mansa and translate inside it.',
    ],
    action: { label: 'Open Mansa Translate', href: LINKS.app },
    more: ['transcribing-recordings', 'writing-prompts', 'getting-started'],
  },
  {
    shelf: 'guides', slug: 'team-rollout', topic: 'Guide', minutes: 6, photo: 'night', screen: 'team-week',
    title: 'Rolling out Mansa across your team',
    lead: 'Pick the right plan for each person and start with the workflows that save the most time.',
    body: [
      'Teams get the most from Mansa when they start with one or two workflows that matter, then grow from there.',
      { h: 'Choose plans by role' },
      { list: [['Free.', 'For people who mainly chat, translate short messages and make voice notes.'], ['Plus.', 'For people who want Mansa Agent for quick answers and actions.'], ['Pro or Max.', 'For people who hand off research, delegation and recurring automations every day.']] },
      { h: 'Start with one workflow per team' },
      { list: [['Support.', 'Reply to customers in their language and turn call recordings into notes.'], ['Marketing.', 'Adapt campaigns and captions for each market.'], ['Operations.', 'Automate weekly reports and inbox triage with Mansa Agent.'], ['Research.', 'Transcribe interviews and translate sources.']] },
      { figure: 'agent', photo: 'grass', caption: 'A weekly report that writes itself, ready for review' },
      { h: 'Grow from there' },
      'Once the first workflow sticks, share what worked and add the next one. For larger rollouts, talk to us about custom pricing and onboarding.',
    ],
    action: { label: 'Contact sales', href: LINKS.sales },
    more: ['mansa-agent', 'getting-started', 'transcribing-recordings'],
  },
  {
    shelf: 'guides', slug: 'mansa-api', topic: 'Guide', minutes: 8, photo: 'savanna', screen: 'code',
    title: 'Building with the Mansa API',
    lead: 'From your first request to production.',
    body: [
      'The Mansa API gives you Chat, Translate, Transcribe and TTS endpoints, plus web search and web fetch. Usage is billed from your Mansa Credits.',
      { h: 'Make your first request' },
      { steps: [['Get a key.', 'Create an API key in the console at platform.mymansa.ai.'], ['Call the Chat endpoint.', 'Send a POST request to https://api.mymansa.ai/v1/chat with the model mansa-ai and your messages.'], ['Read the reply.', 'The response includes the answer and the tokens used.']] },
      { figure: 'chat', photo: 'baobab', caption: 'Calling the Chat endpoint' },
      { h: 'Pick the right endpoint' },
      { list: [['Chat.', 'Conversations, writing and reasoning in African languages.'], ['Translate.', 'Text, documents and batches, with context.'], ['Transcribe.', 'Speech to text for African accents and dialects.'], ['TTS.', 'Natural speech in African languages and accents.']] },
      { h: 'Go to production' },
      { list: [['Watch your usage.', 'Track credits and set limits in the console.'], ['Handle errors.', 'Retry with backoff when you hit a rate limit.'], ['Scale with us.', 'Talk to sales about higher limits and invoicing.']] },
    ],
    action: { label: 'Read the API docs', href: LINKS.docs },
    more: ['transcribing-recordings', 'mansa-agent', 'team-rollout'],
  },
  {
    shelf: 'guides', slug: 'transcribing-recordings', topic: 'Guide', minutes: 6, photo: 'grass', screen: 'transcribe',
    title: 'Transcribing interviews and field recordings',
    lead: 'Upload, clean up and translate recordings from the field.',
    body: [
      'Mansa Transcribe turns recordings in African languages and accents into text you can read, search and share, including recordings where people switch languages.',
      { h: 'Before you record' },
      { list: [['Get consent.', 'Tell people you are recording and how you will use it.'], ['Reduce noise.', 'Record close to the speaker and away from wind and traffic when you can.'], ['Keep files manageable.', 'Each upload can be up to 50 MB.']] },
      { h: 'Transcribe and clean up' },
      { steps: [['Upload the recording.', 'Open Mansa Transcribe and upload your audio.'], ['Review the text.', 'Read through and fix names or local terms.'], ['Copy or export.', 'Copy the transcript or download it for your notes.']] },
      { figure: 'field', photo: 'hills', caption: 'A field interview transcribed in Mansa' },
      { h: 'Turn transcripts into findings' },
      'Send the transcript to Mansa Translate, or ask Mansa Chat to summarize themes, pull out quotes and list follow-ups.',
    ],
    action: { label: 'Open Mansa Transcribe', href: LINKS.app },
    more: ['translating-documents', 'writing-prompts', 'team-rollout'],
  },

  /* ---------- News ---------- */
  {
    shelf: 'news', slug: 'mansa-launches', topic: 'Announcements', date: '2026-09-08', photo: 'night', screen: 'news',
    title: 'African Languages Lab launches Mansa, a multilingual, multimodal AI built for Africa',
    lead: `Mansa brings chat, agents, translation, transcription, speech and live interpretation to ${ALL}, on web, mobile and API.`,
    body: [
      `Today African Languages Lab is launching Mansa, an AI platform built for the way people across Africa speak, write and work. Mansa understands ${ALL}, and it is available now on the web, on mobile and through the Mansa API.`,
      'Most AI tools treat African languages as an afterthought. Answers come back stiff, translated through English, or not at all. Mansa starts from the other direction. It is trained on 100B+ African language tokens and speech recordings, and it is built to follow people when they mix languages in one sentence.',
      { h: 'One platform, six ways to work' },
      { list: [['Mansa Chat.', 'Chat, write, learn and solve problems in your own language, with replies in the language you choose.'], ['Mansa Agent.', 'An assistant that researches the web, manages email and calendars, works with documents and runs recurring tasks.'], ['Mansa Translate.', 'Context-aware translation that keeps meaning, tone and cultural context, for text, documents and batches.'], ['Mansa Transcribe.', 'Speech to text for African accents and dialects, including recordings that move between languages.'], ['Mansa TTS.', 'Natural speech in African languages and accents, for reading aloud and voice notes.'], ['Mansa Interpret.', 'Real-time, out-loud interpretation so two people can talk across languages on one phone.']] },
      { figure: 'ai', photo: 'evening', caption: 'Mansa Chat answering in Pidgin' },
      { h: 'Built on research' },
      'Mansa comes out of the research program at African Languages Lab, which works with speakers, linguists and researchers across the continent to grow the data behind African language AI. Every product draws on the same language understanding, so a conversation in Mansa Chat, a document in Mansa Translate and a recording in Mansa Transcribe all read the way people actually speak.',
      { h: 'For developers and organizations' },
      'The Mansa API gives developers Chat, Translate, Transcribe and TTS endpoints, billed by usage in Mansa Credits. Organizations can work with the team on onboarding, custom rate limits and invoicing, dedicated language work and deployment.',
    ],
    action: { label: 'Try Mansa today', href: LINKS.app },
    more: ['launch-video', 'techcabal'],
  },
  {
    shelf: 'news', slug: 'launch-video', topic: 'Announcements', date: '2026-09-08', photo: 'hills', screen: 'news',
    video: { title: 'What the video covers', time: '3:12' },
    title: 'Mansa by All Lab launches on 8th September',
    lead: 'Watch the launch video with Sheriff Issaka, Founder and Head of Research at African Languages Lab.',
    body: [
      `Mansa by All Lab launched on 8 September 2026. In the launch video, Sheriff Issaka, Founder and Head of Research at African Languages Lab, walks through why the lab built Mansa and what it can do across ${ALL}.`,
      { h: 'What the video covers' },
      { list: [['Why Mansa.', 'Why African languages need AI built for them, not translated through English.'], ['The products.', 'A tour of Mansa Chat, Mansa Agent, Mansa Translate, Mansa Transcribe, Mansa TTS and Mansa Interpret.'], ['Where to start.', 'How to try Mansa on the web, on mobile and through the API.']] },
      { h: 'Watch and share' },
      'The launch video is available on the Mansa channels on YouTube, Instagram, X, TikTok and LinkedIn. Share it with someone who works in more than one language.',
    ],
    action: { label: 'Follow Mansa on YouTube', href: 'https://www.youtube.com/@MansaAI' },
    more: ['mansa-launches', 'techcabal'],
  },
  {
    shelf: 'news', slug: 'techcabal', topic: 'Press', date: '2026-09-08', photo: 'seeds', screen: 'news',
    title: 'African Languages Lab and Mansa featured in TechCabal',
    lead: 'TechCabal covered the launch of Mansa, African Languages Lab’s multilingual, multimodal AI platform.',
    body: [
      'TechCabal covered the launch of Mansa on 8 September 2026: how it works across text, voice, images and video, and the translation, transcription, text-to-speech and real-time interpretation it offers on the web, on mobile and through the API.',
      { h: 'Why it matters' },
      `Most of the continent’s languages are missing from the AI tools people use every day. Mansa is the lab’s first step toward changing that, with ${ALL} across chat, agents, translation, transcription, speech and live interpretation.`,
      'The lab’s approach is to build the data and the models together, working with speakers and researchers so each new language reads and sounds the way people actually use it.',
      { h: 'Press inquiries' },
      `For interviews, images and press materials, email ${CONTACT_EMAIL}.`,
    ],
    action: { label: 'Read the article on TechCabal', href: 'https://techcabal.com/2026/09/08/mansa-ai-african-languages/' },
    more: ['mansa-launches', 'launch-video'],
  },
];

/** Every article on the site: none on hold, and "more" lists topped up to three from the same shelf when a held one drops out. */
export const ARTICLES: Article[] = ALL_ARTICLES.filter((a) => !a.hold).map((a, _, kept) => {
  const ok = (slug: string) => slug !== a.slug && kept.some((k) => k.shelf === a.shelf && k.slug === slug);
  const more = a.more.filter(ok);
  for (const k of kept) if (more.length < 3 && k.shelf === a.shelf && ok(k.slug) && !more.includes(k.slug)) more.push(k.slug);
  return { ...a, more };
});

/** The blog topics that have posts on the site. */
export const BLOG_TOPICS = TOPICS.filter((t) => ARTICLES.some((a) => a.shelf === 'blog' && a.topic === t));

export const shelf = (name: Article['shelf']) => ARTICLES.filter((a) => a.shelf === name);
export const articleHref = (a: Article) => `/resources/${a.shelf}/${a.slug}`;
export const dateOf = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
