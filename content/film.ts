// The Mansa film. The hero plays the five conversations from the full film, silent, with the film's own captions, at full resolution. How it works: "The film" in DESIGN.md.
// Every phrase below is what the film's own screens show. A native speaker should check them before launch.

import { file } from './site';

export const FILM = {
  title: 'Breaking language barriers', time: '1:25', spoken: '1 minute 25 seconds',
  // The browser takes the first one it can play.
  cut: [
    { src: file('/video/mansa-film-light.mp4'), media: '(max-width: 48rem)' },
    { src: file('/video/mansa-film.mp4') },
  ],
  // Where the conversations are in the full film, in seconds. The hero plays from `start` to `end` and jumps over `skip`, then starts again.
  start: 33.1, end: 76.75, skip: [66.79, 69.67] as const,
  still: file('/img/film-hero.webp'),
  full: file('/video/mansa-film.mp4'), light: file('/video/mansa-film-light.mp4'), poster: file('/img/film-poster.webp'),
};

export type Line = { who: string; text: string; lang?: string };
/** `from`: the second the conversation starts, counted from `FILM.start` with the skipped part left out. `reply`: the second Mansa answers. */
export type Conversation = { from: number; reply: number; people: string; languages: [string, string]; facts: [string, string, string, string]; said: Line[]; heard: Line };

export const CONVERSATIONS: Conversation[] = [
  {
    from: 0, reply: 4.63, people: 'Musa and Bisi', languages: ['Hausa', 'Yoruba'],
    facts: ['Hausa to Yoruba', 'Phone call from Kano', 'Keeps amount and day', 'Speak Yoruba to Bisi'],
    said: [{ who: 'Hausa', text: 'Buhu ɗari, a kawo su zuwa ranar Juma’a. Mun yi yarjejeniya.', lang: 'ha' }, { who: 'Meaning', text: 'One hundred sacks, delivered by Friday. We have a deal.' }],
    heard: { who: 'Yoruba', text: 'Àpò ọgọ́rùn-ún, a ó fi ránṣẹ́ ní ọjọ́ Jimọ̀. A ti fohùn ṣọ̀kan.', lang: 'yo' },
  },
  {
    from: 9.58, reply: 14.83, people: 'Mama Ngozi and her nurse', languages: ['Igbo', 'English'],
    facts: ['Igbo to English', 'Visit to a clinic', 'Keeps the place and the days', 'Speak English to the nurse'],
    said: [{ who: 'Igbo', text: 'Mgbu ahụ dị ebe a, n’obi m. O malitere ụbọchị atọ gara aga.', lang: 'ig' }],
    heard: { who: 'English', text: 'The pain is here, in my chest. It started three days ago.' },
  },
  {
    from: 18.13, reply: 22.08, people: 'Selam and Wanjiru', languages: ['Amharic', 'Swahili'],
    facts: ['Amharic to Swahili', 'Dress fitting', 'Keeps the word “exactly”', 'Speak Swahili to Wanjiru'],
    said: [{ who: 'Amharic', text: 'እንደዚህ ፎቶ ያለ ቀሚስ በትክክል እፈልጋለሁ።', lang: 'am' }, { who: 'Meaning', text: 'I want the dress exactly like this picture.' }],
    heard: { who: 'Swahili', text: 'Nataka gauni liwe sawa kabisa na hili kwenye picha.', lang: 'sw' },
  },
  {
    from: 27.83, reply: 30.38, people: 'Pastor Elikem and Dzifa', languages: ['Twi', 'Ewe'],
    facts: ['Twi to Ewe', 'Church service', 'Keeps “every one of us”', 'Speak Ewe to Dzifa'],
    said: [{ who: 'Twi', text: 'Onyankopɔn asɛm yɛ yɛn nyinaa dea.', lang: 'ak' }, { who: 'Meaning', text: 'God’s word is for every one of us.' }],
    heard: { who: 'Ewe', text: 'Nunya la ƒe Mawu nye na wòawo katã.', lang: 'ee' },
  },
  {
    from: 33.67, reply: 37.04, people: 'Kwame and Nana', languages: ['English', 'Twi'],
    facts: ['English to Twi', 'Family conversation', 'Keeps the name “Nana”', 'Speak Twi to Nana'],
    said: [{ who: 'English', text: 'Nana, I understand you. Tell me the story again.' }],
    heard: { who: 'Twi', text: 'Nana, mete wo ase. Ka asɛm no bio ma me.', lang: 'ak' },
  },
];
