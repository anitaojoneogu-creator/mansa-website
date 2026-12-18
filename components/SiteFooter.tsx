'use client';

import { FOOTER, FOOTER_WORDS, SOCIAL } from '@/content/site';
import { usePath } from '@/hooks/usePath';
import { EMAIL } from './fields';
import { MailForm } from './MailForm';
import { Go, Icon, Logo } from './ui';

/** The large closing line and the light or dark look change from page to page. Both are set in FOOTER_WORDS. */
export function SiteFooter() {
  const path = usePath();
  const [, words, dark] = FOOTER_WORDS.find(([start]) => path.startsWith(start)) ?? ['', 'The AI built for Africa', false];
  return (
    <footer className="footer" data-dark={dark}>
      <div className="wrap foot">
        <div className="foot-brand">
          <Go href="/" aria-label="Mansa, home"><Logo width={148} /></Go>
          <p>Africa’s AI thinking partner, built by African Languages Lab.</p>
          <div className="foot-news">
            <h2 className="label" id="foot-news-title">Subscribe to our newsletter</h2>
            <MailForm bar kind="list" id="foot-news" subject="Mansa newsletter" fields={[{ ...EMAIL, label: 'Your email address', placeholder: 'Your email', ask: 'email address' }]} button="Subscribe" />
          </div>
          <div className="foot-apps">
            <ul className="social">{SOCIAL.map((s) => <li key={s.name}><Go href={s.href} aria-label={`Mansa on ${s.name}`}><Icon name={s.icon} /></Go></li>)}</ul>
            {/* The App Store and Google Play badges are on hold with the apps: see LAUNCH-HOLD.md. */}
            <p className="copyright">© 2026 Mansa by African Languages Lab</p>
          </div>
        </div>
        <nav className="foot-links" aria-label="Footer">
          {FOOTER.map((column) => (
            <div key={column.title}>
              <h2 className="label">{column.title}</h2>
              {column.groups.map((group) => (
                <div key={group.title ?? 'all'}>
                  {group.title && <h3 className="label">{group.title}</h3>}
                  <ul>{group.links.map((l) => <li key={l.label}><Go href={l.href}>{l.label}</Go></li>)}</ul>
                </div>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <p className="big-words" aria-hidden="true" style={{ '--letters': words.length } as React.CSSProperties}>{words}</p>
    </footer>
  );
}
