'use client';

import Image from 'next/image';
import { useState } from 'react';
import { file } from '@/content/site';
import { LOGOS, STORIES } from '@/content/unverified';
import { Picture } from './Screen';
import { Eyebrow, Icon } from './ui';

/** The logos of organizations that use Mansa. Each logo is drawn at the same height. A copy for the marquee is hidden from screen readers. */
export function LogoList({ count, copy }: { count?: number; copy?: boolean }) {
  return (
    <ul className="logo-list" {...(copy ? { 'aria-hidden': true } : { 'aria-label': 'Customers and partners' })}>
      {LOGOS.slice(0, count).map((l) => (
        <li key={l.name}>
          {/* A plain img: small logos, some SVG, shown as they are. */}
          <img src={file(l.src)} alt={l.label || copy ? '' : l.name} width={l.width} height={l.height} loading="lazy" data-icon={l.label || undefined} />
          {l.label && <span>{l.name}</span>}
        </li>
      ))}
    </ul>
  );
}

/**
 * The logos scroll past in a loop. Four copies make two identical halves, so moving by half joins up without a jump, even on a wide screen.
 * Hovering pauses it, and so does the button, which touch screens need. With reduced motion the logos stand still (motion.css).
 */
export function LogoMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee" data-paused={paused}>
      <div className="marquee-window">
        <div className="marquee-track">
          <LogoList /><LogoList copy /><LogoList copy /><LogoList copy />
        </div>
      </div>
      <button type="button" className="round line" aria-label={paused ? 'Play the logos' : 'Pause the logos'} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} /></button>
    </div>
  );
}

export function CustomerWall() {
  return (
    <section className="section alt" aria-labelledby="wall-title">
      <div className="wrap wall">
        {/* The customer count (CUSTOMER_COUNT) is on hold until it is confirmed: see LAUNCH-HOLD.md. */}
        <h2 id="wall-title">Organizations building with Mansa</h2>
        <LogoMarquee />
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
