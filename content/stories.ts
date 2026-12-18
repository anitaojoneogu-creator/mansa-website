import type { Photo } from './types';
import { STORIES } from './unverified';

// The six customer stories, as written in the Figma. They are sample companies and people, so they are on hold: see LAUNCH-HOLD.md.
// Names, quotes and headline results are in content/unverified.ts.
export type Story = {
  slug: string;
  title: string;
  card: string;
  photo: Photo;
  /** The photo on the Customers page. */
  tile: Photo;
  screen: string;
  stats: [value: string, label: string][];
  about: string;
  facts: [name: string, value: string][];
  parts: [title: string, text: string][];
  results: [lead: string, text: string][];
  tips: [lead: string, text: string][];
  more: string[];
};

const facts = (industry: string, location: string, products: string): Story['facts'] => [['Industry', industry], ['Location', location], ['Products', products]];

const ALL_PAGES: Story[] = [
  {
    slug: 'kora-bank', photo: 'market', tile: 'market', screen: 'loan',
    title: 'How Kora Bank answers customers in Hausa, Yoruba and Pidgin',
    card: 'Answers customers in Hausa, Yoruba and Pidgin from one support inbox.',
    stats: [['62%', 'faster replies to customers in local languages'], ['3', 'languages served from one support inbox'], ['24/7', 'answers on WhatsApp, email and phone']],
    about: 'Kora Bank is a retail bank serving more than two million customers across Nigeria, with branches in Lagos, Kano and Ibadan.',
    facts: facts('Banking', 'Lagos, Nigeria', 'Mansa Chat, Mansa Transcribe, Mansa Voice Agents'),
    parts: [
      ['A support team stretched across languages', 'Kora Bank’s customers write and call in Hausa, Yoruba, Pidgin and English, often in the same message. The support team could reply quickly in English, but messages in other languages waited for the few agents who spoke them.'],
      ['One inbox, every language', 'The team now uses Mansa Chat to read each message in whatever mix of languages it arrives in and draft a reply in the same language. Agents review and send. Call recordings go through Mansa Transcribe, so supervisors can read every call in one place.'],
    ],
    results: [['Faster replies.', 'Average reply time in local languages dropped by 62%.'], ['Fewer handoffs.', 'Agents no longer pass messages around to find someone who speaks the language.'], ['Better visibility.', 'Supervisors review transcribed calls alongside written tickets.']],
    tips: [['Start with your busiest channel.', 'Kora began with WhatsApp messages before adding email and calls.'], ['Keep a human in the loop.', 'Agents approve every reply, which built trust quickly.'], ['Write down your tone.', 'A short style guide helped replies sound like Kora in every language.']],
    more: ['savanna-health', 'lumo-telecom', 'zuri-logistics'],
  },
  {
    slug: 'savanna-health', photo: 'hills', tile: 'pottery', screen: 'discharge',
    title: 'How Savanna Health talks with patients in their own language',
    card: 'Explains discharge notes to patients in Hausa and English.',
    stats: [['3x', 'as many patients helped in their own language'], ['40 min', 'saved per shift on notes'], ['5', 'languages used at the bedside']],
    about: 'Savanna Health runs a network of community clinics across northern Nigeria, serving patients who speak Hausa, Fulfulde, Kanuri and English.',
    facts: facts('Healthcare', 'Kano, Nigeria', 'Mansa Interpret, Mansa Transcribe, Mansa TTS'),
    parts: [
      ['When patients and staff do not share a language', 'Nurses at Savanna Health often met patients who were more comfortable in a language the nurse did not speak. Explaining symptoms, medication and follow-ups took longer than it should, and important details were sometimes missed.'],
      ['Interpret at the bedside, notes in the background', 'Staff now use Mansa Interpret to talk with patients out loud, each in their own language, on one phone. After each visit, Mansa Transcribe turns the recorded consultation into notes, and Mansa TTS reads discharge instructions aloud in the patient’s language.'],
    ],
    results: [['More patients reached.', 'Three times as many patients were helped in their own language in the first quarter.'], ['Less paperwork.', 'Nurses save around 40 minutes per shift on notes.'], ['Clearer follow-ups.', 'More patients come back on the right day for their follow-up.']],
    tips: [['Train one champion per clinic.', 'A confident user helps everyone else get started.'], ['Use voice for instructions.', 'Spoken instructions worked better than printed ones for many patients.'], ['Check local terms.', 'Staff added common local words for symptoms to their prompts.']],
    more: ['kora-bank', 'nile-learning', 'sahel-agro'],
  },
  {
    slug: 'lumo-telecom', photo: 'night', tile: 'dusk', screen: 'batch',
    title: 'How Lumo Telecom launched in four markets with one team',
    card: 'Adapts campaigns for four new markets with one marketing team.',
    stats: [['71%', 'faster launches in new markets'], ['4', 'new markets in one year'], ['1', 'marketing team for every language']],
    about: 'Lumo Telecom is a mobile network operator in East Africa, serving subscribers in Kenya, Tanzania, Uganda and Rwanda.',
    facts: facts('Telecoms', 'Nairobi, Kenya', 'Mansa Translate, Mansa Chat, Mansa TTS'),
    parts: [
      ['Every launch meant a new agency', 'Each time Lumo entered a new market, the marketing team hired a local agency to adapt campaigns, scripts and captions. Launches took months, and the brand voice changed from country to country.'],
      ['One team, local tone', 'Lumo now adapts campaigns in-house with Mansa Translate and Mansa Chat, keeping local tone and cultural context in Swahili, Kinyarwanda, Luganda and English. Radio spots and voice prompts are produced with Mansa TTS, then reviewed by local staff.'],
    ],
    results: [['Faster launches.', 'Time from brief to launch dropped by 71%.'], ['A consistent brand.', 'Campaigns sound like Lumo in every market.'], ['Lower costs.', 'The team no longer needs a separate agency for each language.']],
    tips: [['Write a tone guide once.', 'Share it in every prompt so each language stays on brand.'], ['Review with local staff.', 'A quick check from someone in the market catches small issues.'], ['Batch the work.', 'Translate a whole campaign at once with batch translation.']],
    more: ['kora-bank', 'zuri-logistics', 'nile-learning'],
  },
  {
    slug: 'zuri-logistics', photo: 'evening', tile: 'hands', screen: 'agent',
    title: 'How Zuri Logistics hands its weekly reporting to Mansa Agent',
    card: 'Sends a weekly report in English and Yoruba to its managers and drivers.',
    stats: [['12 h', 'saved every week on reporting'], ['2', 'languages in every report'], ['0', 'reports missed since launch']],
    about: 'Zuri Logistics moves goods between ports, warehouses and retailers across Nigeria and Benin.',
    facts: facts('Logistics', 'Lagos, Nigeria', 'Mansa Agent, Mansa Chat'),
    parts: [
      ['Reporting that ate Monday mornings', 'Every Monday, Zuri’s operations managers pulled numbers from emails, spreadsheets and driver messages to write a weekly report in English and Yoruba. It took most of the morning, and it was often late.'],
      ['An automation that runs before anyone arrives', 'Zuri set up a Mansa Agent automation that reads last week’s delivery emails and spreadsheets, writes the report in English and Yoruba, and sends a draft for approval every Monday at 7 a.m.'],
    ],
    results: [['Time back.', 'Managers save about 12 hours a week across the team.'], ['On time, every time.', 'No weekly report has been missed since the automation went live.'], ['Clearer for drivers.', 'Drivers get the summary in the language they read best.']],
    tips: [['Automate one report first.', 'Get one routine right before adding more.'], ['Give the agent your template.', 'Share last week’s report as an example.'], ['Approve before sending.', 'Keep the approval step so a person always checks the numbers.']],
    more: ['kora-bank', 'lumo-telecom', 'sahel-agro'],
  },
  {
    slug: 'nile-learning', photo: 'baobab', tile: 'gourds', screen: 'swahili',
    title: 'How Nile Learning gives every student homework help in Swahili',
    card: 'Gives students homework help in Swahili and English after school.',
    stats: [['2.5x', 'as many questions answered after school'], ['18', 'partner schools'], ['3', 'reading levels for every answer']],
    about: 'Nile Learning runs after-school programs for secondary students in Tanzania and Kenya.',
    facts: facts('Education', 'Dar es Salaam, Tanzania', 'Mansa Chat, Mansa TTS'),
    parts: [
      ['Homework help in a second language', 'Most of Nile Learning’s students learn science and math in English but think and talk in Swahili. Tutors could not reach every student, and many questions went unanswered after class.'],
      ['A tutor that explains in Swahili', 'Students now ask Mansa Chat their questions in Swahili, English or both, and get explanations at the right reading level. Teachers use Mansa TTS to turn lessons into audio for students who learn better by listening.'],
    ],
    results: [['More questions answered.', 'Students got answers to 2.5 times as many questions after school.'], ['Better understanding.', 'Teachers report students coming to class with fewer gaps.'], ['More confident learners.', 'Students ask more questions when they can ask in their own language.']],
    tips: [['Set the reading level.', 'Tell Mansa the student’s grade so explanations fit.'], ['Ask for practice.', 'End each explanation with a few practice questions.'], ['Use audio.', 'Audio lessons help students review on the way home.']],
    more: ['savanna-health', 'sahel-agro', 'kora-bank'],
  },
  {
    slug: 'sahel-agro', photo: 'grass', tile: 'seeds', screen: 'field',
    title: 'How Sahel Agro turns field interviews into same-day notes',
    card: 'Turns farmer interviews in three languages into notes the same day.',
    stats: [['90%', 'of field notes ready the same day'], ['300+', 'farmer interviews each month'], ['3', 'languages in every survey']],
    about: 'Sahel Agro works with smallholder farmers across northern Nigeria and Niger on seeds, training and market access.',
    facts: facts('Agriculture', 'Kaduna, Nigeria', 'Mansa Transcribe, Mansa Translate, Mansa Chat'),
    parts: [
      ['Weeks between the field and the findings', 'Sahel Agro’s field officers interview farmers in Hausa, Fulfulde and English. Transcribing and translating those recordings took weeks, so findings reached the program team long after decisions were made.'],
      ['From recording to report in a day', 'Field officers now upload recordings to Mansa Transcribe on the way back from each visit. Transcripts go to Mansa Translate, and the program team asks Mansa Chat to pull out themes, quotes and follow-ups.'],
    ],
    results: [['Same-day notes.', '90% of field notes are ready the day of the interview.'], ['More interviews.', 'Officers now complete more than 300 interviews a month.'], ['Faster decisions.', 'The program team acts on what farmers say within the same week.']],
    tips: [['Record close to the speaker.', 'Clear audio makes for clean transcripts.'], ['Fix names once.', 'Keep a list of local names and terms to correct quickly.'], ['Ask for themes.', 'Let Mansa Chat group answers so the team sees patterns fast.']],
    more: ['zuri-logistics', 'nile-learning', 'savanna-health'],
  },
];

/** The story pages of customers that are not on hold. */
export const STORY_PAGES = ALL_PAGES.filter((p) => STORIES.some((s) => s.slug === p.slug));
