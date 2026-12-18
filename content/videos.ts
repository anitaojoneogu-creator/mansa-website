import type { Photo } from './types';

// Academy tutorials and event recordings.
// A tutorial shows on the site only once it has a real video in `media` (files in public/video/guides). The rest wait here.
// The Chat, Translate and TTS explainers came from the team's Drive folder on 18 Dec 2026.
export type Video = {
  shelf: 'tutorials' | 'events';
  slug: string;
  topic: string;
  title: string;
  time: string;
  host?: string;
  about: string;
  learn: string[];
  chapters: [title: string, at: string][];
  photo: Photo;
  screen: string;
  url?: string;
  /** The video file and its poster frame, in public. */
  media?: { src: string; poster: string };
  /** On hold until confirmed: kept here, left off the site. See LAUNCH-HOLD.md. */
  hold?: true;
  more: string[];
};

export const LEVELS = ['Getting started', 'Advanced workflows', 'Admin and teams'];

const ALL_VIDEOS: Video[] = [
  {
    shelf: 'tutorials', slug: 'what-is-mansa-agent', topic: 'Getting started', title: 'What is Mansa Agent?', time: '2:14', photo: 'hills', screen: 'agent',
    about: 'A quick tour of how Mansa Agent researches, plans and acts across your email, calendar and documents, and how you stay in control.',
    learn: ['What Mansa Agent can do that chat cannot', 'How to give it a goal', 'How approvals work before anything is sent'],
    chapters: [['What Mansa Agent is', '0:00'], ['Giving it a goal', '0:35'], ['Watching it work', '1:10'], ['Approving the result', '1:40']],
    more: ['setting-up-an-automation', 'connecting-email-and-calendar', 'your-first-chat'],
  },
  {
    shelf: 'tutorials', slug: 'your-first-chat', topic: 'Getting started', title: 'Your first chat in Mansa Chat', time: '1:55', photo: 'market', screen: 'ai',
    media: { src: '/video/guides/mansa-chat.mp4', poster: '/video/guides/mansa-chat.webp' },
    about: 'Kofi takes a tour of Mansa Chat: asking in Yoruba, following up in English, writing for the right person, searching the web and turning notes into a plan.',
    learn: ['How to start a chat from your workspace', 'How to ask in Yoruba and follow up in English', 'How to get answers with web sources, summaries and plans'],
    chapters: [['Your workspace', '0:12'], ['Asking in Yoruba, following up in English', '0:22'], ['Writing for the right person', '0:42'], ['Searching the web with sources', '1:07'], ['Summarizing into a plan', '1:27']],
    more: ['choosing-your-reply-language', 'translating-a-document', 'recording-a-voice-note'],
  },
  {
    shelf: 'tutorials', slug: 'choosing-your-reply-language', topic: 'Getting started', title: 'Choosing your reply language', time: '1:52', photo: 'baobab', screen: 'reply-hausa',
    about: 'Learn how Reply in Auto works and how to choose the language Mansa answers in.',
    learn: ['How Reply in Auto picks a language', 'How to set a fixed reply language', 'How to switch mid-conversation'],
    chapters: [['Reply in Auto', '0:00'], ['Choosing a language', '0:40'], ['Switching in a chat', '1:20']],
    more: ['your-first-chat', 'translating-a-document', 'recording-a-voice-note'],
  },
  {
    shelf: 'tutorials', slug: 'translating-a-document', topic: 'Getting started', title: 'Translating text and documents', time: '2:18', photo: 'dusk', screen: 'translate',
    media: { src: '/video/guides/mansa-translate.mp4', poster: '/video/guides/mansa-translate.webp' },
    about: 'A walk through Mansa Translate: choosing languages and a tone, translating a message, and working with documents, a glossary and context.',
    learn: ['How to choose the languages and switch direction', 'How the four tones change a translation: Precise, Natural, Expressive and Formal', 'Where to find document translations, the glossary and context'],
    chapters: [['Choosing languages', '0:20'], ['Picking a tone', '0:30'], ['Translating a message', '0:38'], ['Switching direction', '1:03'], ['Documents and history', '1:27'], ['Glossary and context', '1:39']],
    more: ['transcribing-an-interview', 'choosing-your-reply-language', 'using-the-mansa-api'],
  },
  {
    shelf: 'tutorials', slug: 'recording-a-voice-note', topic: 'Getting started', title: 'Turning text into speech', time: '1:16', photo: 'meadow', screen: 'speech',
    media: { src: '/video/guides/mansa-tts.mp4', poster: '/video/guides/mansa-tts.webp' },
    about: 'Kofi turns a message into speech with Mansa TTS on his phone, then tries it in a different voice.',
    learn: ['How to open Mansa TTS and type your message', 'How to choose a language and a voice', 'How to convert it to speech and listen'],
    chapters: [['Opening Mansa TTS', '0:26'], ['Choosing a language and voice', '0:34'], ['Listening', '0:46'], ['Trying another voice', '1:02']],
    more: ['your-first-chat', 'translating-a-document', 'transcribing-an-interview'],
  },
  {
    shelf: 'tutorials', slug: 'transcribing-an-interview', topic: 'Advanced workflows', title: 'Transcribing an interview', time: '3:05', photo: 'grass', screen: 'transcribe',
    about: 'Upload a recorded interview and turn it into clean text you can read, translate and share.',
    learn: ['How to upload audio and check the transcript', 'How Mansa handles speakers who mix languages', 'How to send the transcript to Mansa Translate'],
    chapters: [['Uploading audio', '0:00'], ['Reviewing the text', '0:50'], ['Fixing names and terms', '1:55'], ['Translating the transcript', '2:30']],
    more: ['translating-a-document', 'setting-up-an-automation', 'using-the-mansa-api'],
  },
  {
    shelf: 'tutorials', slug: 'setting-up-an-automation', topic: 'Advanced workflows', title: 'Setting up an automation', time: '3:22', photo: 'evening', screen: 'agent',
    about: 'Turn a task you repeat into a Mansa Agent automation that runs on a schedule.',
    learn: ['How to describe a recurring task', 'How to set the schedule', 'How to review each run'],
    chapters: [['Picking the task', '0:00'], ['Setting the schedule', '0:50'], ['Reviewing a run', '1:45'], ['Editing or pausing', '2:40']],
    more: ['what-is-mansa-agent', 'connecting-email-and-calendar', 'choosing-a-plan'],
  },
  {
    shelf: 'tutorials', slug: 'connecting-email-and-calendar', topic: 'Advanced workflows', title: 'Connecting email and calendar', time: '2:48', photo: 'savanna', screen: 'tools',
    about: 'Connect your email and calendar so Mansa Agent can read, draft and schedule for you.',
    learn: ['How to connect email and calendar', 'What Mansa Agent can and cannot do without approval', 'How to disconnect a tool'],
    chapters: [['Opening agent settings', '0:00'], ['Connecting email', '0:40'], ['Connecting calendar', '1:25'], ['Approving actions', '2:10']],
    more: ['what-is-mansa-agent', 'setting-up-an-automation', 'choosing-a-plan'],
  },
  {
    shelf: 'tutorials', slug: 'choosing-a-plan', topic: 'Admin and teams', title: 'Choosing a plan for your team', time: '2:10', photo: 'night', screen: 'team-week',
    about: 'See which Mansa plan fits each person on your team and how credits work.',
    learn: ['What Free, Plus, Pro and Max include', 'How Mansa Credits pay for Mansa Translate, Mansa Transcribe and Mansa TTS', 'When to talk to sales about custom pricing'],
    chapters: [['The four plans', '0:00'], ['How credits work', '0:55'], ['Custom pricing', '1:40']],
    more: ['setting-up-an-automation', 'connecting-email-and-calendar', 'using-the-mansa-api'],
  },
  {
    shelf: 'tutorials', slug: 'using-the-mansa-api', topic: 'Advanced workflows', title: 'Using the Mansa API', time: '3:40', photo: 'baobab', screen: 'code',
    about: 'Get an API key, make your first request and choose the right endpoint for your product.',
    learn: ['How to create an API key', 'How to call the Chat endpoint with mansa-ai', 'How usage is billed in Mansa Credits'],
    chapters: [['Getting a key', '0:00'], ['Your first request', '0:50'], ['Choosing an endpoint', '2:00'], ['Watching usage', '3:05']],
    more: ['translating-a-document', 'transcribing-an-interview', 'setting-up-an-automation'],
  },

  {
    hold: true, shelf: 'events', slug: 'mansa-for-customer-support', topic: 'Recording', title: 'Mansa for customer support', time: '48:12', host: 'Adaeze Okafor, Kora Bank', photo: 'market', screen: 'order',
    about: 'How Kora Bank’s support team answers customers in Hausa, Yoruba and Pidgin from one inbox, and what they learned in their first three months.',
    learn: ['How to draft replies in the customer’s language', 'How to review and approve replies quickly', 'How to use transcribed calls to coach your team'],
    chapters: [['Introductions', '00:00'], ['Kora Bank’s support setup', '06:30'], ['Live demo', '21:15'], ['Questions and answers', '38:40']],
    more: ['getting-started-with-mansa', 'mansa-agent-for-small-businesses', 'teaching-with-mansa'],
  },
  {
    hold: true, shelf: 'events', slug: 'teaching-with-mansa', topic: 'Recording', title: 'Teaching with Mansa', time: '52:30', host: 'Neema Mollel, Nile Learning', photo: 'seeds', screen: 'swahili',
    about: 'How Nile Learning uses Mansa Chat and Mansa TTS to give students homework help in Swahili and English.',
    learn: ['How to set the right reading level', 'How to create practice questions', 'How to turn lessons into audio'],
    chapters: [['Introductions', '00:00'], ['Homework help in Swahili', '08:10'], ['Audio lessons', '27:45'], ['Questions and answers', '44:00']],
    more: ['getting-started-with-mansa', 'mansa-agent-for-small-businesses', 'mansa-for-customer-support'],
  },
  {
    hold: true, shelf: 'events', slug: 'building-with-the-mansa-api', topic: 'Recording', title: 'Building with the Mansa API', time: '41:05', host: 'Femi Adebayo, Mansa', photo: 'night', screen: 'code',
    about: 'A walkthrough of the Mansa API, from your first request to choosing endpoints and watching usage.',
    learn: ['How to make your first Chat request', 'When to use the Translate, Transcribe and TTS endpoints', 'How billing in Mansa Credits works'],
    chapters: [['Getting a key', '00:00'], ['First request', '07:20'], ['Choosing endpoints', '19:50'], ['Usage and limits', '33:10']],
    more: ['getting-started-with-mansa', 'mansa-agent-for-small-businesses', 'mansa-for-customer-support'],
  },
  {
    hold: true, shelf: 'events', slug: 'voice-notes-in-two-minutes', topic: 'Short session', title: 'Voice notes in two minutes', time: '2:05', host: 'Mansa team', photo: 'meadow', screen: 'speech',
    about: 'Write a message, pick a language and accent, and share it as a voice note.',
    learn: ['How to make and share a voice note'],
    chapters: [['Writing', '0:00'], ['Choosing a voice', '0:50'], ['Sharing', '1:30']],
    more: ['getting-started-with-mansa', 'mansa-agent-for-small-businesses', 'mansa-for-customer-support'],
  },
  {
    hold: true, shelf: 'events', slug: 'reply-in-auto', topic: 'Short session', title: 'Reply in Auto, explained', time: '1:48', host: 'Mansa team', photo: 'baobab', screen: 'ai',
    about: 'How Mansa picks the reply language, and how to choose your own.',
    learn: ['How Reply in Auto works', 'How to set a language'],
    chapters: [['Reply in Auto', '0:00'], ['Choosing a language', '1:00']],
    more: ['getting-started-with-mansa', 'mansa-agent-for-small-businesses', 'mansa-for-customer-support'],
  },
  {
    hold: true, shelf: 'events', slug: 'your-first-automation', topic: 'Short session', title: 'Your first automation', time: '2:30', host: 'Mansa team', photo: 'evening', screen: 'agent',
    about: 'Turn a weekly task into a Mansa Agent automation in a few steps.',
    learn: ['How to describe the task', 'How to set the schedule'],
    chapters: [['The task', '0:00'], ['The schedule', '1:10'], ['Reviewing a run', '1:55']],
    more: ['getting-started-with-mansa', 'mansa-agent-for-small-businesses', 'mansa-for-customer-support'],
  },
];

export type Workshop = { slug: string; title: string; starts: string; minutes: number; about: string; learn: string[]; agenda: [time: string, title: string][]; speakers: [name: string, role: string][]; photo: Photo; screen: string; more: string[]; hold?: true };

// Times are West Africa Time (UTC+1). The Figma calls both dates a Thursday, but 15 and 22 January 2027 are Fridays,
// so the pages leave the weekday out. CONFIRM the dates before opening registration.
const ALL_WORKSHOPS: Workshop[] = [
  {
    hold: true, slug: 'getting-started-with-mansa', title: 'Getting started with Mansa', starts: '2027-01-15T14:00+01:00', minutes: 60, photo: 'grass', screen: 'ai',
    about: 'A live, hands-on introduction to Mansa for anyone new to the platform. We’ll set up an account together, try Mansa Chat in your language, translate a document and make a voice note, with time for your questions at the end.',
    learn: ['How to ask questions in your language and choose the reply language', 'How to translate documents and keep their layout', 'How to turn text into a voice note', 'Where Mansa Agent fits in your day'],
    agenda: [['2:00 PM', 'Welcome and quick tour'], ['2:10 PM', 'Your first chat in Mansa Chat'], ['2:25 PM', 'Translating a document'], ['2:40 PM', 'Voice notes with Mansa TTS'], ['2:50 PM', 'Questions and answers']],
    speakers: [['Ama Owusu', 'Customer Success Lead, Mansa'], ['Chidi Nwosu', 'Product Specialist, Mansa']],
    more: ['mansa-agent-for-small-businesses', 'mansa-for-customer-support', 'teaching-with-mansa'],
  },
  {
    hold: true, slug: 'mansa-agent-for-small-businesses', title: 'Mansa Agent for small businesses', starts: '2027-01-22T11:00+01:00', minutes: 60, photo: 'baobab', screen: 'agent',
    about: 'See how small business owners use Mansa Agent to handle email, scheduling, supplier research and weekly reports, so they can spend more time with customers.',
    learn: ['How to connect email and calendar safely', 'How to hand off supplier research', 'How to set up a weekly report automation', 'How approvals keep you in control'],
    agenda: [['11:00 AM', 'Welcome'], ['11:05 AM', 'What Mansa Agent can do'], ['11:20 AM', 'Live demo: inbox and calendar'], ['11:40 AM', 'Live demo: weekly report automation'], ['11:50 AM', 'Questions and answers']],
    speakers: [['Chidi Nwosu', 'Product Specialist, Mansa'], ['Tunde Adeyemi', 'Operations Manager, Zuri Logistics']],
    more: ['getting-started-with-mansa', 'building-with-the-mansa-api', 'your-first-automation'],
  },
];

// The event recordings and both workshops are on hold (sample hosts and speakers), so the Events page is too. See LAUNCH-HOLD.md.
export const WORKSHOPS = ALL_WORKSHOPS.filter((w) => !w.hold);
// Tutorials without a real video yet wait offstage, so there are no placeholders.
const keptVideos = ALL_VIDEOS.filter((x) => !x.hold && (x.shelf !== 'tutorials' || x.media));
/** The tutorial levels that have videos. */
export const VIDEO_LEVELS = LEVELS.filter((l) => keptVideos.some((x) => x.shelf === 'tutorials' && x.topic === l));
/** True when a session with this slug is on the site. */
export const hasSession = (slug: string) => WORKSHOPS.some((w) => w.slug === slug) || keptVideos.some((x) => x.slug === slug);
export const VIDEOS: Video[] = keptVideos.map((x) => ({ ...x, more: x.more.filter(hasSession) }));

export function whenOf(w: Workshop) {
  const day = (o: Intl.DateTimeFormatOptions) => new Date(w.starts).toLocaleString('en-GB', { timeZone: 'Africa/Lagos', ...o });
  return { date: day({ day: 'numeric', month: 'long', year: 'numeric' }), short: day({ day: 'numeric', month: 'short', year: 'numeric' }), time: `${w.agenda[0][0]} WAT` };
}

/** What a card needs to show any session, live or recorded. */
export type Session = { slug: string; href: string; title: string; label: string; topic: string; note?: string; time: string; photo: Photo; screen: string; image?: string };

export function sessionOf(slug: string): Session {
  const live = WORKSHOPS.find((w) => w.slug === slug);
  if (live) return { slug, href: `/resources/events/${slug}`, title: live.title, label: 'Live workshop', topic: 'Live workshop', note: whenOf(live).short, time: `${live.minutes} min`, photo: live.photo, screen: live.screen };
  const { shelf, title, topic, host, time, photo, screen, media } = VIDEOS.find((v) => v.slug === slug)!;
  return { slug, href: `/resources/${shelf}/${slug}`, title, label: shelf === 'events' ? topic : 'Mansa Academy', topic, note: host ?? topic, time, photo, screen, image: media?.poster };
}
