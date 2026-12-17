import type { IconName } from '@/components/ui';

export type Action = { label: string; href: string };
export type Tone = 'paper' | 'cream' | 'sand' | 'dark';

/** The photos in public/img: photo-<name>.webp behind titles and product screens, thumb-<name>.webp in lists. */
export type Photo = 'market' | 'hills' | 'savanna' | 'pottery' | 'night' | 'grass' | 'evening' | 'gourds' | 'hands' | 'baobab' | 'seeds' | 'dusk' | 'meadow';

type Said = { label: string; text: string; lang?: string };

/** One of the two cards in Mansa Translate, Mansa Transcribe, Mansa Interpret and Mansa TTS. The top one is white, the bottom one sand. */
export type Card = {
  label: string; // the small grey word: From, Record, Speak, Text
  language?: string;
  text?: string;
  lang?: string;
  note?: string; // the English, when the language isn't English
  lines?: { at: string; text: string }[]; // a transcript with times
  next?: string; // Mansa Interpret only: what this side says or hears in the second turn
  audio?: string; // the length of a recording
  file?: [name: string, note: string];
  button?: string;
  mic?: boolean;
};
/** Half of Mansa Interpret's face-to-face screen. */
export type FaceSide = { language: string; text: string; lang?: string };

/** One piece of a product screen. */
export type Block =
  | { kind: 'bubble'; side: 'in' | 'out'; label?: string; text: string; lang?: string; note?: string; noteLang?: string }
  | { kind: 'file'; text: string; note: string }
  | { kind: 'cards'; top: Card; bottom: Card }
  | { kind: 'face'; top: FaceSide; bottom: FaceSide }
  | { kind: 'wave'; time: string }
  | ({ kind: 'line' } & Said)
  | { kind: 'passage'; label?: string; text: string; lang?: string; note?: string }
  | { kind: 'task'; text: string; note: string }
  | { kind: 'check'; text: string }
  | { kind: 'buttons'; items: string[] }
  | { kind: 'tags'; items: string[] }
  | { kind: 'facts'; items: [name: string, value: string][] }
  | { kind: 'rules'; items: { text: string; note?: string; status?: string; state?: 'good' | 'warn' }[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'bars'; items: [name: string, value: number][] }
  | { kind: 'code'; text: string };

export type ScreenData = { title: string; badge?: string; live?: boolean; look?: 'code' | 'news'; blocks: Block[] };

/** What sits beside or inside a section. Screen names come from content/screens.ts. */
export type Media = { screen: string; photo?: Photo };

export type Item = {
  title: string;
  text?: string;
  icon?: IconName;
  tag?: string; // small product name or status
  label?: string; // mono line above the title
  action?: Action;
  links?: Action[];
  points?: string[];
  media?: Media;
};

/** A scroll story from components/Stories.tsx tells this section instead of its usual layout. */
type Story = { told?: 'passing' | 'deck' | 'journey' | 'listening' | 'stops' | 'ringing' };
type Head = { id?: string; tone?: Tone; label?: string; icon?: IconName; title?: string; text?: string; actions?: Action[] };

export type Section =
  | ({ kind: 'hero'; media?: Media; photo?: Photo; note?: string; big?: boolean } & Head)
  | { kind: 'logos'; text?: string; count?: number; id?: string; tone?: Tone }
  | ({ kind: 'features'; items: Item[]; columns?: 2 | 3 | 4; look?: 'plain' | 'card' | 'rule' | 'numbered'; center?: boolean } & Head)
  | ({ kind: 'media'; items: Item[]; columns?: 2 | 3 | 4 | 6; center?: boolean; boxed?: boolean } & Story & Head)
  | ({ kind: 'alternate'; items: Item[] } & Head)
  | ({ kind: 'list'; items: Item[]; center?: boolean } & Head)
  | ({ kind: 'split'; items?: Item[]; media?: Media; flip?: boolean; boxed?: boolean } & Story & Head)
  | ({ kind: 'sidetabs'; items: Item[] } & Head)
  | ({ kind: 'tabs'; items: (Item & { id: string; name: string })[]; center?: boolean; boxed?: boolean } & Story & Head)
  | ({ kind: 'tiles'; items: { letter: string; title: string; text: string; lang?: string; href?: string }[] } & Head)
  | ({ kind: 'examples'; items: Example[] } & Head)
  | ({ kind: 'faq'; items?: Question[]; groups?: { id: string; name: string; items: Question[] }[] } & Head)
  | { kind: 'quote'; story: string; id?: string; tone?: Tone }
  | ({ kind: 'quotes'; stories: string[] } & Head)
  | ({ kind: 'stats'; items: [value: string, label: string][] } & Head)
  | ({ kind: 'cta'; photo?: Photo; look?: 'photo' | 'glow' } & Head)
  | { kind: 'custom'; name: string }; // drawn by the page itself

export type Question = [question: string, answer: string];

/** A worked example on the capability pages: what someone asked, and what Mansa did. */
export type Example = { id: string; tone: 'sand' | 'blush' | 'olive'; title: string; text: string; tags: string[]; prompt: string; screen: string; point: string; detail: string; photo: Photo };

export type Page = { title: string; description: string; crumbs?: Action[]; sections: Section[] };
