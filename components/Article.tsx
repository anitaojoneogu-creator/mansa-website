import Image from 'next/image';
import { file } from '@/content/site';
import { ARTICLES, type Article, articleHref, dateOf, type Part } from '@/content/articles';
import type { Media } from '@/content/types';
import { Poster, Scene } from './Screen';
import { Share } from './Share';
import { Go, TextLink } from './ui';

/* ---------- Cards and rows ---------- */

const metaOf = (a: Article) => [a.topic, a.date && dateOf(a.date), a.minutes && `${a.minutes} min read`].filter(Boolean).join(' · ');

type CardProps = { href: string; media: Media; label?: string; title: string; text?: string; first?: boolean; level?: 2 | 3 };

/** A picture, a title and a line of text. The whole card is one link. */
export function Card({ href, media, label, title, text, first, level = 3 }: CardProps) {
  const Title = `h${level}` as 'h2' | 'h3';
  return (
    <article className="link-card">
      <Scene {...media} decorative first={first} sizes="(max-width: 48rem) 100vw, 37rem" />
      {label && <p className="mono">{label}</p>}
      <Title><Go href={href}>{title}</Go></Title>
      {text && <p>{text}</p>}
    </article>
  );
}

/** `text` shows the line under the title as well. */
export const ArticleCard = ({ article: a, text, ...rest }: { article: Article; text?: boolean; first?: boolean; level?: 2 | 3 }) => (
  <Card href={articleHref(a)} media={a} label={metaOf(a)} title={a.title} text={text ? a.lead : undefined} {...rest} />
);

/** One line in a list: a small photo, the title and the date. */
export function ArticleRow({ article: a }: { article: Article }) {
  return (
    <article className="row-link">
      <Image src={file(`/img/thumb-${a.photo}.webp`)} alt="" width={88} height={66} />
      <div><h3><Go href={articleHref(a)}>{a.title}</Go></h3><p>{a.lead}</p></div>
      {a.date ? <time dateTime={a.date}>{dateOf(a.date)}</time> : <span>{a.minutes} min read</span>}
    </article>
  );
}

/* ---------- The article page ---------- */

function Body({ part }: { part: Part }) {
  if (typeof part === 'string') return <p>{part}</p>;
  if ('h' in part) return <h2>{part.h}</h2>;
  if ('list' in part) return <ul>{part.list.map(([lead, text]) => <li key={lead}><strong>{lead}</strong> {text}</li>)}</ul>;
  if ('steps' in part) return <ol>{part.steps.map(([lead, text]) => <li key={lead}><strong>{lead}</strong> {text}</li>)}</ol>;
  if ('figure' in part) return <figure className="wide"><Scene screen={part.figure} photo={part.photo} /><figcaption className="mono">{part.caption}</figcaption></figure>;
  return <figure className="pull"><blockquote>{part.quote}</blockquote><figcaption className="mono">{part.by}</figcaption></figure>;
}

/** The words of an article or a story. */
export const Prose = ({ parts }: { parts: Part[] }) => <div className="prose">{parts.map((part, i) => <Body key={i} part={part} />)}</div>;

const PLACES = {
  blog: { name: 'Blog', more: 'Keep reading' },
  news: { name: 'News', more: 'Keep reading' },
  guides: { name: 'Guides', more: 'More guides' },
};

export function ArticleView({ article: a }: { article: Article }) {
  const shelves = a.shelf === 'guides' ? (['guides'] as const) : (['blog', 'news'] as const);
  const more = a.more.map((slug) => ARTICLES.find((x) => x.shelf === a.shelf && x.slug === slug)!);
  return (
    <>
      <article className="article">
        <header className="wrap narrow">
          <nav className="shelves" aria-label="Sections">{shelves.map((s) => <Go key={s} href={`/resources/${s}`} data-here={s === a.shelf || undefined}>{PLACES[s].name}</Go>)}</nav>
          <p className="mono">{metaOf(a)}</p>
          <h1 className="h1-page">{a.title}</h1>
          <p className="lead">{a.lead}</p>
        </header>
        <div className="wrap cover">
          {a.video ? <Poster photo={a.photo} screen={a.screen} title={a.video.title} time={a.video.time} big /> : <Scene screen={a.screen} photo={a.photo} first />}
        </div>
        <div className="wrap narrow">
          <Prose parts={a.body} />
          <footer className="article-foot">
            <TextLink href={a.action.href}>{a.action.label}</TextLink>
            <Share title={a.title} />
          </footer>
        </div>
      </article>
      <section className="section sec" data-tone="cream">
        <div className="wrap">
          <h2 className="more-title">{PLACES[a.shelf].more}</h2>
          <div className="grid" data-columns={3}>{more.map((m) => <ArticleCard key={m.slug} article={m} />)}</div>
        </div>
      </section>
    </>
  );
}
