import { LANGUAGE_COUNT } from './site';
import type { IconName } from '@/components/ui';
import type { Photo, Question } from './types';

// The seven industry pages. They share one layout: app/(site)/industries/[slug]/page.tsx.
// The Figma has the questions but no answers, so the answers here were written from facts elsewhere in the designs.
// CONFIRM the answers about privacy, safety and pricing before launch.

const ALL = `${LANGUAGE_COUNT} African languages and accents`;

export type Industry = {
  slug: string;
  name: string;
  short: string; // as in "Mansa for Banking"
  title: string;
  lead: string;
  built: string;
  photo: Photo;
  day: { app: string; heading: string; first: string; rows: [languages: string, what: string, time: string][]; prompt: string };
  statement: string;
  points: [title: string, text: string][]; // beside the conversation
  cases: { title: string; items: [icon: IconName, title: string, text: string][] };
  connect: { title: string; text: string; tools: [icon: IconName, name: string][] };
  story: string;
  faq?: Question[];
  faqGroups?: { id: string; name: string; items: Question[] }[];
};

const CONNECT = 'Bring your existing tools and documents into the same workspace.';
const private_ = (whose: string) => `Mansa only works with the files, recordings and tools you give it, and anything Mansa Agent wants to send waits for your approval. If your organization has rules about where ${whose} may be kept, talk to us before you start and we will help you plan the setup.`;

export const INDUSTRIES: Industry[] = [
  {
    slug: 'agriculture', name: 'Agriculture', short: 'Agriculture', photo: 'grass', story: 'Sahel Agro',
    title: 'Farm advice in the languages farmers speak',
    lead: `Reach farmers with weather, market and crop advice by voice and text, in ${ALL}.`,
    built: 'Built for extension services, cooperatives and agribusiness',
    day: {
      app: 'Farm line', heading: 'Farmer helpline today', first: 'Farmers',
      rows: [['Hausa and English', 'Maize pests', '06:30'], ['Swahili and English', 'Rain forecast', '07:15'], ['Twi and English', 'Cocoa prices', '08:00'], ['Yoruba and English', 'Fertiliser timing', '09:10']],
      prompt: 'Turn this week’s rain advice into a short voice note in Hausa for our farmer groups.',
    },
    statement: 'Help extension workers, cooperatives and agribusinesses reach every farmer, in every language.',
    points: [['Advice by voice', 'Voice notes and phone calls for farmers who prefer to listen.'], ['Questions in any language', 'Farmers ask in their own words and get clear answers.'], ['Field visits, transcribed', 'Turn recorded visits into notes and reports.']],
    cases: {
      title: 'AI use cases in agriculture',
      items: [['sun', 'Weather and crop voice notes', 'Send advice as voice notes in local languages.'], ['phone', 'Farmer helplines', 'Mansa Voice Agents answer common questions by phone.'], ['translate', 'Translate farm guides', 'Crop and livestock guides in the languages farmers read.'], ['wave', 'Transcribe field visits', 'Turn recorded visits into notes and reports.'], ['chart', 'Market price updates', 'Share price updates in local languages.'], ['users', 'Support cooperatives', 'Help cooperatives talk with every member.']],
    },
    connect: { title: 'Connect your farm tools to Mansa', text: CONNECT, tools: [['chat', 'SMS gateway'], ['users', 'Farmer records'], ['sun', 'Weather data'], ['book', 'Knowledge base']] },
    faq: [
      ['How can agriculture teams use Mansa?', 'Send weather and crop advice as voice notes, answer common questions by phone with Mansa Voice Agents, translate farm guides, and turn recorded field visits into notes and reports.'],
      ['Can farmers use Mansa by voice?', 'Yes. Farmers can send voice notes or call a helpline run by Mansa Voice Agents, and listen to the answer in their own language.'],
      ['Which languages are supported for farmers?', `Mansa covers ${ALL}, including Hausa, Swahili, Twi and Yoruba. The supported languages page shows what each product covers.`],
      ['Can Mansa send advice as voice notes?', 'Yes. Write the advice once, and Mansa TTS turns it into a voice note in the languages your farmer groups use.'],
      ['How is Mansa priced for large farmer networks?', 'Large networks get custom pricing based on how you use Mansa. Contact sales with the size of your network and the languages you need.'],
    ],
  },
  {
    slug: 'education', name: 'Education', short: 'Education', photo: 'baobab', story: 'Nile Learning',
    title: 'Teach and learn in the languages students think in',
    lead: `Help teachers explain, students practice and schools talk with families, in ${ALL}.`,
    built: 'Built for schools, universities and learning teams',
    day: {
      app: 'School', heading: 'Today’s classes', first: 'Classes',
      rows: [['Yoruba and English', 'Science, JSS 2', '08:00'], ['Swahili and English', 'Maths, Form 1', '09:30'], ['Igbo and English', 'Parents’ meeting', '11:00'], ['Twi and English', 'Reading club', '13:00']],
      prompt: 'Explain photosynthesis for a JSS 2 class in Yoruba and English, with three quiz questions.',
    },
    statement: 'Help teachers, students and families understand each other, in every language.',
    points: [['Lessons in the mother tongue', 'Explain hard ideas in the language students understand best.'], ['Talk with every parent', 'Interpret parent meetings and translate school letters.'], ['Learn by listening', 'Mansa TTS reads lessons aloud for practice and accessibility.']],
    cases: {
      title: 'AI use cases in education',
      items: [['book', 'Explain lessons simply', 'Break down topics in students’ own languages.'], ['mail', 'Translate school letters', 'Reach every family with notices they can read.'], ['mic', 'Interpret parent meetings', 'Help teachers and parents talk face to face.'], ['wave', 'Transcribe lectures', 'Turn recorded lessons into text students can revise from.'], ['speaker', 'Read aloud', 'Mansa TTS for early readers and students with low vision.'], ['globe', 'Practice a language', 'Students read replies in the language they are learning.']],
    },
    connect: { title: 'Connect your school tools to Mansa', text: CONNECT, tools: [['cap', 'Learning platform'], ['calendar', 'Timetable'], ['file', 'Documents'], ['chat', 'Messaging']] },
    faq: [
      ['How can schools use Mansa?', 'Teachers explain lessons in the languages students think in, schools translate letters home and interpret parent meetings, and students listen to lessons read aloud.'],
      ['Which languages can students learn in?', `Mansa covers ${ALL}, including Yoruba, Swahili, Igbo and Twi. Students can also mix their language with English.`],
      ['Is Mansa safe for students?', 'We recommend that a teacher or parent sets Mansa up and stays involved. Talk to us about accounts, age rules and data before rolling Mansa out to a class.'],
      ['Can teachers use Mansa to prepare lessons?', 'Yes. Ask for lesson plans, explanations at the right reading level and practice questions, in one language or two.'],
      ['How is Mansa priced for schools?', 'Teachers can start on the Free plan. For a whole school or district, contact sales for pricing that fits the number of people.'],
    ],
  },
  {
    slug: 'fintech-and-banking', name: 'Fintech and banking', short: 'Banking', photo: 'market', story: 'Kora Bank',
    title: 'Banking in every language your customers speak',
    lead: `Help customers understand their accounts, loans and payments in Hausa, Yoruba, Swahili and more, across ${ALL}, by chat, by phone and in branch.`,
    built: 'Built for banks, microfinance and fintech teams',
    day: {
      app: 'Bank', heading: 'Today’s customer conversations', first: 'Customers',
      rows: [['Hausa and English', 'Loan repayment question', '09:05'], ['Yoruba and English', 'Card blocked', '09:30'], ['Pidgin and English', 'Transfer not received', '10:10'], ['Swahili and English', 'Opening a savings account', '10:45']],
      prompt: 'Summarize today’s Pidgin chats about failed transfers and draft a reply our agents can send.',
    },
    statement: 'Help branch, contact center and compliance teams explain money matters clearly, in every language.',
    points: [['Clear explanations of products', 'Explain fees, interest and terms in the customer’s own language.'], ['Every conversation on record', 'Transcripts in both languages for quality and compliance reviews.'], ['Support at any hour', 'Mansa Voice Agents answer balance and transfer questions day and night.']],
    cases: {
      title: 'AI use cases in banking',
      items: [['phone', 'Answer calls in any language', 'Mansa Voice Agents handle balance, transfer and card questions.'], ['mic', 'Interpret in branch', 'Help staff and customers understand each other at the counter.'], ['file', 'Explain documents simply', 'Translate loan terms and statements into plain language.'], ['wave', 'Review calls for quality', 'Transcribe recorded calls for coaching and compliance.'], ['shield', 'Help customers spot scams', 'Customers check suspicious messages in their own language.'], ['globe', 'Reach new customers', 'Welcome customers in the language they trust most.']],
    },
    connect: { title: 'Connect your banking tools to Mansa', text: CONNECT, tools: [['bank', 'Core banking'], ['phone', 'Contact center'], ['chat', 'Helpdesk'], ['book', 'Knowledge base']] },
    faq: [
      ['How can banks and fintechs use Mansa?', 'Answer customers by chat and phone in their own language, interpret at the counter, explain loan terms in plain language, and transcribe calls for quality reviews.'],
      ['Can Mansa explain financial products in local languages?', 'Yes. Mansa explains fees, interest and terms in the customer’s language. Your team should review product explanations before they are used with customers.'],
      ['How are customer conversations kept private?', private_('customer data')],
      ['Can Mansa Voice Agents handle account questions safely?', 'You choose what a Voice Agent may do, what needs a person and what is blocked. Actions such as refunds can always be passed to your staff.'],
      ['How does Mansa support compliance teams?', 'Conversations can be kept as transcripts in both languages, so reviewers can read what was said and how it was translated.'],
    ],
  },
  {
    slug: 'government-and-legal', name: 'Government and legal', short: 'Government', photo: 'dusk', story: 'Kora Bank',
    title: 'Public services in every language citizens speak',
    lead: `Help citizens understand forms, rights and services, and help legal teams work across languages, in ${ALL}.`,
    built: 'Built for public agencies, courts and legal aid teams',
    day: {
      app: 'Services', heading: 'Service desk today', first: 'Visits',
      rows: [['Swahili and English', 'ID card renewal', '09:00'], ['Amharic and English', 'Business registration', '09:35'], ['Hausa and English', 'Birth certificate', '10:20'], ['Zulu and English', 'Pension enquiry', '11:00']],
      prompt: 'Translate this flood safety notice into Hausa, Yoruba and Igbo, in plain language.',
    },
    statement: 'Help public servants, courts and legal aid teams communicate clearly with every citizen.',
    points: [['Plain-language public information', 'Turn notices and forms into the languages people read.'], ['Interpreting at the service desk', 'Help officers and citizens understand each other face to face.'], ['Records in both languages', 'Keep transcripts for case files and reviews.']],
    cases: {
      title: 'AI use cases in government and legal',
      items: [['translate', 'Translate public notices', 'Health, safety and service updates in local languages.'], ['mic', 'Interpret at service desks', 'Face-to-face help for citizens in their language.'], ['file', 'Explain forms and rights', 'Plain-language summaries of forms and legal documents.'], ['wave', 'Transcribe hearings and interviews', 'Text from recorded audio for case files.'], ['phone', 'Answer citizen helplines', 'Mansa Voice Agents handle common questions at any hour.'], ['users', 'Support legal aid', 'Help lawyers and paralegals work with clients in their language.']],
    },
    connect: { title: 'Connect your service tools to Mansa', text: CONNECT, tools: [['file', 'Case files'], ['calendar', 'Appointments'], ['layers', 'Document store'], ['chat', 'Helpdesk']] },
    faq: [
      ['How can government teams use Mansa?', 'Translate notices and forms into plain local language, interpret at service desks, answer helplines with Mansa Voice Agents, and transcribe recorded interviews for case files.'],
      ['Can Mansa translate official documents?', 'Yes. Mansa Translate works on whole documents and keeps their layout. Have a qualified person check official documents before you publish or file them.'],
      ['Is Mansa a replacement for certified legal translation?', 'No. Use Mansa for drafts, summaries and everyday communication. Where the law asks for a certified translation, you still need a certified translator.'],
      ['How is citizen data protected?', private_('citizen data')],
      ['Can Mansa be deployed for a whole ministry?', 'Yes. Our team helps larger organizations with onboarding, deployment, custom rate limits and invoicing. Contact sales to plan it.'],
    ],
  },
  {
    slug: 'healthcare', name: 'Healthcare', short: 'Healthcare', photo: 'hills', story: 'Savanna Health',
    title: 'Healthcare AI that speaks your patients’ languages',
    lead: `Use Mansa to talk with patients, take notes and share health information in Hausa, Yoruba, Swahili and more, across ${ALL}.`,
    built: 'Built for hospitals, clinics and community health teams',
    day: {
      app: 'Clinic', heading: 'Today’s consultations', first: 'Patients',
      rows: [['Hausa and English', 'Follow-up, blood pressure', '09:10'], ['Yoruba and English', 'New patient, fever', '09:40'], ['Pidgin and English', 'Prescription refill', '10:15'], ['Igbo and English', 'Antenatal check', '10:50']],
      prompt: 'Summarize this morning’s Hausa consultation for the doctor in English, and list the follow-up dates.',
    },
    statement: 'Help clinical, community and admin teams communicate clearly with every patient, in every language.',
    points: [['Every conversation, recorded', 'Both sides of a consultation are transcribed and saved in both languages, for the record.'], ['The right tool for every task', 'Mansa Interpret at the bedside, Mansa Transcribe for notes, Mansa TTS for patient instructions.'], ['Notes into summaries and reports', 'Turn consultations into clear handover notes and simple reports.']],
    cases: {
      title: 'AI use cases in healthcare',
      items: [['mic', 'Interpret at the bedside', 'Help patients and staff understand each other in real time, face to face.'], ['wave', 'Turn consultations into notes', 'Transcribe and summarize visits in English for the medical record.'], ['speaker', 'Explain instructions out loud', 'Read dosage and aftercare instructions aloud in the patient’s language.'], ['translate', 'Translate health materials', 'Turn leaflets, consent forms and posters into local languages.'], ['phone', 'Reminders by phone', 'Mansa Voice Agents call patients with appointment and medication reminders.'], ['users', 'Support community health workers', 'Give field teams one app for visits, notes and reports in any language.']],
    },
    connect: { title: 'Connect your health tools to Mansa', text: 'Bring patient notes, schedules and documents into the same workspace.', tools: [['file', 'Records'], ['calendar', 'Scheduling'], ['mail', 'Email'], ['layers', 'Documents']] },
    faqGroups: [
      { id: 'general', name: 'General', items: [
        ['How does Mansa help healthcare teams?', 'Staff talk with patients through Mansa Interpret, turn recorded visits into notes with Mansa Transcribe, and read instructions aloud with Mansa TTS.'],
        ['Which languages can patients and staff use?', `Mansa covers ${ALL}, including Hausa, Yoruba, Swahili, Igbo and Pidgin. Each person can use a different one.`],
        ['Can staff use Mansa on their phones during ward rounds?', 'Yes. Mansa Interpret needs one phone between two people, and recordings can be uploaded from the phone after the visit.'],
        ['Which Mansa products do clinics use most?', 'Mansa Interpret at the bedside, Mansa Transcribe for notes and Mansa TTS for instructions are the usual starting points.'],
        ['How do we start a pilot in our clinic?', 'Start with one ward, one or two languages and one champion who knows the tools well. Contact sales and we will help you plan it.'],
      ] },
      { id: 'clinical', name: 'Clinical use', items: [
        ['Can Mansa give medical advice?', 'No. Mansa helps people understand each other and prepares notes. Diagnosis and treatment stay with qualified staff.'],
        ['Should staff check translations?', 'Yes. Confirm anything that matters, such as doses, allergies and consent, with the patient or a trained interpreter.'],
        ['Can it handle local words for symptoms?', 'Often, yes. Adding the local terms your patients use to your prompts makes results clearer.'],
      ] },
      { id: 'privacy', name: 'Privacy', items: [
        ['How is patient information handled?', private_('patient information')],
        ['Should we ask patients before recording?', 'Always. Tell people that you are recording, why, and who will read the notes.'],
      ] },
      { id: 'pricing', name: 'Pricing', items: [
        ['How much does Mansa cost for a clinic?', 'Staff can start on the Free plan. For a whole clinic or hospital network, contact sales for pricing based on how you use Mansa.'],
        ['Is there a cost for each conversation?', 'Mansa Interpret, Mansa Transcribe, Mansa Translate and Mansa TTS use Mansa Credits. The pricing page shows how credits work.'],
      ] },
    ],
  },
  {
    slug: 'nonprofits', name: 'Nonprofits', short: 'Nonprofits', photo: 'meadow', story: 'Sahel Agro',
    title: 'Reach every community in its own language',
    lead: `Help program, health and outreach teams share information, gather feedback and serve communities in ${ALL}.`,
    built: 'Built for NGOs, foundations and community groups',
    day: {
      app: 'Field', heading: 'Field team today', first: 'Visits',
      rows: [['Hausa and English', 'Community meeting', '09:00'], ['Swahili and English', 'Water point survey', '10:30'], ['Lingala and English', 'Health talk', '12:00'], ['Somali and English', 'Feedback session', '14:00']],
      prompt: 'Translate this short survey into Swahili and Hausa, then put the answers back into English.',
    },
    statement: 'Help program staff, volunteers and partners listen to and serve every community.',
    points: [['Listen in every language', 'Gather feedback by voice and text, then read it in English.'], ['Share information clearly', 'Translate notices and health messages for every community.'], ['Reports from the field', 'Transcribe recorded interviews and turn them into reports.']],
    cases: {
      title: 'AI use cases for nonprofits',
      items: [['translate', 'Translate surveys and notices', 'Reach people in the languages they read.'], ['mic', 'Voice feedback', 'Let people answer with a voice note.'], ['wave', 'Transcribe interviews', 'Text from recorded interviews and focus groups.'], ['speaker', 'Health messages out loud', 'Mansa TTS for voice notes and announcements.'], ['users', 'Interpret in the field', 'Help staff and residents talk face to face.'], ['chart', 'Reports for partners', 'English summaries from conversations in any language.']],
    },
    connect: { title: 'Connect your program tools to Mansa', text: CONNECT, tools: [['sheet', 'Survey tools'], ['chat', 'Messaging'], ['file', 'Documents'], ['calendar', 'Field plans']] },
    faq: [
      ['How can nonprofits use Mansa?', 'Translate surveys and notices, gather feedback by voice, interpret in the field, and turn recorded interviews into reports for partners.'],
      ['Do you offer nonprofit pricing?', 'Contact us with a short description of your program and the languages you need, and we will talk through the options.'],
      ['Can communities respond by voice?', 'Yes. People can answer with a voice note in their own language, and your team reads it as text in English.'],
      ['How is community data protected?', private_('community data')],
      ['Can field teams use Mansa on their phones?', 'Yes. Staff can interpret, record and translate on a phone, then continue on a computer.'],
    ],
  },
  {
    slug: 'telecoms', name: 'Telecoms', short: 'Telecoms', photo: 'night', story: 'Lumo Telecom',
    title: 'Customer care in every language subscribers speak',
    lead: `Answer subscribers by phone and chat, explain bundles and resolve issues in ${ALL}.`,
    built: 'Built for mobile networks, ISPs and care centers',
    day: {
      app: 'Care', heading: 'Care queue today', first: 'Subscribers',
      rows: [['Pidgin and English', 'Data bundle not working', '08:20'], ['Swahili and English', 'SIM replacement', '08:45'], ['Hausa and English', 'Airtime refund', '09:30'], ['Zulu and English', 'Roaming question', '10:05']],
      prompt: 'Summarize today’s Pidgin calls about data bundles and list the top three issues.',
    },
    statement: 'Help care, sales and network teams talk with every subscriber, in every language.',
    points: [['Care in every language', 'Mansa Voice Agents and chat answer subscribers day and night.'], ['Explain bundles clearly', 'Plans and prices in the language subscribers understand.'], ['Learn from every call', 'Transcribe recorded calls to find the most common issues.']],
    cases: {
      title: 'AI use cases in telecoms',
      items: [['phone', 'Mansa Voice Agents for care lines', 'Answer common questions at any hour.'], ['chat', 'Chat support in local languages', 'Reply on web and in-app chat.'], ['wave', 'Call insights', 'Transcribe and summarize recorded calls at scale.'], ['translate', 'Localize product messages', 'Bundle and offer messages in local languages.'], ['users', 'Agent assist', 'Help human agents understand every caller.'], ['globe', 'Reach new regions', 'Launch services in more languages, faster.']],
    },
    connect: { title: 'Connect your care tools to Mansa', text: CONNECT, tools: [['phone', 'Call center'], ['chat', 'Chat platform'], ['users', 'CRM'], ['book', 'Knowledge base']] },
    faq: [
      ['How can telecoms teams use Mansa?', 'Answer care lines with Mansa Voice Agents, reply to chat in local languages, help human agents understand every caller, and find common issues in recorded calls.'],
      ['Can Mansa Voice Agents run on our care line?', 'Yes. Bring your own number or connect your existing phone line, then choose what the agent may do and when it passes a call to a person.'],
      ['Which languages and accents are supported?', `Mansa covers ${ALL}, including Pidgin, Yoruba, Hausa, Igbo, Swahili and Zulu. The supported languages page shows what each product covers.`],
      ['How are subscriber conversations kept private?', private_('subscriber data')],
      ['Can Mansa handle high call volumes?', 'Contact sales about custom rate limits. Tell us your busiest hours and we will size the setup with you.'],
    ],
  },
];
