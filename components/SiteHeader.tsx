'use client';

import { Fragment, type MouseEvent, useEffect, useRef, useState } from 'react';
import { DARK_HEADER, LINKS, MENUS, NAV_LINKS } from '@/content/site';
import { usePath } from '@/hooks/usePath';
import { ButtonLink, Go, Icon, Logo } from './ui';

const COLLAPSED = '(max-width: 70rem)'; // keep in step with "Nav collapses" in styles/layout.css
const REM_PER_COLUMN = 16.375;

export function SiteHeader() {
  const [navOpen, setNavOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [instant, setInstant] = useState(false); // keyboard use never waits for an animation
  const [left, setLeft] = useState(0);
  const path = usePath();
  const dark = DARK_HEADER.includes(path);
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  const closeAll = () => { setNavOpen(false); setOpen(null); };

  // Line the panel up with its button, but keep it inside the page margins.
  const show = (label: string, button: HTMLElement) => {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const bar = button.closest('.bar')!.getBoundingClientRect();
    const width = Math.min(MENUS.find((m) => m.label === label)!.columns.length * REM_PER_COLUMN * rem + 2.5 * rem, bar.width);
    setLeft(Math.max(0, Math.min(button.getBoundingClientRect().left - bar.left, bar.width - width)));
    setOpen(label);
  };
  const onTrigger = (label: string) => (e: MouseEvent<HTMLButtonElement>) => {
    setInstant(e.detail === 0);
    if (open === label) setOpen(null);
    else show(label, e.currentTarget);
  };

  useEffect(() => {
    document.documentElement.style.overflow = navOpen ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [navOpen]);

  useEffect(() => {
    const media = matchMedia(COLLAPSED);
    media.addEventListener('change', closeAll);
    return () => media.removeEventListener('change', closeAll);
  }, []);

  useEffect(() => {
    if (!navOpen && !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setInstant(true);
      (navOpen ? burger.current : header.current!.querySelector<HTMLElement>('.nav-trigger[aria-expanded="true"]'))?.focus();
      closeAll();
    };
    const onPointer = (e: PointerEvent) => {
      if (!navOpen && !header.current!.contains(e.target as Node)) { setInstant(false); setOpen(null); }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer); };
  }, [navOpen, open]);

  return (
    <header className="site-header" data-dark={dark} ref={header} onBlur={(e) => {
      if (!navOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) { setInstant(true); setOpen(null); }
    }}>
      <div className="bar">
        <Go className="brand" href="/" aria-label="Mansa, home" onClick={closeAll}><Logo /></Go>

        <nav className="nav" id="nav" aria-label="Main" data-open={navOpen} onClick={(e) => { if ((e.target as Element).closest('a')) closeAll(); }}>
          {MENUS.map((menu) => (
            <Fragment key={menu.label}>
            <div className="nav-item">
              <button className="nav-trigger" type="button" aria-expanded={open === menu.label} aria-controls={`menu-${menu.label}`} onClick={onTrigger(menu.label)}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse' && open && open !== menu.label && !navOpen) { setInstant(true); show(menu.label, e.currentTarget); } }}>
                {menu.label} <Icon name="down" />
              </button>
              <div className="mega" id={`menu-${menu.label}`} data-open={open === menu.label} data-instant={instant} style={{ '--columns': menu.columns.length, '--left': `${left}px` } as React.CSSProperties}>
                <div className="mega-columns">
                  {menu.columns.map((column) => (
                    <div key={column.title}>
                      <p id={`${menu.label}-${column.title}`}>{column.title}</p>
                      <ul aria-labelledby={`${menu.label}-${column.title}`}>
                        {column.links.map((l) => <li key={l.label}><Go href={l.href}>{l.label}{l.href.startsWith('http') && <Icon name="out" />}</Go></li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mega-foot"><strong>{menu.note}</strong>{menu.actions.map((a) => <ButtonLink key={a.label} href={a.href} variant="outline" size="sm">{a.label}</ButtonLink>)}</div>
              </div>
            </div>
            {NAV_LINKS.filter((l) => l.after === menu.label).map((l) => <div className="nav-item" key={l.label}><Go className="nav-trigger" href={l.href} aria-current={path === l.href ? 'page' : undefined}>{l.label}</Go></div>)}
            </Fragment>
          ))}
          <div className="nav-extra"><ButtonLink href={LINKS.app} variant="outline">Log in</ButtonLink><ButtonLink href={LINKS.sales} variant="outline">Contact sales</ButtonLink></div>
        </nav>

        <div className="actions">
          <Go className="login" href={LINKS.app}>Log in</Go>
          <span className="sales"><ButtonLink href={LINKS.sales} variant="outline" size="sm">Contact sales</ButtonLink></span>
          <ButtonLink href={LINKS.app} size="sm">Try Mansa</ButtonLink>
        </div>
        <button ref={burger} className="burger" type="button" aria-expanded={navOpen} aria-controls="nav" aria-label="Menu" onClick={() => (navOpen ? closeAll() : setNavOpen(true))}>
          <Icon name={navOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
