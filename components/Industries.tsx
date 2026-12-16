'use client';

import { type MouseEvent, type ReactNode, useState } from 'react';
import { flushSync } from 'react-dom';
import { INDUSTRIES } from '@/content/products';
import { Hills } from './BuiltWith';
import { Go, Icon } from './ui';

/** `screens`: one phone for each industry, in the same order. It starts playing when its panel opens. */
export function Industries({ screens }: { screens: ReactNode[] }) {
  const [open, setOpen] = useState('support');

  const choose = (id: string) => (e: MouseEvent<HTMLButtonElement>) => {
    const row = e.currentTarget.closest('li')!;
    const before = row.getBoundingClientRect().top;
    flushSync(() => setOpen(id));
    // On phones the panel above closes, so keep the tapped one where the finger is.
    scrollBy({ top: row.getBoundingClientRect().top - before, behavior: 'instant' });
    // The button hides once open, so hand focus to the panel it opened.
    row.querySelector<HTMLElement>('.inside')!.focus({ preventScroll: true });
  };

  return (
    <section className="section" id="solutions" aria-labelledby="industries-title">
      <div className="wrap">
        <h2 id="industries-title" className="h2-sm">Proven where language matters most</h2>
        <p className="under">Five places Mansa is already a fit.</p>
        <ul className="industries">
          {INDUSTRIES.map((item, i) => (
            <li key={item.id} data-look={item.id} data-open={open === item.id}>
              {item.id === 'support' && <Hills />}
              <button type="button" aria-expanded={open === item.id} aria-controls={`industry-${item.id}`} onClick={choose(item.id)}>
                <span className="num">0{i + 1}</span><span className="name">{item.label}</span><i className="round"><Icon name="out" /></i>
              </button>
              <div className="inside" id={`industry-${item.id}`} tabIndex={-1} role="group" aria-label={item.label} inert={open !== item.id}>
                <div>
                  <p className="label">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <Go className="more" href={item.href}>{item.cta} <Icon name="arrow" /></Go>
                </div>
                <div className="mini-phone" inert>{open === item.id && screens[i]}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
