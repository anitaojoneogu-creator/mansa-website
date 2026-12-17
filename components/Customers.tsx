'use client';

import Image from 'next/image';
import { useState } from 'react';
import { file } from '@/content/site';
import { CUSTOMER_COUNT, LOGOS, STORIES } from '@/content/unverified';
import { Picture } from './Screen';
import { Eyebrow, Icon } from './ui';

/** The logos of organizations that use Mansa. Each logo is drawn at the same height. */
export function LogoList({ count }: { count?: number }) {
  return (
    <ul className="logo-list" aria-label="Customers and partners">
      {LOGOS.slice(0, count).map((l) => (
        <li key={l.name}>
          {/* A plain img: small logos, some SVG, shown as they are. */}
          <img src={file(l.src)} alt={l.label ? '' : l.name} width={l.width} height={l.height} loading="lazy" data-icon={l.label || undefined} />
          {l.label && <span>{l.name}</span>}
        </li>
      ))}
    </ul>
  );
}

export function CustomerWall() {
  return (
    <section className="section alt" aria-labelledby="wall-title">
      <div className="wrap wall">
        <h2 id="wall-title"><b>{CUSTOMER_COUNT}</b> organizations across Africa trust Mansa</h2>
        <LogoList />
      </div>
    </section>
  );
}

export function CustomerProof() {
  const [at, setAt] = useState(0);
  const [way, setWay] = useState(1); // 1 is forward, -1 is back
  const go = (by: number) => { setWay(by); setAt((at + by + STORIES.length) % STORIES.length); };
  const story = (offset: number) => STORIES[(at + offset + STORIES.length) % STORIES.length];
  const lead = story(0);
  return (
    <section className="section" aria-labelledby="proof-title">
      <div className="wrap">
        <div className="bar-head">
          <div><Eyebrow>Customer proof</Eyebrow><h2 id="proof-title" className="h2-lg">Built for <span className="nowrap">real-world</span> results</h2></div>
          <div className="arrows">
            <button type="button" className="round line" aria-label="Previous story" onClick={() => go(-1)}><Icon name="back" /></button>
            <button type="button" className="round line" aria-label="Next story" onClick={() => go(1)}><Icon name="arrow" /></button>
          </div>
        </div>
        <div className="proof" style={{ '--way': way } as React.CSSProperties}>
          <figure className="quote" aria-live="polite">
            <Picture key={lead.photo} name={`photo-${lead.photo}`} sizes="(max-width: 48rem) 100vw, 47rem" />
            <div className="swap" key={lead.name}>
              <Icon name="quote" />
              <blockquote>“{lead.quote}”</blockquote>
              <figcaption>{lead.avatar ? <Image className="avatar" src={file(`/img/${lead.avatar}.webp`)} alt="" width={48} height={48} /> : <i aria-hidden="true">{lead.person.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')}</i>}<p><strong>{lead.person}</strong><span>{lead.role}</span></p><b>{lead.name}</b></figcaption>
            </div>
          </figure>
          {[1, 2].map((offset) => {
            const s = story(offset);
            return (
              <article className={`card result r${offset}`} key={offset}>
                <div className="swap" key={s.name}>
                  <h3>{s.name}</h3><span className="kind">{s.industry}</span>
                  <p className="label warm">Result</p><p>{s.result}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
