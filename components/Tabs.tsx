'use client';

import { type KeyboardEvent, type ReactNode, useEffect, useRef } from 'react';

type Item = { id: string };
type Props<T extends Item> = {
  label: string;
  name: string; // makes the ids unique on the page
  items: readonly T[];
  value: string;
  onChange: (id: string) => void;
  render: (item: T, index: number) => ReactNode;
  className: string;
  vertical?: boolean;
};

/** A row (or column) of tabs: one Tab stop, arrow keys move and select, and the row scrolls when it doesn't fit. */
export function Tabs<T extends Item>({ label, name, items, value, onChange, render, className, vertical }: Props<T>) {
  const list = useRef<HTMLDivElement>(null);
  const ink = useRef<HTMLSpanElement>(null);
  const byKey = useRef(false);

  // The highlight is one layer behind all the tabs, cut to the shape of the selected one, so it can slide.
  const place = (slide: boolean) => {
    if (!list.current) return; // the page is being replaced
    const el = list.current, box = ink.current!;
    const tab = el.querySelector<HTMLElement>('[aria-selected="true"]')!;
    box.dataset.slide = String(slide);
    box.style.width = box.style.height = '0';
    const width = el.scrollWidth, height = el.scrollHeight;
    box.style.width = `${width}px`;
    box.style.height = `${height}px`;
    const cut = (by: number) => `inset(${tab.offsetTop + by}px ${width - tab.offsetLeft - tab.offsetWidth + by}px ${height - tab.offsetTop - tab.offsetHeight + by}px ${tab.offsetLeft + by}px round ${getComputedStyle(tab).borderRadius})`;
    box.style.clipPath = cut(0);
    (box.firstElementChild as HTMLElement).style.clipPath = cut(1);
    el.dataset.ink = '';
  };

  useEffect(() => { // runs at once, then whenever a tab changes size
    const watcher = new ResizeObserver(() => place(false));
    watcher.observe(list.current!);
    list.current!.querySelectorAll('[role="tab"]').forEach((tab) => watcher.observe(tab));
    return () => watcher.disconnect();
  }, []);

  useEffect(() => { // keep the selected tab in view without moving the page
    const el = list.current!;
    const smooth = el.dataset.ink === '' && !byKey.current && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el.dataset.ink === '') place(!byKey.current);
    byKey.current = false;
    const tab = el.querySelector<HTMLElement>('[aria-selected="true"]')!;
    if (el.scrollWidth > el.clientWidth) el.scrollTo({ left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'instant' });
  }, [value]);

  const onKeyDown = (e: KeyboardEvent) => {
    const at = items.findIndex((i) => i.id === value);
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : move ? (at + move + items.length) % items.length : -1;
    if (to < 0) return;
    e.preventDefault();
    byKey.current = true; // the highlight jumps for keyboard use, as menus do
    onChange(items[to].id);
    list.current!.querySelectorAll<HTMLElement>('[role="tab"]')[to].focus({ preventScroll: true });
  };

  return (
    <div ref={list} className={className} role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : undefined} onKeyDown={onKeyDown}>
      <span className="ink" ref={ink} aria-hidden="true"><i /></span>
      {items.map((item, i) => (
        <button key={item.id} type="button" role="tab" id={`${name}-tab-${item.id}`} aria-selected={item.id === value} aria-controls={`${name}-panel`} tabIndex={item.id === value ? 0 : -1} onClick={() => onChange(item.id)}>
          {render(item, i)}
        </button>
      ))}
    </div>
  );
}

export const panelProps = (name: string, value: string) => ({ role: 'tabpanel', id: `${name}-panel`, 'aria-labelledby': `${name}-tab-${value}` });
