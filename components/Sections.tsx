import { Fragment, type ReactNode } from 'react';
import type { Action, Example, Item, Page, Question, Section } from '@/content/types';
import { STORY_PAGES } from '@/content/stories';
import { STORIES } from '@/content/unverified';
import { LogoList } from './Customers';
import { Picture, Scene } from './Screen';
import { StoryView } from './Stories';
import { SideTabs, TabPanels } from './TabPanels';
import { ButtonLink, Go, Icon, type IconName, Phrase, TextLink } from './ui';

type Kind<K extends Section['kind']> = Extract<Section, { kind: K }>;

/* ---------- Small shared parts ---------- */

export function Actions({ items, on = 'light', accent }: { items: Action[]; on?: 'light' | 'dark'; accent?: boolean }) {
  const [first, second] = on === 'dark' ? (['light', 'quiet'] as const) : ([accent ? 'primary' : 'dark', 'ghost'] as const);
  return <div className="cta-row">{items.map((a, i) => <ButtonLink key={a.label} href={a.href} variant={i ? second : first}>{a.label}</ButtonLink>)}</div>;
}

type HeadProps = { label?: string; icon?: IconName; title?: string; text?: string; actions?: Action[]; tone?: string; center?: boolean; first?: boolean; accent?: boolean };

/** The title block of a section. `first` makes it the page's one h1. */
export function Head({ label, icon, title, text, actions, tone, center, first, accent }: HeadProps) {
  if (!title) return null;
  const Title = first ? 'h1' : 'h2';
  return (
    <div className="head" data-center={center}>
      {icon && <i className="head-icon"><Icon name={icon} /></i>}
      {label && <p className="mono">{label}</p>}
      <Title className={first ? 'h1-page' : undefined}>{title}</Title>
      {text && <p className="lead">{text}</p>}
      {actions && <Actions items={actions} on={tone === 'dark' ? 'dark' : 'light'} accent={accent} />}
    </div>
  );
}

function Box({ id, tone = 'paper', name, children }: { id?: string; tone?: string; name: string; children: ReactNode }) {
  return <section id={id} className={`section sec ${name}`} data-tone={tone}><div className="wrap">{children}</div></section>;
}

export function Crumbs({ items }: { items: Action[] }) {
  return (
    <nav className="crumbs mono" aria-label="Breadcrumb">
      <ol>{items.map((c, i) => <li key={c.label} aria-current={i === items.length - 1 ? 'page' : undefined}>{c.href ? <Go href={c.href}>{c.label}</Go> : c.label}</li>)}</ol>
    </nav>
  );
}

export function ItemBody({ item }: { item: Item }) {
  return (
    <>
      {item.label && <p className="mono">{item.label}</p>}
      <h3>{item.title}</h3>
      {item.text && <p>{item.text}</p>}
      {item.tag && <span className="tag-soft">{item.tag}</span>}
      {item.points && <ul className="checks">{item.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul>}
      {item.links && <ul className="arrow-links">{item.links.map((l) => <li key={l.label}><Go href={l.href}>{l.label}<Icon name={l.href.startsWith('http') ? 'out' : 'arrow'} /></Go></li>)}</ul>}
      {item.action && <TextLink href={item.action.href}>{item.action.label}</TextLink>}
    </>
  );
}

export function Faq({ items }: { items: Question[] }) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}<Icon name="plus" /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

/** A customer by name, or nothing when that customer is on hold (LAUNCH-HOLD.md). Anything that shows one hides itself then. */
export const storyOf = (name: string) => STORIES.find((s) => s.name === name);

/* ---------- Sections ---------- */

function Hero({ media, photo, note, big, first, ...head }: Kind<'hero'> & { first?: boolean }) {
  const split = media && !big;
  return (
    <section id={head.id} className={`hero-page ${photo ? 'on-photo' : ''}`} data-tone={photo ? 'dark' : head.tone} data-split={split}>
      {photo && <Picture name={`photo-${photo}`} sizes="100vw" first />}
      <div className="wrap">
        <Head {...head} tone={photo ? 'dark' : head.tone} center={!split} first={first} accent />
        {note && <p className="mono hero-note">{note}</p>}
        {media && <Scene {...media} first />}
      </div>
    </section>
  );
}

function Logos({ text, count, ...box }: Kind<'logos'>) {
  return (
    <section id={box.id} className="logos sec" data-tone={box.tone ?? 'paper'}>
      <div className="wrap">
        {text && <p>{text}</p>}
        <LogoList count={count} />
      </div>
    </section>
  );
}

function Features({ items, columns = 3, look = 'plain', center, ...head }: Kind<'features'>) {
  return (
    <Box {...head} name="features">
      <Head {...head} center={center} />
      <ul className="grid" data-columns={columns} data-look={look}>
        {items.map((item, i) => (
          <li key={item.title}>
            {look === 'numbered' && <p className="mono">{String(i + 1).padStart(2, '0')}</p>}
            {item.icon && <i className="feature-icon"><Icon name={item.icon} /></i>}
            <ItemBody item={item} />
          </li>
        ))}
      </ul>
    </Box>
  );
}

function MediaCards({ items, columns = 3, center, boxed, ...head }: Kind<'media'>) {
  return (
    <Box {...head} name="media">
      <Head {...head} center={center} />
      <ul className="grid" data-columns={columns}>
        {items.map((item) => (
          <li key={item.title} className="media-card" data-card={boxed}>
            {item.media && <Scene {...item.media} decorative sizes="(max-width: 48rem) 100vw, 37rem" />}
            <ItemBody item={item} />
          </li>
        ))}
      </ul>
    </Box>
  );
}

function Alternate({ items, ...head }: Kind<'alternate'>) {
  return (
    <Box {...head} name="alternate">
      <Head {...head} center />
      {items.map((item) => (
        <div className="duo" key={item.title}>
          <div><ItemBody item={item} /></div>
          {item.media && <Scene {...item.media} />}
        </div>
      ))}
    </Box>
  );
}

function List({ items, center, ...head }: Kind<'list'>) {
  return (
    <Box {...head} name="list">
      <Head {...head} center={center} />
      <ul className="ruled">
        {items.map((item) => (
          <li key={item.title}>
            <h3>{item.icon && <Icon name={item.icon} />}{item.title}</h3>
            <p>{item.text}</p>
            {item.tag && <span className="tag-soft">{item.tag}</span>}
            {item.action && <TextLink href={item.action.href}>{item.action.label}</TextLink>}
          </li>
        ))}
      </ul>
    </Box>
  );
}

function Split({ items, media, flip, boxed, ...head }: Kind<'split'>) {
  const tone = head.tone;
  return (
    <Box {...head} tone={boxed ? 'paper' : tone} name="split">
      <div className="duo" data-flip={flip} data-boxed={boxed} data-tone={boxed ? tone : undefined}>
        <div>
          <Head {...head} />
          {items && media && <ul className="points">{items.map((item) => <li key={item.title}><ItemBody item={item} /></li>)}</ul>}
        </div>
        {media ? <Scene {...media} /> : items && <ol className="numbered">{items.map((item) => <li key={item.title}><ItemBody item={item} /></li>)}</ol>}
      </div>
    </Box>
  );
}

function TabbedSection({ items, center, boxed, ...head }: Kind<'tabs'>) {
  const name = head.id ?? 'tabs';
  return (
    <Box {...head} tone={boxed ? 'paper' : head.tone} name="tabbed">
      <div data-boxed={boxed} data-tone={boxed ? head.tone : undefined}>
        <Head {...head} center={center} />
        <TabPanels name={name} label={head.title ?? 'Examples'} center={center} items={items.map(({ id, name }) => ({ id, name }))}>
          {items.map((item) => (
            <div className="duo" key={item.id} data-solo={!item.text}>
              {item.media && <Scene {...item.media} />}
              {item.text && <div><ItemBody item={item} /></div>}
            </div>
          ))}
        </TabPanels>
      </div>
    </Box>
  );
}

function Tiles({ items, ...head }: Kind<'tiles'>) {
  return (
    <Box {...head} name="tiles">
      <Head {...head} center />
      <ul className="grid" data-columns={4} data-look="rule">
        {items.map((t) => (
          <li key={t.title}>
            <i className="letter" aria-hidden="true">{t.letter}</i>
            <h3>{t.href ? <Go href={t.href}>{t.title}</Go> : t.title}</h3>
            <p><Phrase lang={t.lang}>{t.text}</Phrase></p>
          </li>
        ))}
      </ul>
    </Box>
  );
}

/** What someone asked, what Mansa did, and why it helps. */
export function ExampleView({ example: e }: { example: Example }) {
  return (
    <>
      <div className="example-panel" data-look={e.tone}>
        <div className="prompt-card" data-tone="dark"><p className="mono">Prompt</p><p>{e.prompt}</p></div>
        <Scene screen={e.screen} />
      </div>
      <div className="example-foot"><h3>{e.point}</h3><p>{e.detail}</p></div>
    </>
  );
}

function Examples({ items, ...head }: Kind<'examples'>) {
  return (
    <Box {...head} name="examples">
      <div className="example-intro" id="examples">
        <div className="example-thumbs">
          {items.map((e) => <a key={e.id} href={`#${e.id}`} aria-label={e.title}><Scene screen={e.screen} photo={e.photo} decorative sizes="16rem" /></a>)}
        </div>
        <Head {...head} />
      </div>
      {items.map((e) => (
        <article key={e.id} id={e.id} className="example">
          <Head title={e.title} text={e.text} center />
          <ul className="tags" aria-label="Useful for">{e.tags.map((t) => <li className="tag-soft" key={t}>{t}</li>)}</ul>
          <ExampleView example={e} />
        </article>
      ))}
    </Box>
  );
}

function FaqSection({ items, groups, ...head }: Kind<'faq'>) {
  return (
    <Box {...head} id={head.id ?? 'faq'} name="faq">
      <Head {...head} title={head.title ?? 'Frequently asked questions'} />
      {items && <Faq items={items} />}
      {groups && <TabPanels name="faq" label="Question topics" items={groups}>{groups.map((g) => <Faq key={g.id} items={g.items} />)}</TabPanels>}
    </Box>
  );
}

function Quote({ story, ...box }: Kind<'quote'>) {
  const s = storyOf(story);
  if (!s) return null;
  return (
    <Box {...box} tone={box.tone ?? 'cream'} name="big-quote">
      <figure>
        <blockquote>“{s.quote}”</blockquote>
        <figcaption>{s.person}, {s.role}, {s.name}</figcaption>
        {STORY_PAGES.some((p) => p.slug === s.slug) && <ButtonLink href={`/enterprise/customers/${s.slug}`} variant="outline" size="sm" arrow>Read story</ButtonLink>}
      </figure>
    </Box>
  );
}

export function QuoteCard({ story }: { story: string }) {
  const s = storyOf(story);
  if (!s) return null;
  return (
    <figure className="quote-card">
      <b>{s.name}</b>
      <blockquote>“{s.quote}”</blockquote>
      <figcaption>{s.person}<span>{s.role}</span></figcaption>
    </figure>
  );
}

function Quotes({ stories: all, ...head }: Kind<'quotes'>) {
  const stories = all.filter((s) => storyOf(s));
  if (!stories.length) return null;
  return (
    <Box {...head} name="quotes">
      <Head {...head} center />
      <div className="grid" data-columns={stories.length as 2 | 3}>{stories.map((s) => <QuoteCard key={s} story={s} />)}</div>
    </Box>
  );
}

export function Stats({ items }: { items: [value: string, label: string][] }) {
  return <dl className="stats">{items.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function PhotoCta({ photo = 'dusk', look = 'photo', title, text, actions }: Omit<Kind<'cta'>, 'kind'>) {
  return (
    <section className="photo-cta" data-look={look}>
      {look === 'photo' && <Picture name={`photo-${photo}`} sizes="100vw" />}
      <div className="wrap"><Head title={title} text={text} actions={actions} tone="dark" center /></div>
    </section>
  );
}

/* ---------- Putting a page together ---------- */

export function SectionView({ section, first }: { section: Section; first?: boolean }) {
  if ('told' in section && section.told) return <StoryView name={section.told} section={section} />;
  switch (section.kind) {
    case 'hero': return <Hero {...section} first={first} />;
    case 'logos': return <Logos {...section} />;
    case 'features': return <Features {...section} />;
    case 'media': return <MediaCards {...section} />;
    case 'alternate': return <Alternate {...section} />;
    case 'list': return <List {...section} />;
    case 'split': return <Split {...section} />;
    case 'sidetabs': return <Box {...section} name="sidetabs"><Head {...section} center /><SideTabs name={section.id ?? 'side'} label={section.title ?? 'Ways to use Mansa'} items={section.items.map(({ title, text }) => ({ id: title, title, text: text! }))}>{section.items.map((item) => <Scene key={item.title} {...item.media!} />)}</SideTabs></Box>;
    case 'tabs': return <TabbedSection {...section} />;
    case 'tiles': return <Tiles {...section} />;
    case 'examples': return <Examples {...section} />;
    case 'faq': return <FaqSection {...section} />;
    case 'quote': return <Quote {...section} />;
    case 'quotes': return <Quotes {...section} />;
    case 'stats': return <Box {...section} name="stats-wrap"><Head {...section} center /><Stats items={section.items} /></Box>;
    case 'cta': return <PhotoCta {...section} />;
    case 'custom': return null;
  }
}

/** Draws a page from its content. A section of kind "custom" is replaced by the part of the same name in `custom`. */
export function PageView({ page, custom = {} }: { page: Page; custom?: Record<string, ReactNode> }) {
  return (
    <>
      {page.crumbs && <Crumbs items={page.crumbs} />}
      {page.sections.map((section, i) => (section.kind === 'custom' ? <Fragment key={i}>{custom[section.name]}</Fragment> : <SectionView key={i} section={section} first={i === 0} />))}
    </>
  );
}

