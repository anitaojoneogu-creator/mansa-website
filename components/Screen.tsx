import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { file } from '@/content/site';
import { SCREENS } from '@/content/screens';
import type { Block, Card, FaceSide, Media, Photo, ScreenData } from '@/content/types';
import { Play } from './Play';
import { Icon, type IconName, Phrase } from './ui';

// Product screens. They copy the real Mansa app (warm white, white card on top, sand card below, dark bubbles) and play like
// someone is using it. This file decides when each part happens; styles/screens.css decides how it moves.

/* ---------- Timing, in seconds ---------- */

const typing = (text = '') => Math.min(1.4, 0.4 + text.length * 0.02);
const reading = (text = '') => Math.min(1.8, 0.5 + text.length * 0.012);

/** Is this a chat with Mansa Chat or Mansa Agent? Then it has a message box, and replies have no bubble. */
const isChat = (title: string, blocks: Block[]) => /^Mansa (Chat|Agent)/.test(title) || blocks.some((b) => b.kind === 'bubble' && b.side === 'out' && !b.label);

type Cue = { at: number; for: number; then?: number[] };

/** When every block starts, and how long the whole screen takes. */
function cues(blocks: Block[], chat: boolean) {
  let now = 0.4;
  const list = blocks.map((b): Cue => {
    const start = now;
    const take = (seconds: number, length = seconds): Cue => { now += seconds; return { at: start, for: length }; };
    switch (b.kind) {
      case 'bubble': {
        if (!chat) return take(0.7 + reading(b.text) * 0.5, 0.4);
        if (b.side === 'in') return take(1 + reading(b.text), reading(b.text));
        const type = typing(b.text);
        now += type + 0.5;
        return { at: start + type, for: type };
      }
      case 'cards': {
        // The top card is filled in, then the bottom one answers. With `next`, the other side then speaks.
        const top = b.top.audio ? 1.2 : typing(b.top.text);
        const press = b.top.button ? 0.4 : 0.15;
        const answer = b.bottom.audio ? 1.4 : reading(b.bottom.text ?? b.bottom.lines?.map((l) => l.text).join(''));
        const then = [start + top, start + top + press, answer];
        now = start + top + press + answer + 0.3;
        if (b.bottom.next) {
          const reply = now + 1.2, said = typing(b.bottom.next);
          then.push(reply, said, reply + said + 0.15, reading(b.top.next));
          now = reply + said + 0.15 + reading(b.top.next) + 0.3;
        }
        return { at: start, for: top, then };
      }
      case 'face': {
        const said = typing(b.top.text) + 0.4, answer = reading(b.bottom.text);
        now += said + 0.3 + answer + 0.3;
        return { at: start, for: said, then: [start + said + 0.3, answer] };
      }
      case 'check': return take(0.7);
      case 'rules': return take(0.4 + b.items.length * 0.16, 0.16);
      case 'table': return take(0.4 + b.rows.length * 0.16, 0.16);
      case 'facts': return take(0.4 + b.items.length * 0.16, 0.16);
      case 'bars': return take(1.2, 0.1);
      case 'code': return take(1.6);
      case 'wave': return take(0.7, 1.6);
      case 'passage': return take(0.4 + reading(b.text), reading(b.text));
      case 'line': return take(0.6, 0.5);
      default: return take(0.5);
    }
  });
  return { list, seconds: now + 0.3 };
}

const s = (seconds: number) => `${seconds.toFixed(2)}s`;
const styleOf = ({ at, for: length, then = [] }: Cue, pace: number) =>
  ({ '--at': s(at * pace), '--for': s(length * pace), ...Object.fromEntries(then.map((t, i) => [`--t${i + 1}`, s(t * pace)])) }) as CSSProperties;

/** How long a screen plays, so its player knows when it's finished. Small pictures play within five seconds. */
export function secondsOf({ title, blocks }: Pick<ScreenData, 'title' | 'blocks'>, quick?: boolean) {
  const { seconds } = cues(blocks, isChat(title, blocks));
  return quick ? Math.min(4.8, seconds) : seconds;
}

/* ---------- Parts of the app ---------- */

const Pill = ({ children }: { children: ReactNode }) => <span className="app-pill">{children}<Icon name="down" /></span>;
const Audio = ({ time, clear }: { time: string; clear?: boolean }) => (
  <div className="s-audio"><i className="app-dark"><Icon name="play" /></i><Icon name="wave" /><span>{time}</span>{clear && <i className="app-x"><Icon name="close" /></i>}</div>
);
const Mic = ({ label }: { label: string }) => <p className="s-mic"><i><Icon name="mic" /></i><small>{label}</small></p>;

function CardView({ card, side }: { card: Card; side: 'top' | 'bottom' }) {
  const { label, language, text, lang, note, lines, next, audio, file, button, mic } = card;
  return (
    <div className="s-card" data-side={side}>
      <b>{label}</b>
      {language && <p className="s-card-row"><Pill>{language}</Pill>{side === 'top' && !mic && <i className="app-x"><Icon name={audio || file ? 'upload' : 'close'} /></i>}</p>}
      {file && <div className="s-file act"><Icon name="file" /><strong>{file[0]}</strong><span>{file[1]}</span></div>}
      {audio && <Audio time={audio} clear={side === 'top'} />}
      {text && (
        <div className="s-said">
          <p className="act said"><Phrase lang={lang}>{text}</Phrase></p>
          {next && <p className="said next"><Phrase lang={lang}>{next}</Phrase></p>}
        </div>
      )}
      {lines && <ol>{lines.map((l, i) => <li key={l.at} className="act" style={{ '--i': i } as CSSProperties}><time>{l.at}</time><Phrase lang={lang}>{l.text}</Phrase></li>)}</ol>}
      {note && <small className="act note-line">{note}</small>}
      {button && <p className="app-wide"><Icon name="up" />{button}</p>}
      {mic && <Mic label="Tap to speak" />}
    </div>
  );
}

const FaceHalf = ({ side, speaker, far }: { side: FaceSide; speaker: string; far?: boolean }) => (
  <div data-far={far}>
    <p className="s-card-row"><Pill>{side.language}</Pill><small>{speaker}</small></p>
    <p className="act said"><Phrase lang={side.lang}>{side.text}</Phrase></p>
    <Mic label={`Tap and speak ${side.language}`} />
  </div>
);

const nth = (i: number) => ({ '--i': i }) as CSSProperties;

function BlockView({ block, chat, last }: { block: Block; chat: boolean; last: boolean }) {
  switch (block.kind) {
    case 'bubble':
      if (chat && block.side === 'in') {
        return (
          <div className="reply">
            <p className="thoughts act">Thoughts<Icon name="down" /></p>
            <p className="act said"><Phrase lang={block.lang}>{block.text}</Phrase></p>
            {block.note && <small className="act note-line"><Phrase lang={block.noteLang}>{block.note}</Phrase></small>}
            {last && <p className="reply-tools act">{(['thumb', 'thumb', 'retry', 'copy', 'speaker'] as IconName[]).map((name, i) => <Icon key={i} name={name} />)}</p>}
          </div>
        );
      }
      return (
        <div className={`bubble act ${block.side}`}>
          {!chat && block.label && <b>{block.label}</b>}
          <p><Phrase lang={block.lang}>{block.text}</Phrase></p>
          {block.note && <small><Phrase lang={block.noteLang}>{block.note}</Phrase></small>}
        </div>
      );
    case 'cards':
      return <div className="s-cards"><CardView card={block.top} side="top" />{!block.top.audio && !block.bottom.audio && <i className="app-switch"><Icon name="switch" /></i>}<CardView card={block.bottom} side="bottom" /></div>;
    case 'face':
      // The far half faces the other person, as it does in the app.
      return <div className="s-face"><FaceHalf side={block.top} speaker="Speaker A" far /><p className="s-face-bar"><Icon name="swap" />Face-to-face mode</p><FaceHalf side={block.bottom} speaker="Speaker B" /></div>;
    case 'file':
      return <div className="s-file act"><Icon name="file" /><strong>{block.text}</strong><span>{block.note}</span></div>;
    case 'wave':
      return <Audio time={block.time} />;
    case 'line':
      return <div className="s-line act"><b>{block.label}</b><p><Phrase lang={block.lang}>{block.text}</Phrase></p></div>;
    case 'passage':
      return <div className="s-passage act">{block.label && <b>{block.label}</b>}<p className="act said"><Phrase lang={block.lang}>{block.text}</Phrase></p>{block.note && <small className="act note-line">{block.note}</small>}</div>;
    case 'task':
      return <div className="s-task act"><strong>{block.text}</strong><span>{block.note}</span></div>;
    case 'check':
      return <div className="s-check act"><span>{block.text}</span><i><Icon name="check" /></i></div>;
    case 'buttons': // pictures of buttons, not real ones
      return <div className="s-buttons act">{block.items.map((b) => <span key={b}>{b}</span>)}</div>;
    case 'tags':
      return <div className="s-tags act">{block.items.map((t) => <span key={t}>{t}</span>)}</div>;
    case 'facts':
      return <dl className="s-rows">{block.items.map(([name, value], i) => <div key={name} className="act" style={nth(i)}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;
    case 'rules':
      return (
        <ul className="s-rows">
          {block.items.map((r, i) => <li key={r.text} className="act" style={nth(i)}><p>{r.text}{r.note && <small>{r.note}</small>}</p>{r.status && <span className="status" data-state={r.state}>{r.status}</span>}</li>)}
        </ul>
      );
    case 'table':
      return (
        <table className="s-table">
          <thead><tr>{block.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, r) => <tr key={row[0]} className="act" style={nth(r)}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      );
    case 'bars':
      return (
        <dl className="s-bars">
          {block.items.map(([name, value], i) => <div key={name} style={nth(i)}><dt>{name}</dt><dd><i style={{ width: `${value * 2.2}%` }} />{value}%</dd></div>)}
        </dl>
      );
    case 'code':
      return <pre className="s-code"><code className="act said">{block.text}</code></pre>;
  }
}

/** Everything under the title bar: the conversation or cards, and the message box in a chat. */
export function Blocks({ title = '', blocks, quick }: { title?: string; blocks: Block[]; quick?: boolean }) {
  const chat = isChat(title, blocks);
  const { list, seconds } = cues(blocks, chat);
  const pace = quick ? Math.min(1, 4.8 / seconds) : 1;
  const lastReply = blocks.findLastIndex((b) => b.kind === 'bubble' && b.side === 'in');
  return (
    <>
      <div className="blocks">
        {blocks.map((block, i) => <div key={i} className="block" style={styleOf(list[i], pace)}><BlockView block={block} chat={chat} last={i === lastReply} /></div>)}
      </div>
      {chat && (
        <div className="composer">
          <Icon name="plus" />
          <p><span>{title.startsWith('Mansa Chat') ? 'Ask Mansa' : 'Ask your agent'}</span>{blocks.map((b, i) => b.kind === 'bubble' && b.side === 'out' && <span key={i} className="typed" aria-hidden="true" style={styleOf(list[i], pace)}><Phrase lang={b.lang}>{b.text}</Phrase></span>)}</p>
          <Icon name="mic" />
          <i className="app-dark"><Icon name="up" /></i>
        </div>
      )}
    </>
  );
}

/** One screen of the app. Mansa Chat shows the reply mode in its title bar; the others show their name. */
export function Screen({ title, badge, live, look, blocks, quick }: ScreenData & { quick?: boolean }) {
  const mode = title === 'Mansa Chat' && badge;
  return (
    <div className="screen" data-look={look}>
      <div className="screen-top">
        {look === 'code' ? <i className="window-dots" /> : !look && <i className="app-round"><Icon name="menu" /></i>}
        <strong className={mode ? 'sr-only' : undefined}>{title}</strong>
        {mode && <span className="app-mode"><Icon name="sliders" />{mode}<Icon name="down" /></span>}
        {!look && <i className="app-round"><Icon name="pen" /></i>}
      </div>
      {badge && !mode && <p className="app-note" data-live={live || undefined}>{badge}</p>}
      <Blocks title={title} blocks={blocks} quick={quick} />
    </div>
  );
}

/** A photo that fills its box. Photos here are decoration, so they have no alt text. */
export function Picture({ name, sizes = '(max-width: 48rem) 100vw, 75rem', first }: { name: string; sizes?: string; first?: boolean }) {
  return <Image src={file(`/img/${name}.webp`)} alt="" fill sizes={sizes} preload={first} quality={90} />;
}

/**
 * A product screen on a photo, or on a sand panel when there is no photo. The screen shrinks to suit its box, and plays in view.
 * `decorative` hides it from screen readers, for small pictures whose caption already says what they show. Those play once.
 */
export function Scene({ screen, photo, decorative, first, sizes }: Media & { decorative?: boolean; first?: boolean; sizes?: string }) {
  const data = SCREENS[screen];
  return (
    <div className="scene" inert={decorative}>
      {photo && <Picture name={`photo-${photo}`} first={first} sizes={sizes} />}
      <Play seconds={secondsOf(data, decorative)} loop={!decorative} first={first}><Screen {...data} quick={decorative} /></Play>
    </div>
  );
}

type PosterProps = { photo: Photo; screen: string; title: string; label?: string; time?: string; big?: boolean; image?: string };

/** The still for a video: a dark photo, the product screen and the title. It's a picture; the link or button goes next to it. */
export function Poster({ photo, screen, title, label = 'Mansa', time, big, image }: PosterProps) {
  const data = SCREENS[screen];
  // A real video shows its own frame, which already has the title in it.
  if (image) return (
    <div className="poster" data-big={big} data-frame inert>
      <img src={file(image)} alt="" width={1920} height={1080} loading={big ? 'eager' : 'lazy'} decoding="async" />
      {!big && <i className="round"><Icon name="play" /></i>}
      {time && <time>{time}</time>}
    </div>
  );
  return (
    <div className="poster" data-big={big} inert>
      <Picture name={`photo-${photo}`} sizes={big ? undefined : '(max-width: 48rem) 100vw, 25rem'} first={big} />
      <Play seconds={secondsOf(data, true)} first={big}><Screen {...data} quick /></Play>
      <i className="poster-shade" />
      <p><span className="mono">{label}</span>{title}</p>
      {!big && <i className="round"><Icon name="play" /></i>}
      {time && <time>{time}</time>}
    </div>
  );
}
