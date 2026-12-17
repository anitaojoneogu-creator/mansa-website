import type { CSSProperties } from 'react';
import { PLACES, PLUGINS, VOICES } from '@/content/pages/products';
import { SCREENS } from '@/content/screens';
import { LINKS } from '@/content/site';
import type { Item, Section } from '@/content/types';
import { PlayWindow } from './AppWindow';
import { Play } from './Play';
import { Picture, Scene, Screen, secondsOf } from './Screen';
import { Head, ItemBody } from './Sections';
import { Stage } from './Stage';
import { ButtonLink, Icon, Mark, Phrase, Wave, Words } from './ui';

// One scroll story for each product page, after the Mansa Agent page (Agent.tsx). Each is told with what its page already says.
// Styles and scrolling: styles/stories.css. Without scroll effects, every one of these is a plain section.

const place = (i: number) => ({ '--i': i }) as CSSProperties;
type Told = { section: Section & { items?: Item[] } };

/* ---------- Told from the page's own content: `told` in content/pages/products.ts ---------- */

/** Products: the title holds still while the six jobs go by on both sides. */
function Passing({ section }: Told) {
  const { items, kind: _, ...head } = section as Extract<Section, { kind: 'media' }>;
  return (
    <section className="section sec story passing" data-tone="paper">
      <div className="wrap">
        <Head {...head} center />
        <ul>{items.map((item) => <li key={item.title}><Scene {...item.media!} decorative sizes="(max-width: 48rem) 50vw, 26rem" /><h3>{item.title}</h3></li>)}</ul>
      </div>
    </section>
  );
}

/** Mansa Chat: each kind of work lands on top of the last, like one long conversation. */
function Deck({ section }: Told) {
  const { items, kind: _, ...head } = section as Extract<Section, { kind: 'tabs' }>;
  return (
    <section id={head.id} className="section sec story deck" data-tone="paper">
      <div className="pin">
        <div className="wrap">
          <Head {...head} center />
          <ol>{items.map((item, i) => <li key={item.id} style={place(i)}><h3><span className="mono">0{i + 1}</span>{item.name}</h3><Scene {...item.media!} /></li>)}</ol>
        </div>
      </div>
    </section>
  );
}

/** Mansa Translate: from left to right, the way a translation goes. */
function Journey({ section }: Told) {
  const { items, kind: _, ...head } = section as Extract<Section, { kind: 'media' }>;
  return (
    <section className="section sec story journey" data-tone="paper">
      <div className="pin">
        <div className="wrap"><Head {...head} center={false} /></div>
        <ul style={{ '--count': items.length } as CSSProperties}>{items.map((item) => <li key={item.title}><Scene {...item.media!} decorative sizes="(max-width: 48rem) 100vw, 42rem" /><ItemBody item={item} /></li>)}</ul>
        <div className="wrap"><i className="journey-line" /></div>
      </div>
    </section>
  );
}

/** Mansa Transcribe: scrolling plays the recording, and each kind of recording lights up as the sound reaches it. */
function Listening({ section }: Told) {
  const { items, media, kind: _, ...head } = section as Extract<Section, { kind: 'split' }>;
  return (
    <section className="section sec story listening" data-tone="dark">
      <div className="pin">
        <div className="wrap duo">
          <div><Head {...head} /><ul className="points">{items!.map((item, i) => <li key={item.title} style={place(i)}><ItemBody item={item} /></li>)}</ul></div>
          <Scene {...media!} />
        </div>
        <div className="sound" aria-hidden="true"><Wave bars={180} progress={0} /><Wave bars={180} /><i /></div>
      </div>
    </section>
  );
}

/** Mansa Transcribe: the recording moves along a line, one stop at a time. */
function Stops({ section }: Told) {
  const { items, kind: _, tone, id, ...head } = section as Extract<Section, { kind: 'tabs' }>;
  return (
    <Stage id={id} name="stops" steps={items.length} tone={tone}>
      <div className="wrap">
        <Head {...head} center />
        <ol>{items.map((item, i) => <li key={item.id} style={place(i)}><div className="stop"><p className="mono">{item.name}</p><ItemBody item={item} /></div><div className="shot"><Scene {...item.media!} /></div></li>)}</ol>
      </div>
    </Stage>
  );
}

/** Mansa Voice Agents: the phone rings, and the controls you keep land around the call. */
function Ringing({ section }: Told) {
  const { items, media, kind: _, ...head } = section as Extract<Section, { kind: 'split' }>;
  return (
    <section className="section sec story ringing" data-tone="paper">
      <div className="pin">
        <div className="wrap">
          <Head {...head} />
          <div className="call"><i className="rings" aria-hidden="true"><i /><i /><i /></i><Scene {...media!} /></div>
          <ul>{items!.map((item, i) => <li key={item.title} style={place(i)}><ItemBody item={item} /></li>)}</ul>
        </div>
      </div>
    </section>
  );
}

const STORIES = { passing: Passing, deck: Deck, journey: Journey, listening: Listening, stops: Stops, ringing: Ringing };
export type StoryName = keyof typeof STORIES;
export function StoryView({ name, section }: { name: StoryName; section: Section }) {
  const View = STORIES[name];
  return <View section={section as Told['section']} />;
}

/* ---------- Drawn by their own page ---------- */

/** Mansa Interpret: two people on two sides come together, and become one screen. */
export function Meeting() {
  const { top, bottom } = SCREENS.interpret.blocks[0] as Extract<(typeof SCREENS)[string]['blocks'][number], { kind: 'cards' }>;
  return (
    <section className="section sec story meeting" data-tone="sand">
      <div className="pin">
        <div className="wrap">
          <div className="head" data-center="true"><span className="tag-soft">Face to face</span><h2>Two languages, one conversation, on one screen.</h2><p className="lead">Tap, speak, and Mansa shows and says the translation to the other person.</p></div>
          <div className="meet">
            {/* The window below says the same, so this is only for the eye. */}
            {[top, bottom].map((side) => <div className="side" key={side.label} aria-hidden="true"><Picture name="photo-market" sizes="75rem" /><p><small>{side.language}</small><Phrase lang={side.lang}>{side.text}</Phrase></p></div>)}
            <PlayWindow data={SCREENS.interpret} at={2} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mansa Interpret: the whole window becomes the place, and the place changes as you scroll. */
export function Places() {
  return (
    <Stage name="places" steps={PLACES.length} tone="dark">
      <div className="place-photos" aria-hidden="true">{PLACES.map((p, i) => <div key={p.title} style={place(i)}><Picture name={`photo-${p.photo}`} sizes="100vw" /></div>)}</div>
      <div className="wrap">
        <div className="head"><span className="tag-soft">Built for real places</span><h2>Made for loud, busy, real places.</h2><p className="lead">Mansa Interpret keeps up with background noise, people talking over each other and quick changes of speaker.</p></div>
        <ol>{PLACES.map((p, i) => <li key={p.title} style={place(i)}><div className="stop"><h3>{p.title}</h3><p>{p.text}</p></div><div className="shot"><Scene screen={p.screen} photo={p.photo} /></div></li>)}</ol>
      </div>
    </Stage>
  );
}

/** Mansa TTS: five voices take turns, and each word lights up as it's said. */
export function Samples() {
  return (
    <section className="section sec story voices" data-tone="cream">
      <div className="pin">
        <div className="wrap">
          <div className="head" data-center="true">
            <h2>Clear, natural speech in African accents and dialects</h2>
            <p className="lead">Mansa TTS is trained on African languages, so names, tones and everyday phrases sound the way they should.</p>
          </div>
          <ul className="voice-list">
            {VOICES.map((v, i) => (
              <li key={v.language} style={{ '--i': i, '--words': v.text.split(' ').length } as CSSProperties}>
                <i className="disc"><Icon name="speaker" /></i>
                <div><p className="mono">{v.language}</p><p><Phrase lang={v.lang}><Words>{v.text}</Words></Phrase></p><p>{v.english}</p></div>
              </li>
            ))}
          </ul>
          <div className="spoken" aria-hidden="true"><Wave bars={72} progress={0} /><Wave bars={72} /></div>
          <div className="cta-row"><ButtonLink href={LINKS.app} variant="outline" arrow>Hear them in Mansa</ButtonLink></div>
        </div>
      </div>
    </section>
  );
}

/** Plugins: the tools you use gather into Mansa. */
export function Gathering() {
  return (
    <div className="gathering" aria-hidden="true">
      <ul>{PLUGINS.map((p, i) => <li key={p.name} style={place(i - (PLUGINS.length - 1) / 2)}><Icon name={p.icon} /></li>)}</ul>
      <i className="agent-mark"><Mark /></i>
    </div>
  );
}

/** Mansa Nano: the big app gets smaller until it fits a phone. */
export function Shrinking() {
  const data = SCREENS.mpesa;
  return (
    <section className="section sec story shrinking" data-tone="cream">
      <div className="pin">
        <div className="wrap">
          <h2 className="h2-lg">A smaller, faster Mansa</h2>
          <div className="shrink">
            <div className="big" aria-hidden="true"><PlayWindow data={data} at={0} /></div>
            <div className="small"><Play seconds={secondsOf(data)} loop><div className="phone"><Screen {...data} /></div></Play></div>
          </div>
          <ul>{['For phones', 'For low bandwidth', 'For quick everyday tasks'].map((text, i) => <li key={text} style={place(i)}>{text}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
