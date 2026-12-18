import Image from 'next/image';
import type { CSSProperties } from 'react';
import { ARTICLES } from '@/content/articles';
import { LANGUAGES } from '@/content/languages';
import { AI, CALLS, EVERYDAY, WORK, WORK_GROUPS } from '@/content/pages/products';
import { PRODUCTS } from '@/content/products';
import { SCREENS } from '@/content/screens';
import type { ScreenData } from '@/content/types';
import { file, LANGUAGE_COUNT, LINKS, SOCIAL } from '@/content/site';
import { hasSession, sessionOf } from '@/content/videos';
import { PlayWindow } from './AppWindow';
import { ArticleCard } from './Article';
import { CopyButton } from './CopyButton';
import { Play } from './Play';
import { Blocks, Picture, Scene, Screen, secondsOf } from './Screen';
import { QuoteCard, Stats, storyOf } from './Sections';
import { Fluent } from './Stage';
import { TabPanels } from './TabPanels';
import { ButtonLink, Icon, Phrase, TextLink, Wave } from './ui';
import { VideoCard } from './Videos';

// Parts that only one product page uses. The words are in content/pages/products.ts. Mansa Agent has its own file, Agent.tsx.

const FACE: ScreenData = { title: 'Mansa Interpret', blocks: [{ kind: 'face', top: { language: 'Swahili', text: 'Ninaweza kukusaidia kupata dawa hii?', lang: 'sw' }, bottom: { language: 'English', text: 'Can I help you find this medicine?' } }] };
const ORDER: ScreenData = { title: 'Mansa Translate', blocks: [{ kind: 'cards', top: { label: 'From', language: 'English', text: 'Your order has been shipped and will arrive on Friday.' }, bottom: { label: 'To', language: 'Yoruba', text: 'A ti fi ẹrù yín ránṣẹ́, yóò sì dé ní ọjọ́ Ẹtì.', lang: 'yo' } }, { kind: 'tags', items: ['Listen', 'Copy', 'Export'] }] };
const CHAT: ScreenData = { title: 'Mansa Chat', blocks: PRODUCTS.find((p) => p.id === 'ai')!.phone! };
const CALL: ScreenData = { title: 'Call', blocks: [
  { kind: 'bubble', side: 'in', label: 'Caller', text: 'Ina so in san inda odata take.', lang: 'ha', note: 'I want to know where my order is.' },
  { kind: 'bubble', side: 'out', label: 'Agent', text: 'Odarku tana hanya, za ta isa gobe da safe.', lang: 'ha', note: 'Your order is on the way and will arrive tomorrow morning.' },
  { kind: 'bubble', side: 'in', label: 'Caller', text: 'Na gode sosai.', lang: 'ha', note: 'Thank you very much.' },
  { kind: 'tags', items: ['Transfer to a person', 'Summary', 'Mark resolved'] },
] };

/* ---------- Overview ---------- */

export function Work() {
  return (
    <section className="section sec work" data-tone="cream">
      <div className="wrap">
        <h2>Put Mansa to work</h2>
        <TabPanels name="work" label="Who it helps" center items={WORK_GROUPS.map((g) => ({ id: g, name: g }))}>
          {WORK_GROUPS.map((group) => (
            <div className="grid" data-columns={3} key={group}>
              {WORK.filter((t) => t.for.includes(group)).map((t) => (
                <article className="task-card" key={t.title}>
                  <h3>{t.title}</h3>
                  <p className="prompt">{t.prompt}</p>
                  <span className="tag-soft">{t.product}</span>
                  <ul className="checks">{t.steps.map((s) => <li key={s}><Icon name="check" />{s}</li>)}</ul>
                  <div className="cta-row"><ButtonLink href={LINKS.app} variant="dark" size="sm">Try it in Mansa</ButtonLink><CopyButton text={t.prompt} label="Copy prompt" /></div>
                </article>
              ))}
            </div>
          ))}
        </TabPanels>
      </div>
    </section>
  );
}

export function Voices() {
  if (!hasSession('mansa-for-customer-support')) return null; // on hold, like the section itself
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <div className="head"><h2>People who work in their language</h2></div>
        <div className="grid" data-columns={3}><QuoteCard story="Kora Bank" /><VideoCard session={sessionOf('mansa-for-customer-support')} /><QuoteCard story="Sahel Agro" /></div>
      </div>
    </section>
  );
}

/* ---------- Mansa Chat ---------- */

export function AiHero() {
  return (
    <section className="ai-hero on-photo" data-tone="dark">
      <Picture name="photo-evening" sizes="100vw" first />
      <div className="wrap">
        <h1>AI for every African language</h1>
        <p className="lead">Chat in your language. Translate, transcribe and listen, all in one conversation.</p>
        <a className="prompt-link" href={LINKS.app}><span className="sr-only">Try Mansa Chat. For example: </span>{AI.prompt}<i><Icon name="arrow" /></i></a>
        <div className="floating">
          <div className="adrift" aria-hidden="true">{(['hands', 'night', 'market'] as const).map((photo) => <div key={photo}><Picture name={`photo-${photo}`} sizes="20rem" /></div>)}</div>
          <div className="ai-window"><PlayWindow data={CHAT} at={0} first /></div>
          <ul className="greetings">{AI.greetings.map((g) => <li key={g.language}><div><b>{g.language}</b><Phrase lang={g.lang}>{g.text}</Phrase></div></li>)}</ul>
          <div className="ring"><h2>Your language, understood.</h2><ul aria-label="Some of the languages">{AI.ring.map(([language, letter], i) => <li key={language} style={{ '--i': i } as CSSProperties}><span className="african" aria-hidden="true">{letter}</span>{language}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}

export const FluentLines = () => <Fluent label="What we do" items={AI.fluent} />;

export function ChatCards() {
  return (
    <section className="section sec" data-tone="cream">
      <div className="wrap">
        <div className="head" data-center="true"><h2>One chat for everything you need</h2><p className="lead">Ask, translate, transcribe and listen without leaving the conversation.</p></div>
        <ul className="photo-cards">
          {AI.chat.map((c, i) => (
            <li key={c.name}>
              <Scene screen={c.screen} photo={c.photo} decorative />
              <div>
                <h3><Icon name={c.icon} />{c.name}</h3><p>{c.text}</p>
                <ButtonLink href={LINKS.app} variant={i ? 'quiet' : 'light'} size="sm">{c.action}</ButtonLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Trusted() {
  const { title, items } = AI.trusted;
  return (
    <section className="section sec" data-tone="sand">
      <div className="wrap trusted" data-tone="dark">
        <Picture name="photo-dusk" />
        <h2>{title}</h2>
        <ul className="grid" data-columns={3} data-look="card">{items.map((i) => <li key={i.name}><h3><Icon name={i.icon} />{i.name}</h3><p>{i.text}</p><ButtonLink href={i.action.href} variant="quiet" size="sm">{i.action.label}</ButtonLink></li>)}</ul>
        <p>Follow Mansa</p>
        <ul className="follow">{SOCIAL.map((s) => <li key={s.name}><a href={s.href} aria-label={`Mansa on ${s.name}`}><Icon name={s.icon} /></a></li>)}</ul>
      </div>
    </section>
  );
}

/* ---------- Mansa Interpret ---------- */

export function InterpretHero() {
  return (
    <section className="hero-page interpret-hero" data-split="true">
      <div className="wrap">
        <div className="head">
          <h1 className="h1-page">Real-time interpreting for every conversation</h1>
          <p className="lead">Mansa Interpret listens, translates and speaks across {LANGUAGE_COUNT} African languages and accents, so two people can talk naturally on one device.</p>
          <div className="cta-row"><ButtonLink href={LINKS.app}>Start interpreting</ButtonLink><TextLink href={LINKS.sales}>Request a demo</TextLink></div>
        </div>
        <div className="two-way">
          <div><Picture name="photo-market" first /></div>
          <div className="phone"><Play seconds={secondsOf(FACE)} loop first><Screen {...FACE} /></Play></div>
        </div>
      </div>
    </section>
  );
}

export function Bento() {
  // We Love Plants is the one confirmed customer. The Kora Bank quote and its 62% are on hold (LAUNCH-HOLD.md).
  const story = storyOf('We Love Plants')!;
  return (
    <section className="section sec bento-quote" data-tone="paper">
      <div className="wrap">
        <div className="head" data-center="true"><h2>Make more time for the people you serve.</h2></div>
        <div className="bento-grid">
          <figure className="quote-card"><b>{story.name}</b><blockquote>“{story.quote}”</blockquote><figcaption>{story.person}<span>{story.role}</span></figcaption></figure>
          <Stats items={[['100B+', 'African language tokens'], ['98%', 'API integration success rate'], [LANGUAGE_COUNT, 'African languages and accents'], ['100%', 'Research backed']]} />
        </div>
        {/* "Read customer stories" is on hold with the Customers page: see LAUNCH-HOLD.md. */}
      </div>
    </section>
  );
}

/* ---------- Mansa Translate ---------- */

export function TranslateHero() {
  return (
    <section className="hero-page on-photo translate-hero" data-tone="dark" data-split="true">
      <Picture name="photo-baobab" sizes="100vw" first />
      <div className="wrap">
        <div className="head">
          <p className="mono">Mansa Translate</p>
          <h1 className="h1-page">One place to translate your text, documents and conversations</h1>
          <p className="lead">Translate between {LANGUAGE_COUNT} African languages and accents, keeping meaning, tone and cultural context. Then use the result right away.</p>
          <ButtonLink href={LINKS.app} variant="light">Start translating</ButtonLink>
        </div>
        <div className="translate-card">
          <Play seconds={secondsOf(ORDER)} loop first><Screen {...ORDER} /></Play>
          <ul>{([['chat', 'Text'], ['file', 'Docs'], ['translate', 'Chat'], ['layers', 'Batch'], ['code', 'API']] as const).map(([icon, name]) => <li key={name}><Icon name={icon} />{name}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Everyday() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <div className="head" data-center="true"><h2>Translate what you work with every day</h2></div>
        {EVERYDAY.map((e, i) => (
          <div className="duo everyday" key={e.tag} data-flip={i % 2 === 1}>
            <div>
              <span className="tag-soft"><Icon name={e.icon} />{e.tag}</span>
              <h3>{e.title}</h3>
              <p>Try things like:</p>
              <ul className="tries">{e.tries.map((t) => <li key={t}>{t}<CopyButton text={t} label="Copy prompt" icon /></li>)}</ul>
            </div>
            <ul className="icon-board">{e.icons.map(([icon, name]) => <li key={name}><Icon name={icon} />{name}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GrassCta() {
  return (
    <section className="grass-cta">
      <Image src={file('/img/photo-grass.webp')} alt="" fill sizes="100vw" quality={90} />
      <div className="wrap"><h2>Say it once. Reach everyone.</h2><ButtonLink href={LINKS.app}>Start translating</ButtonLink></div>
    </section>
  );
}

/* ---------- Mansa TTS ---------- */

export function SpeechHero() {
  return (
    <section className="hero-page speech-hero">
      <div className="wrap">
        <div className="head" data-center="true">
          <p className="mono">Mansa TTS</p>
          <h1 className="h1-page">Natural text to speech, built for Africa</h1>
          <p className="lead">Turn written text into clear, natural speech with African accents and dialects, in {LANGUAGE_COUNT} African languages and accents.</p>
          <div className="cta-row"><ButtonLink href={LINKS.app}>Try Mansa TTS</ButtonLink><ButtonLink href={LINKS.docs} variant="ghost">Explore the API</ButtonLink></div>
        </div>
        <div className="speech-window"><PlayWindow data={SCREENS.speech} at={5} first /></div>
      </div>
    </section>
  );
}

export function SpeechLanguages() {
  return (
    <section className="section sec" data-tone="dark">
      <div className="wrap">
        <div className="head" data-center="true"><h2>Speech in {LANGUAGE_COUNT} African languages and accents</h2><p className="lead">A selection of the languages Mansa speaks today, with more added through ongoing research.</p></div>
        <div className="chip-rows">{[0, 10, 20].map((from) => <ul className="language-chips" key={from}>{LANGUAGES.filter((l) => l.tts).slice(from, from + 10).map((l) => <li key={l.name}>{l.name}</li>)}</ul>)}</div>
        <p className="center-link"><TextLink href="/resources/supported-languages">See every language</TextLink></p>
      </div>
    </section>
  );
}

export const Figures = () => (
  <section className="section sec" data-tone="cream"><div className="wrap">
    <h2 className="sr-only">Mansa in numbers</h2>
    <Stats items={[[LANGUAGE_COUNT, 'African languages and accents'], ['100B+', 'African language tokens'], ['98%', 'API integration success rate'], ['100%', 'Research backed']]} />
  </div></section>
);

export function Updates() {
  const article = (slug: string) => ARTICLES.find((a) => a.slug === slug)!;
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <h2 className="more-title">Latest updates</h2>
        <div className="grid" data-columns={3}><ArticleCard article={article('introducing-interpret')} /><ArticleCard article={article('translating-whole-documents')} /><VideoCard session={sessionOf('recording-a-voice-note')} /></div>
      </div>
    </section>
  );
}

/* ---------- Mansa Voice Agents ---------- */

export function CallsHero() {
  return (
    <section className="hero-page on-photo calls-hero" data-tone="dark">
      <Picture name="photo-hills" sizes="100vw" first />
      <div className="wrap">
        <div className="head" data-center="true">
          <h1 className="h1-page">Mansa Voice Agents</h1>
          <p className="lead">AI phone agents that speak your customers’ languages, day and night.</p>
          <div className="cta-row"><ButtonLink href={LINKS.console} variant="light">Build an agent</ButtonLink><ButtonLink href={LINKS.sales} variant="quiet">Talk to sales</ButtonLink></div>
        </div>
        <div className="calls">
          <ul className="calls-list"><li>Live calls</li>{CALLS.list.map(([name, note], i) => <li key={name} data-on={!i || undefined}><strong>{name}</strong><span>{note}</span></li>)}</ul>
          <div>
            <div className="app-top"><strong>Order status · Hausa</strong><span className="badge">Example</span></div>
            <Play seconds={secondsOf(CALL)} loop first><Blocks blocks={CALL.blocks} /></Play>
          </div>
          <ul className="calls-notes">{CALLS.notes.map(([icon, title, text]) => <li key={title}><i className="disc"><Icon name={icon} /></i><div><strong>{title}</strong><span>{text}</span></div></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
