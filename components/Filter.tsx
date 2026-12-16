'use client';

import { useSearchParams } from 'next/navigation';
import { Fragment, type ReactNode, Suspense, useRef, useState } from 'react';
import { Icon } from './ui';

/**
 * `topics` are what the buttons match, `text` is what the search matches, and `node` is what gets drawn.
 * Entries with a `group` are listed under that heading. Keep entries of one group together.
 */
export type Entry = { key: string; topics: string[]; text: string; node: ReactNode; group?: string };
type Props = {
  entries: Entry[];
  topics?: string[];
  side?: boolean; // topics in a column on the left
  search?: string; // label of the search box; leave out for no search
  what: string; // what the entries are called, as in "12 languages"
  className?: string;
  columns?: number;
  step?: number; // how many to show at first
  all?: string; // name of the button that shows everything
  // The blog has a title above the topics, a front page above the list, and a heading beside the search box.
  intro?: ReactNode;
  home?: ReactNode;
  title?: string;
};

// Accents don't have to be typed: "ewe" finds "Ewé".
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function List({ entries, topics, side, search, what, className = 'grid', columns, step = Infinity, all = 'All', intro, home, title, asked }: Props & { asked?: string | null }) {
  const [topic, setTopic] = useState(topics?.find((t) => t.toLowerCase() === asked) ?? all);
  const [from, setFrom] = useState(asked);
  if (asked !== from) { // a link to ?topic= was followed on this page
    setFrom(asked);
    setTopic(topics?.find((t) => t.toLowerCase() === asked) ?? all);
  }
  const [words, setWords] = useState('');
  const [limit, setLimit] = useState(step);
  const root = useRef<HTMLDivElement>(null);

  const found = entries.filter((e) => (topic === all || e.topics.includes(topic)) && plain(e.text).includes(plain(words.trim())));
  const filtered = topic !== all || words.trim() !== '';
  const shown = found.slice(0, limit);
  const groups = [...new Set(shown.map((e) => e.group))];

  const used = () => { root.current!.dataset.used = ''; }; // from now on, entries that join the list fade in
  const choose = (t: string) => {
    used();
    if (root.current!.getBoundingClientRect().top < 0) root.current!.scrollIntoView({ behavior: 'instant' }); // the list may be much shorter now
    setTopic(t);
    history.replaceState(null, '', t === all ? location.pathname : `?topic=${encodeURIComponent(t.toLowerCase())}`); // so it can be shared
  };
  const buttons = topics && (
    <div className="filter-topics" role="group" aria-label="Filter by topic">
      {[all, ...topics].map((t) => <button key={t} type="button" aria-pressed={t === topic} onClick={() => choose(t)}>{t}</button>)}
    </div>
  );
  const box = search && (
    <label className="search">
      <Icon name="search" /><span className="sr-only">{search}</span>
      <input type="search" value={words} placeholder={search} onChange={(e) => { used(); setWords(e.target.value); }} enterKeyHint="search" />
    </label>
  );
  const results = (
    <div className="filter-results">
      <p className="sr-only" role="status">{filtered && `${found.length} ${what} found`}</p>
      {groups.map((group) => (
        <Fragment key={group ?? ''}>
          {group && <h2>{group}</h2>}
          <ul className={className} data-columns={columns}>{shown.filter((e) => e.group === group).map((e) => <li key={e.key}>{e.node}</li>)}</ul>
        </Fragment>
      ))}
      {!found.length && <p className="none">No {what} match. <button type="button" onClick={() => { setWords(''); choose(all); }}>Show all</button></p>}
      {found.length > limit && <button type="button" className="btn btn-outline btn-md" onClick={() => { used(); setLimit(Infinity); }}>See more</button>}
    </div>
  );
  if (intro) {
    return (
      <div className="filter" ref={root}>
        <div className="filter-side">{intro}{buttons}</div>
        <div>
          {topic === all && home}
          <div className="filter-bar"><h2>{topic === all ? title : topic}</h2>{box}</div>
          {results}
        </div>
      </div>
    );
  }
  return (
    <div className="filter" data-side={side} ref={root}>
      <div className="filter-bar">{buttons}{box}</div>
      {results}
    </div>
  );
}

function FromAddress(props: Props) {
  const asked = useSearchParams().get('topic');
  return <List {...props} asked={asked} />;
}

/** A list with filter buttons and, if asked for, a search box. A link ending in ?topic=developers opens it on that topic. */
export function Filter(props: Props) {
  return <Suspense fallback={<List {...props} />}><FromAddress {...props} /></Suspense>;
}
