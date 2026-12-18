import { ARTICLES, articleHref, BLOG_TOPICS, dateOf, shelf } from '@/content/articles';
import { type Language, LANGUAGES, type Mode } from '@/content/languages';
import { ACADEMY, BLOG, BLOG_HOME, EVENTS, GUIDES, METHOD, NEWS, NEWS_TOPICS, SUPPORTED, TUTORIALS } from '@/content/pages/resources';
import { file, CONTACT_EMAIL, LANGUAGE_COUNT, LINKS, SOCIAL } from '@/content/site';
import type { Photo } from '@/content/types';
import { FIELDS, GALLERY } from '@/content/use-cases';
import { sessionOf, VIDEO_LEVELS, VIDEOS, whenOf, WORKSHOPS } from '@/content/videos';
import { ArticleCard, ArticleRow } from './Article';
import { EMAIL } from './fields';
import { Filter } from './Filter';
import { MailForm } from './MailForm';
import { Poster, Scene } from './Screen';
import { Head, ItemBody, Stats } from './Sections';
import { ButtonLink, Go, Icon, type IconName } from './ui';
import { VideoCard } from './Videos';

// The index pages under Resources. The words are in content/pages/resources.ts.

const post = (slug: string) => ARTICLES.find((a) => a.slug === slug)!;

/* ---------- Blog ---------- */

const RESEARCH_ICONS: IconName[] = ['wave', 'globe', 'speaker'];

function BlogHome() {
  return (
    <div className="blog-home">
      <div className="blog-lead"><ArticleCard article={post(BLOG_HOME.lead)} level={2} text first /><ArticleCard article={post(BLOG_HOME.beside)} level={2} text first /></div>
      <h2>Featured</h2>
      <div className="grid" data-columns={3}>{BLOG_HOME.featured.map((slug) => <ArticleCard key={slug} article={post(slug)} text />)}</div>
      {BLOG_HOME.research.length > 0 && <div className="blog-research">
        <h2>More from the African Languages Lab research team</h2>
        <ul>
          {BLOG_HOME.research.map(post).map((a, i) => (
            <li key={a.slug} className="row-link"><i><Icon name={RESEARCH_ICONS[i]} /></i><div><h3><Go href={articleHref(a)}>{a.title}</Go></h3><p>Research note from African Languages Lab.</p></div><time dateTime={a.date}>{dateOf(a.date!)}</time></li>
          ))}
        </ul>
        <Go className="text-link" href="/resources/blog?topic=research">All research <Icon name="arrow" /></Go>
      </div>}
    </div>
  );
}

export function Blog() {
  return (
    <div className="wrap blog">
      <Filter
        what="posts" search="Search posts" topics={BLOG_TOPICS} all="Home" title="Recently published" className="post-rows" step={8} home={<BlogHome />}
        // eslint-disable-next-line @next/next/no-img-element -- already sized, nothing to optimise
        intro={<><img src={file('/img/logo.webp')} alt="" width={72} height={72} /><h1>Mansa Blog</h1><p>{BLOG.description}</p></>}
        entries={shelf('blog').map((a) => ({ key: a.slug, topics: [a.topic], text: `${a.title} ${a.lead}`, node: <ArticleRow article={a} /> }))}
      />
    </div>
  );
}

/* ---------- Community ---------- */

const HANDLES: Record<string, string> = { X: '@mymansaai', Instagram: '@mymansaai', LinkedIn: 'African Languages Lab', TikTok: '@mymansaai', YouTube: '@MansaAI' };

export function FollowCards() {
  return (
    <section className="section sec" data-tone="paper" id="follow">
      <div className="wrap">
        <Head title="Follow Mansa" text="News, tips and launches, in your feed." />
        <ul className="social-cards">{SOCIAL.map((s) => <li key={s.name}><a href={s.href}><Icon name={s.icon} /><strong>{s.name}</strong><span>{HANDLES[s.name]}</span><Icon name="out" /></a></li>)}</ul>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="section sec" data-tone="paper" id="newsletter">
      <div className="wrap side-by-side">
        <h2>Get Mansa news in your inbox</h2>
        <MailForm bar kind="list" id="news" subject="Mansa newsletter" fields={[{ ...EMAIL, label: 'Your email address', placeholder: 'Your email address', ask: 'email address' }]} button="Subscribe" />
      </div>
    </section>
  );
}

/* ---------- Events ---------- */

const Top = ({ title, text, label, children }: { title: string; text: string; label?: string; children?: React.ReactNode }) => (
  <section className="hero-page"><div className="wrap"><Head first label={label} title={title} text={text} />{children}</div></section>
);

export const EventsTop = () => <Top title={EVENTS.title} text={EVENTS.description} />;

export function Upcoming() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <Head title="Upcoming workshops" />
        <ul className="grid workshops" data-columns={2}>
          {WORKSHOPS.map((w) => (
            <li key={w.slug}>
              <p className="mono"><Icon name="calendar" /><time dateTime={w.starts}>{whenOf(w).short} · {whenOf(w).time}</time></p>
              <h3>{w.title}</h3>
              <p>With {w.speakers.map(([name]) => name).join(' and ')}</p>
              <Go className="btn btn-primary btn-sm" href={`/resources/events/${w.slug}`}>Register<span className="sr-only"> for {w.title}</span></Go>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Shelf({ topic, title, tone }: { topic: string; title: string; tone: 'paper' | 'cream' }) {
  return (
    <section className="section sec" data-tone={tone}>
      <div className="wrap">
        <Head title={title} />
        <div className="grid" data-columns={3}>{VIDEOS.filter((v) => v.topic === topic).map((v) => <VideoCard key={v.slug} session={sessionOf(v.slug)} />)}</div>
      </div>
    </section>
  );
}
export const Recordings = () => <Shelf topic="Recording" title="On demand sessions" tone="paper" />;
export const ShortSessions = () => <Shelf topic="Short session" title="Short sessions" tone="cream" />;

export function Academy() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <div className="head-row"><h2>Keep learning in the Mansa Academy</h2><ButtonLink href="/resources/tutorials" variant="dark" arrow>Go to tutorials</ButtonLink></div>
        <ul className="grid academy" data-columns={3}>{ACADEMY.map(sessionOf).map((s) => <li key={s.slug} className="link-card"><h3><Go href={s.href}>{s.title}</Go></h3><span className="text-link" aria-hidden="true">Watch <Icon name="arrow" /></span></li>)}</ul>
      </div>
    </section>
  );
}

/* ---------- Guides ---------- */

export const GuidesTop = () => <Top title={GUIDES.title} text={GUIDES.description} />;

export function FeaturedGuide() {
  const a = post('getting-started');
  return (
    <section className="wrap featured-guide" data-tone="dark" aria-labelledby="featured">
      <Scene screen={a.screen} photo={a.photo} first />
      <div><p className="mono">Featured guide</p><h2 id="featured">{a.title}</h2><p>{a.lead}</p><ButtonLink href={articleHref(a)} variant="light" arrow>Read the guide</ButtonLink></div>
    </section>
  );
}

export function AllGuides() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <Head title="All guides" />
        <ul className="guide-rows">{shelf('guides').filter((a) => a.slug !== 'getting-started').map((a) => <li key={a.slug}><ArticleRow article={a} /></li>)}</ul>
      </div>
    </section>
  );
}

/* ---------- Leaderboard ---------- */

export function Method() {
  return (
    <section className="section sec" data-tone="paper" id="method">
      <div className="wrap duo">
        <div>
          <Head label="Methodology" title={METHOD.title} text={METHOD.text} />
          <div className="cta-row"><ButtonLink href={LINKS.research} variant="dark">Read the research</ButtonLink><a className="btn btn-ghost btn-md" href={file('/resources/leaderboard/results.csv')} download><Icon name="download" /> Download results</a></div>
        </div>
        <ol className="numbered">{METHOD.steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div>
    </section>
  );
}

/* ---------- News ---------- */

export function NewsTop() {
  const a = post('mansa-launches');
  return (
    <Top label="Newsroom" title={NEWS.title} text={NEWS.description}>
      <article className="lead-story">
        <Scene screen="code" photo="night" first />
        <div><p className="mono">{a.topic} · {dateOf(a.date!)}</p><h2>{a.title}</h2><p>{a.lead}</p><ButtonLink href={articleHref(a)} variant="dark" arrow>Read the announcement</ButtonLink></div>
      </article>
    </Top>
  );
}

export function AllNews() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap titled-filter">
        <h2>All announcements</h2>
        <Filter what="stories" topics={NEWS_TOPICS} columns={3} entries={shelf('news').map((a) => ({ key: a.slug, topics: [a.topic], text: a.title, node: <ArticleCard article={a} text /> }))} />
      </div>
    </section>
  );
}

export function Press() {
  return (
    <section className="section sec" data-tone="cream">
      <div className="wrap side-by-side">
        <div><h2>Press inquiries</h2><p>For interviews, images and press materials, email {CONTACT_EMAIL}</p></div>
        <ButtonLink href={`mailto:${CONTACT_EMAIL}?subject=Press%20inquiry`} variant="outline">Email the press team</ButtonLink>
      </div>
    </section>
  );
}

/* ---------- Supported languages ---------- */

const MODES: [mode: Mode, name: string, icon: IconName][] = [['translate', 'Mansa Translate', 'translate'], ['transcribe', 'Mansa Transcribe', 'mic'], ['tts', 'Mansa TTS', 'speaker']];
const modesOf = (l: Language) => MODES.filter(([mode]) => l[mode]);

export function LanguagesTop() {
  return (
    <section className="hero-page">
      <div className="wrap">
        <Head first center label="Supported languages" title={`${LANGUAGE_COUNT} African languages and accents`} text={SUPPORTED.description} />
        <div className="languages-stats"><Stats items={[[LANGUAGE_COUNT, 'African languages and accents'], ['100B+', 'African language tokens'], ['98%', 'API integration success rate'], ['100%', 'Research backed']]} /></div>
      </div>
    </section>
  );
}

export function LanguageList() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <Head title="Languages" />
        <ul className="language-key">{MODES.map(([mode, name, icon]) => <li key={mode}><Icon name={icon} />{name}</li>)}</ul>
        <Filter
          what="languages" search="Search a language" topics={MODES.map(([, name]) => name)} className="language-grid"
          entries={[...LANGUAGES].sort((a, b) => a.name.localeCompare(b.name)).map((l) => ({
            key: l.name, topics: modesOf(l).map(([, name]) => name), text: `${l.name} ${l.alt ?? ''}`,
            node: <><span>{l.name}{l.alt && <small>{l.alt}</small>}</span><span className="modes">{modesOf(l).map(([mode, name, icon]) => <span key={mode}><Icon name={icon} /><span className="sr-only">{name}</span></span>)}</span></>,
          }))}
        />
      </div>
    </section>
  );
}

/* ---------- Tutorials ---------- */

export function TutorialsTop() {
  const v = VIDEOS[0];
  return (
    <Top label="Mansa Academy" title="Learn Mansa, one short video at a time" text={TUTORIALS.description}>
      <div className="cta-row"><ButtonLink href="/resources/tutorials/your-first-chat">Start learning</ButtonLink><ButtonLink href="#videos" variant="ghost">Go to videos</ButtonLink></div>
      <article className="lead-story" data-video>
        <Poster photo={v.photo} screen={v.screen} title={v.title} label="Mansa Academy" time={v.time} big image={v.media?.poster} />
        <div><p className="mono">Featured</p><h2>{v.title}</h2><p>{v.about}</p><ButtonLink href={`/resources/tutorials/${v.slug}`} variant="dark" arrow>See the tutorial</ButtonLink></div>
      </article>
    </Top>
  );
}

export function AllVideos() {
  return (
    <section className="section sec" data-tone="paper" id="videos">
      <div className="wrap">
        <Head title="Academy videos" />
        <Filter what="videos" topics={VIDEO_LEVELS} columns={3} entries={VIDEOS.slice(1).filter((v) => v.shelf === 'tutorials').map((v) => ({ key: v.slug, topics: [v.topic], text: v.title, node: <VideoCard session={sessionOf(v.slug)} /> }))} />
      </div>
    </section>
  );
}

/* ---------- Use cases ---------- */

const PHOTOS: Photo[] = ['market', 'pottery', 'hands', 'gourds', 'savanna', 'evening', 'seeds', 'baobab', 'night', 'hills', 'grass'];

export function Gallery() {
  return (
    <section className="hero-page">
      <div className="wrap">
        <Head first label="Use cases" title="Here’s how everyone is solving real African-language problems with Mansa" />
        <div className="gallery">
          <Filter what="use cases" topics={FIELDS} columns={3} className="grid" entries={GALLERY.map((g, i) => ({
            key: g.title, topics: [g.field], text: g.title,
            node: <div className="media-card" data-card="true"><Scene screen={g.screen} photo={PHOTOS[i % PHOTOS.length]} decorative sizes="(max-width: 48rem) 100vw, 25rem" /><ItemBody item={{ title: g.title, text: g.text, tag: g.product, action: { label: 'Learn more', href: g.href } }} /></div>,
          }))} />
        </div>
      </div>
    </section>
  );
}
