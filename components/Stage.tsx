'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

/** Which step of a pinned section is under the middle of the screen. Put the `ref` on an element with one child for each step. */
export function useStep() {
  const [at, setAt] = useState(0);
  const marks = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const steps = [...marks.current!.children];
    const watcher = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setAt(steps.indexOf(e.target));
    }, { rootMargin: '-50% 0px' });
    for (const step of steps) watcher.observe(step);
    return () => watcher.disconnect();
  }, []);
  return [at, marks] as const;
}

type StageProps = { id?: string; name: string; steps: number; tone?: string; children: ReactNode };

/**
 * A section that holds still while its story is told by scrolling. `data-at` is the step being told, so CSS can show the right picture.
 * On a phone, and with reduced motion, it's an ordinary section with everything in a list. Styles: styles/stories.css.
 */
export function Stage({ id, name, steps, tone = 'paper', children }: StageProps) {
  const [at, marks] = useStep();
  return (
    <section id={id} className={`section sec story ${name}`} data-tone={tone} data-at={at}>
      <div className="marks" ref={marks} aria-hidden="true">{Array.from({ length: steps }, (_, i) => <i key={i} />)}</div>
      <div className="pin">{children}</div>
    </section>
  );
}

/** The four big lines on the Mansa Chat page. Scrolling opens the next one; pressing one opens it too. */
export function Fluent({ label, items }: { label: string; items: readonly (readonly [title: string, text: string])[] }) {
  const [at, marks] = useStep();
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pinned = marks.current!.offsetHeight > 0; // on a phone nothing opens by itself
    if (pinned) list.current!.querySelectorAll('details')[at].open = true; // they share a name, so the others close
  }, [at, marks]);
  return (
    <section className="section sec story fluent" data-tone="cream">
      <div className="marks" ref={marks} aria-hidden="true">{items.map(([title]) => <i key={title} />)}</div>
      <div className="pin">
        <div className="wrap" ref={list}>
          <p className="mono">{label}</p>
          {items.map(([title, text], i) => <details key={title} name="fluent" open={i === 0} style={{ '--i': i } as React.CSSProperties}><summary><h2>{title}</h2></summary><p className="lead">{text}</p></details>)}
        </div>
      </div>
    </section>
  );
}
