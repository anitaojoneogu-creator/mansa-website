import { Fragment, type ReactNode } from 'react';
import { TabPanels } from './TabPanels';

// The privacy policy and terms. The words are plain text in content/legal.ts, written by the legal team:
// numbered lines ("1.", "4.1", "4.2.1.") become headings, lines starting "* " become lists,
// and email and web addresses become links.

type Block = { kind: 'h2' | 'h3' | 'h4' | 'p'; text: string } | { kind: 'ul'; items: string[] };

function parse(raw: string): Block[] {
  const blocks: Block[] = [];
  let list: string[] | null = null;
  const flush = () => { if (list?.length) blocks.push({ kind: 'ul', items: list }); list = null; };
  for (const line of raw.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim())) {
    if (!line) continue;
    if (line.startsWith('* ')) { (list ??= []).push(line.slice(2).trim()); continue; }
    flush();
    const kind = /^\d+\.\d+\.\d+\.?\s/.test(line) ? 'h4' : /^\d+\.\d+\.?\s/.test(line) ? 'h3' : /^\d+\.\s/.test(line) ? 'h2' : 'p';
    blocks.push({ kind, text: line });
  }
  flush();
  return blocks;
}

const LINK = /([\w.+-]+@[\w-]+\.[\w.-]+|https?:\/\/[^\s)]+|www\.[\w-]+(?:\.[\w-]+)+)/g;

function linked(text: string): ReactNode {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const email = part.includes('@') && !part.startsWith('http');
    const href = email ? `mailto:${part}` : part.startsWith('http') ? part : `https://${part}`;
    return <a key={i} href={href} {...(!email && { target: '_blank', rel: 'noopener noreferrer' })}>{part}</a>;
  });
}

function Doc({ text, updated }: { text: string; updated: string }) {
  return (
    <div className="prose legal">
      <p className="mono">Last updated {updated}</p>
      {parse(text).map((b, i) => {
        if (b.kind === 'ul') return <ul key={i}>{b.items.map((item, j) => <li key={j}>{linked(item)}</li>)}</ul>;
        const Tag = b.kind;
        return <Tag key={i}>{linked(b.text)}</Tag>;
      })}
    </div>
  );
}

export type LegalVersion = { country: string; updated: string; text: string };

/** A legal page, with one tab for each country's version. */
export function LegalView({ title, versions }: { title: string; versions: LegalVersion[] }) {
  const id = (country: string) => country.toLowerCase().replace(/\s+/g, '-');
  return (
    <article className="article">
      <header className="wrap narrow"><h1 className="h1-page">{title}</h1></header>
      <div className="wrap narrow legal-versions">
        <TabPanels name="legal" label="Country" items={versions.map((v) => ({ id: id(v.country), name: v.country }))}>
          {versions.map((v) => <Doc key={v.country} text={v.text} updated={v.updated} />)}
        </TabPanels>
      </div>
    </article>
  );
}
