import Link from 'next/link';
import { type ComponentProps, type CSSProperties, Fragment, type ReactNode } from 'react';
import { file } from '@/content/site';

const PATHS = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  out: 'M7 17 17 7M9 7h8v8',
  down: 'm6 9 6 6 6-6',
  swap: 'M4 9h15l-3.5-3.5M20 15H5l3.5 3.5',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  menu: 'M4 8h16M4 16h16',
  close: 'm6 6 12 12M18 6 6 18',
  play: 'M8 5.5v13l10.5-6.5z',
  pause: 'M8.5 6v12M15.5 6v12',
  chat: 'M7.9 20A9 9 0 1 0 4 16.1L2.5 21.5z',
  bot: 'M12 8V4.5M6.5 8h11A2.5 2.5 0 0 1 20 10.5v6.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17v-6.5A2.5 2.5 0 0 1 6.5 8ZM9 13.2v1M15 13.2v1',
  mic: 'M12 3a3 3 0 0 1 3 3v5.5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21',
  translate: 'M3 6h10M8 3.5V6M4.5 12.5C8 11.5 10.5 9 11 6M5.5 6c.6 2.7 2.7 5 5.5 6.2M12.5 21l4.5-9.5L21.5 21M14 18h6',
  wave: 'M3.5 11v2M7 8.5v7M10.5 5v14M14 8v8M17.5 10v4M21 11.5v1',
  speaker: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z',
  code: 'm8.5 7-5 5 5 5M15.5 7l5 5-5 5',
  user: 'M12 4a3.8 3.8 0 1 0 0 7.6A3.8 3.8 0 0 0 12 4ZM5 20.5c0-3.7 3.1-6 7-6s7 2.3 7 6',
  link: 'M10 13.5a4.2 4.2 0 0 0 6.3.5l2.7-2.7a4.25 4.25 0 0 0-6-6L11.5 6.8M14 10.5a4.2 4.2 0 0 0-6.3-.5L5 12.7a4.25 4.25 0 0 0 6 6l1.5-1.5',
  file: 'M7 3.5h6.5L18.5 8.5v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM13.5 3.5v5h5',
  quote: 'M5 6h5v6.5c0 2.7-1.6 4.5-4.5 5M14 6h5v6.5c0 2.7-1.6 4.5-4.5 5',
  x: 'M4 4l16 16M20 4 4 20',
  tiktok: 'M13.5 3.5V15.5a3.8 3.8 0 1 1-3.8-3.8M13.5 3.5c.3 2.9 2.2 4.7 5 5',
  youtube: 'M6 5.5h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3ZM10.5 9.3v5.4L15 12z',
  instagram: 'M7.5 3.5h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4ZM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM16.75 7.25h.01',
  linkedin: 'M5.5 3.5h13a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM8 10.5V17M8 7.25v.01M11.75 17v-6.5M11.75 13.5a2.75 2.75 0 0 1 5.5 0V17',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  calendar: 'M5 5.5h14A1.5 1.5 0 0 1 20.5 7v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5ZM3.5 10h17M8 3.5v4M16 3.5v4',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2',
  shield: 'M12 3.5 5 6v5.5c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V6z',
  lock: 'M6.5 10.5h11A1.5 1.5 0 0 1 19 12v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19v-7a1.5 1.5 0 0 1 1.5-1.5ZM8 10.5V8a4 4 0 0 1 8 0v2.5',
  users: 'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5M16 5.3a3.5 3.5 0 0 1 0 6.4M18 15c2.1.7 3.5 2.6 3.5 5',
  book: 'M6.5 4H19v13H6.5A2.5 2.5 0 0 0 4 19.5v-13A2.5 2.5 0 0 1 6.5 4ZM4 19.5A1.5 1.5 0 0 0 5.5 21H19v-4',
  spark: 'M12 3c.8 5.2 3.8 8.2 9 9-5.2.8-8.2 3.8-9 9-.8-5.2-3.8-8.2-9-9 5.2-.8 8.2-3.8 9-9Z',
  chart: 'M4 20h16M7 16v-5M12 16V6M17 16V8',
  bank: 'M4 9.5 12 4l8 5.5zM5.5 20h13M7 12.5v5M12 12.5v5M17 12.5v5',
  phone: 'M6.5 3.5h3l1.5 4L9 9a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z',
  mail: 'M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5ZM3.5 7l8.5 6 8.5-6',
  grid: 'M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z',
  layers: 'm12 4 9 4.5-9 4.5-9-4.5zM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5',
  download: 'M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14',
  copy: 'M9 8.5h9.5v12H9zM15 8.5v-5H5.5v12H9',
  share: 'M12 15V4M8 7.5l4-4 4 4M5 13v6.5h14V13',
  plus: 'M12 5v14M5 12h14',
  image: 'M5 4.5h14v15H5zM5 16l4.5-4.5L13 15l2-2 4 4M15 8.5v.1',
  sheet: 'M5 4.5h14v15H5zM5 9.5h14M5 14.5h14M11 4.5v15',
  pen: 'm5 19 1-4L16.5 4.5l3 3L9 18zM14 7l3 3',
  star: 'm12 4 2.4 5.1 5.6.7-4.1 3.8 1.1 5.5-5-2.7-5 2.7 1.1-5.5L4 9.8l5.6-.7z',
  keyboard: 'M3.5 7h17v10h-17zM7 10.5h.1M10.5 10.5h.1M14 10.5h.1M17 10.5h.1M8.5 14h7',
  cap: 'm12 5 10 4.5-10 4.5L2 9.5zM6.5 12v4.5c3 2.3 8 2.3 11 0V12',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM7 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z',
  branch: 'M7 4v11M7 15a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17 9.5c0 4-4 5.5-7.7 6.8',
  up: 'M12 19V5M6 11l6-6 6 6',
  switch: 'M8 5v14M8 19l-3.5-3.5M16 19V5M16 5l3.5 3.5',
  thumb: 'M7.5 11v9M7.5 11l4-7.5a2.2 2.2 0 0 1 2.2 2.6L13 10h5.2a2 2 0 0 1 2 2.4l-1.2 6a2 2 0 0 1-2 1.6H4.5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z',
  retry: 'M4.5 5v4.5H9M4.8 9.5A8 8 0 1 1 4 13',
  upload: 'M12 15V4.5M8 8l4-3.5L16 8M5.5 13.5v5h13v-5',
  stop: 'M7.5 7.5h9v9h-9z',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} fill={name === 'play' || name === 'stop' ? 'currentColor' : undefined} />
    </svg>
  );
}

/** Every link on the site. Pages of this site load without a full refresh; anything else is a normal link. */
export function Go({ href, ...rest }: Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
  return href.startsWith('/') ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;
}

type ButtonProps = { href: string; variant?: 'primary' | 'dark' | 'outline' | 'light' | 'ghost' | 'quiet' | 'gold'; size?: 'sm' | 'md' | 'lg'; arrow?: boolean; children: ReactNode };

export function ButtonLink({ href, variant = 'primary', size = 'md', arrow, children }: ButtonProps) {
  return (
    <Go className={`btn btn-${variant} btn-${size}`} href={href}>
      {children} {arrow && <Icon name="arrow" />}
    </Go>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Go className="text-link" href={href}>{children} <Icon name={href.startsWith('http') ? 'out' : 'arrow'} /></Go>;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="chip">{children}</span>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mono eyebrow">{children}</p>;
}

/** Text that may be in an African language. Sets the language for screen readers and a font that has every letter. */
export function Phrase({ lang, children }: { lang?: string; children: ReactNode }) {
  if (!lang) return <>{children}</>;
  return <span lang={lang} className={lang === 'pcm' ? undefined : 'african'}>{children}</span>;
}

/** A line of text whose words move one after another. `from` is the place of its first word, when a line is in two parts. */
export function Words({ children, from = 0 }: { children: string; from?: number }) {
  return children.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="word" style={{ '--n': from + i } as CSSProperties}>{word}</span></Fragment>);
}

const VOICES = 4;

/**
 * The waveform. `progress` (0 to 1) fills it from the left. `live` makes it move like a voice; false holds it still.
 * A live wave is four sets of bars, one in every four, and each set moves as one piece. Moving every bar by itself slowed scrolling.
 */
export function Wave({ bars = 40, progress = 1, live }: { bars?: number; progress?: number; live?: boolean }) {
  const all = Array.from({ length: bars }, (_, i) => {
    const height = Math.round(14 + 86 * Math.abs(Math.sin(i * 0.23 + 0.2) * Math.cos(i * 0.071 + 0.5)));
    const place = live === undefined ? undefined : { left: `${((i / (bars - 1)) * 100).toFixed(2)}%`, top: `${(100 - height) / 2}%` };
    return <i key={i} data-on={i < progress * bars} style={{ height: `${height}%`, ...place }} />;
  });
  return (
    <span className="wave" data-live={live} aria-hidden="true">
      {live === undefined ? all : Array.from({ length: VOICES }, (_, v) => <span key={v}>{all.filter((_, i) => i % VOICES === v)}</span>)}
    </span>
  );
}

/** Mansa's mark, drawn from the logo. */
export function Mark() {
  return <svg className="mark" viewBox="0 0 56 49" aria-hidden="true"><path d="M0 49V0h56v49h-8V8H8v41zM16 13.5h8V41h8V13.5h8V49H16z" fill="currentColor" /></svg>;
}

export function Logo({ width = 128 }: { width?: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- already sized, nothing to optimise
  return <img className="logo" src={file('/img/logo.webp')} alt="Mansa" width={width} height={Math.round((width * 342) / 1696)} />;
}
