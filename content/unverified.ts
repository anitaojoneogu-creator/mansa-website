// Customers, logos and scores. Most of it came from the Figma as sample data.
// Anything marked `hold` stays off the site until it is real: see LAUNCH-HOLD.md. The leaderboard numbers are on hold with their page.

import { LANGUAGE_COUNT } from './site';
import type { Photo } from './types';

export const FIGURES = [
  { value: LANGUAGE_COUNT, label: 'African languages' },
  { value: '100B+', label: 'Language tokens' },
  { value: '98%', label: 'API integration success' },
];

// On hold: not shown until the number is confirmed.
export const CUSTOMER_COUNT = '15+';
// The logos Mansa named on 17 Dec 2026, each from the organization's own website. Mansa confirmed on 18 Dec 2026 that all of them may be shown.
// African Languages Lab built Mansa, All Voices is the Lab's own data platform and Base is made by IssakaAI, so only Phrase and Blackbird are outside organizations.
export type Logo = { name: string; src: string; width: number; height: number; label?: boolean };
export const LOGOS: Logo[] = [
  { name: 'Phrase', src: '/logos/phrase.svg', width: 98, height: 30 },
  { name: 'Blackbird', src: '/logos/blackbird.svg', width: 308, height: 64 },
  { name: 'Base', src: '/logos/base.webp', width: 328, height: 120 },
  { name: 'All Voices', src: '/logos/allvoices.webp', width: 120, height: 120, label: true }, // an app icon, so its name sits beside it, as on its own site
  { name: 'African Languages Lab', src: '/logos/alab.webp', width: 622, height: 120 },
];

// From the six "Story" pages, after a real one.
// We Love Plants: the quote, name, photo and result came from Mansa and were confirmed on 18 Dec 2026.
export type Story = { name: string; slug: string; photo: Photo; industry: string; quote: string; person: string; role: string; result: string; avatar?: string; hold?: true };
const ALL_STORIES: Story[] = [
  { name: 'We Love Plants', slug: 'we-love-plants', photo: 'grass', industry: 'Agriculture', quote: 'We use Mansa to find more harvest information on our plants.', person: 'Evangeline Ndukwe', role: 'We Love Plants community, on Base', result: 'Members find harvest advice for their plants in minutes, not days.', avatar: 'avatar-evangeline' },
  { hold: true, name: 'Kora Bank', slug: 'kora-bank', photo: 'market', industry: 'Banking', quote: 'We answer customers in Hausa, Yoruba and Pidgin from one inbox now. Replies that took a day go out in minutes.', person: 'Adaeze Okafor', role: 'Head of Customer Experience', result: 'Replies to customers in local languages are 62% faster.' },
  { hold: true, name: 'Savanna Health', slug: 'savanna-health', photo: 'hills', industry: 'Healthcare', quote: 'Patients finally understand their discharge notes. We read them aloud in their own language at the bedside.', person: 'Dr. Halima Bello', role: 'Medical Director', result: 'Three times as many patients helped in their own language.' },
  { hold: true, name: 'Lumo Telecom', slug: 'lumo-telecom', photo: 'dusk', industry: 'Telecoms', quote: 'We launched in four new markets without hiring four new teams. Mansa kept our tone in every language.', person: 'Wanjiru Kamau', role: 'Marketing Director', result: 'Launches in new markets are 71% faster.' },
  { hold: true, name: 'Zuri Logistics', slug: 'zuri-logistics', photo: 'evening', industry: 'Logistics', quote: 'Mansa Agent sends our weekly report in English and Yoruba every Monday, before anyone is in the office.', person: 'Tunde Adeyemi', role: 'Operations Manager', result: 'Managers save 12 hours every week on reporting.' },
  { hold: true, name: 'Nile Learning', slug: 'nile-learning', photo: 'baobab', industry: 'Education', quote: 'Our students ask questions in Swahili and get answers they can follow. Homework help finally feels fair.', person: 'Neema Mollel', role: 'Academic Lead', result: '2.5 times as many questions answered after school.' },
  { hold: true, name: 'Sahel Agro', slug: 'sahel-agro', photo: 'seeds', industry: 'Agriculture', quote: 'Our field team records interviews in three languages. Mansa turns them into clean notes before we leave the village.', person: 'Kwame Mensah', role: 'Research Lead', result: '90% of field notes are ready the same day.' },
];
// The six sample customers are on hold (LAUNCH-HOLD.md), so the site shows only We Love Plants.
export const STORIES = ALL_STORIES.filter((s) => !s.hold);

// Word error rate in percent, from the table on the Leaderboard page.
export const MODELS = ['Mansa', 'GPT', 'Gemini', 'Claude'] as const;
export type Benchmark = {
  id: string; name: string; about: string; title: string; metric: string;
  rows?: { language: string; scores: [number, number, number, number] }[];
};
export const BENCHMARKS: Benchmark[] = [
  {
    id: 'mixing', name: 'Language mixing', about: 'Code-switched speech', title: 'Speech recognition with language mixing',
    metric: 'Metric: word error rate, lower is better. Tested on held-out recordings where speakers switch between English and their language.',
    rows: [
      { language: 'Yoruba', scores: [18.4, 31.2, 35.7, 42.9] },
      { language: 'Hausa', scores: [16.9, 28.4, 33.1, 39.5] },
      { language: 'Igbo', scores: [20.3, 34.8, 37.2, 45.1] },
      { language: 'Swahili', scores: [12.7, 19.6, 22.4, 27.8] },
      { language: 'Twi', scores: [22.5, 39.1, 41.6, 48.3] },
    ],
  },
  // The Figma has no numbers for these three.
  { id: 'languages', name: 'African languages', about: 'Speech recognition', title: 'Speech recognition in African languages', metric: 'Metric: word error rate, lower is better.' },
  { id: 'speech', name: 'Text to speech', about: 'Naturalness', title: 'How natural the voices sound', metric: 'Metric: average rating from native listeners, higher is better.' },
  { id: 'accents', name: 'Accented English', about: 'Recognition', title: 'English spoken with African accents', metric: 'Metric: word error rate, lower is better.' },
];

// The overall ranking on the Leaderboard page. The Figma has numbers for translation only.
export const RANKED_ON = 'December 2026';
export type Ranked = { model: string; provider: string; score: number; languages: string; ours?: boolean };
export const RANKINGS: { id: string; name: string; metric: string; rows?: Ranked[] }[] = [
  {
    id: 'translation', name: 'Translation', metric: 'chrF++ across all languages, higher is better',
    rows: [
      { model: 'Mansa AI', provider: 'African Languages Lab', score: 41.8, languages: LANGUAGE_COUNT, ours: true },
      { model: 'GPT', provider: 'OpenAI', score: 34.6, languages: '31' },
      { model: 'Gemini', provider: 'Google', score: 33.9, languages: '38' },
      { model: 'Claude', provider: 'Anthropic', score: 32.1, languages: '29' },
      { model: 'Llama', provider: 'Meta', score: 24.7, languages: '22' },
      { model: 'NLLB-200', provider: 'Meta', score: 23.9, languages: '55' },
    ],
  },
  { id: 'stt', name: 'Speech to text', metric: 'Word error rate, lower is better' },
  { id: 'tts', name: 'Text to speech', metric: 'Mean opinion score, higher is better' },
  { id: 'chat', name: 'Chat', metric: 'AfroBench score, higher is better' },
];
