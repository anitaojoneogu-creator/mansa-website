import { LANGUAGES } from '@/content/languages';
import { file } from '@/content/site';
import { type Session, sessionOf, type Video, whenOf, type Workshop } from '@/content/videos';
import { EMAIL } from './fields';
import { MailForm } from './MailForm';
import { Picture, Poster } from './Screen';
import { Crumbs } from './Sections';
import { ButtonLink, Go, Icon } from './ui';

const CHANNEL = 'https://www.youtube.com/@MansaAI';

/** A video or workshop as a card. The whole card is one link. */
export function VideoCard({ session: s, level = 3 }: { session: Session; level?: 2 | 3 }) {
  const Title = `h${level}` as 'h2' | 'h3';
  return (
    <article className="link-card">
      <Poster photo={s.photo} screen={s.screen} title={s.title} label={s.label} time={s.time} image={s.image} />
      <p className="mono">{s.label === s.note ? s.label : `${s.label} · ${s.note}`}</p>
      <Title><Go href={s.href}>{s.title}</Go></Title>
    </article>
  );
}

const Learn = ({ items }: { items: string[] }) => <><h2>What you’ll learn</h2><ul className="checks">{items.map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul></>;

function More({ title, slugs }: { title: string; slugs: string[] }) {
  return (
    <section className="section sec" data-tone="cream">
      <div className="wrap">
        <h2 className="more-title">{title}</h2>
        <div className="grid" data-columns={3}>{slugs.map((slug) => <VideoCard key={slug} session={sessionOf(slug)} />)}</div>
      </div>
    </section>
  );
}

/** A tutorial or an event recording. */
export function VideoView({ video: v }: { video: Video }) {
  const tutorial = v.shelf === 'tutorials';
  return (
    <>
      <Crumbs items={[{ label: 'Resources', href: '' }, { label: tutorial ? 'Tutorials' : 'Events', href: `/resources/${v.shelf}` }, { label: tutorial ? 'Video' : v.topic, href: '' }]} />
      <div className="wrap video-page">
        <h1 className="h1-page">{v.title}</h1>
        <p className="mono">{[v.topic, v.time, v.host].filter(Boolean).join(' · ')}</p>
        {v.media
          ? <div className="video-frame"><video src={file(v.media.src)} poster={file(v.media.poster)} width={1920} height={1080} controls playsInline preload="metadata" aria-label={v.title} /></div>
          : <Poster photo={v.photo} screen={v.screen} title={v.title} label={tutorial ? 'Mansa Academy' : 'Mansa'} time={v.time} big />}
        {!v.media && <div className="video-note">
          {v.url
            ? <ButtonLink href={v.url}><Icon name="play" /> Watch the video</ButtonLink>
            : <><p><strong>This video isn’t published yet.</strong> New videos go up on the Mansa YouTube channel first.</p><ButtonLink href={CHANNEL} variant="outline" arrow>Mansa on YouTube</ButtonLink></>}
        </div>}
        <div className="video-text">
          <div><h2>About this video</h2><p>{v.about}</p><Learn items={v.learn} /></div>
          <aside className="chapters" aria-labelledby="chapters">
            <h2 id="chapters">In this video</h2>
            <ol>{v.chapters.map(([title, at]) => <li key={at}><span>{title}</span><span className="mono">{at}</span></li>)}</ol>
          </aside>
        </div>
      </div>
      <More title={tutorial ? 'Keep watching' : 'More events'} slugs={v.more} />
    </>
  );
}

/** A live workshop people can sign up for. */
export function WorkshopView({ workshop: w }: { workshop: Workshop }) {
  const { date, time } = whenOf(w);
  return (
    <>
      <Crumbs items={[{ label: 'Resources', href: '' }, { label: 'Events', href: '/resources/events' }]} />
      <section className="hero-page on-photo workshop" data-tone="dark">
        <Picture name={`photo-${w.photo}`} sizes="100vw" first />
        <div className="wrap">
          <span className="pill-gold">Live workshop</span>
          <h1 className="h1-page">{w.title}</h1>
          <ul>
            <li><Icon name="calendar" /><time dateTime={w.starts}>{date}</time></li>
            <li><Icon name="clock" />{time}, {w.minutes} minutes</li>
            <li><Icon name="globe" />Online, free</li>
          </ul>
        </div>
      </section>
      <div className="wrap workshop-body">
        <div>
          <h2>About this workshop</h2><p>{w.about}</p>
          <Learn items={w.learn} />
          <h2>Agenda</h2>
          <ol className="agenda">{w.agenda.map(([at, title]) => <li key={at}><span className="mono">{at}</span>{title}</li>)}</ol>
          <h2>Speakers</h2>
          <ul className="speakers">{w.speakers.map(([name, role]) => <li key={name}><i aria-hidden="true">{name.split(' ').map((n) => n[0]).join('')}</i><div><strong>{name}</strong><p>{role}</p></div></li>)}</ul>
        </div>
        <MailForm kind="list" id="seat" subject={`Register: ${w.title}, ${date}`} title="Save your seat" text="Free to join. Send us your details and we’ll reply with the link." button="Register" fields={[
          { name: 'name', label: 'Full name', ask: 'full name', auto: 'name', wide: true },
          { ...EMAIL, wide: true },
          { name: 'organization', label: 'Organization', auto: 'organization', wide: true },
          { name: 'language', label: 'Language you work in', type: 'select', placeholder: 'Select a language', options: LANGUAGES.map((l) => l.name), wide: true },
        ]} />
      </div>
      <More title="More events" slugs={w.more} />
    </>
  );
}
