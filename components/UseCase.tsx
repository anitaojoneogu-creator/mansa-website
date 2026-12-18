import { onSite } from '@/content/hold';
import type { UseCase } from '@/content/use-cases';
import { LINKS } from '@/content/site';
import { hasSession, sessionOf } from '@/content/videos';
import { storyOf } from './Sections';
import { Crumbs, QuoteCard, SectionView } from './Sections';
import { ButtonLink, Go, Icon } from './ui';
import { VideoCard } from './Videos';

/** A dark card with a prompt or a request in it, and a bar underneath that leads to the console. */
export function CodeCard({ label, code, children }: { label: string; code: string; children?: React.ReactNode }) {
  return (
    <div className="code-panel">
      <div className="code-card">
        <p className="mono">{label}</p>
        <pre tabIndex={0} aria-label={label}><code>{code}</code></pre>
      </div>
      {children && <div className="run-bar">{children}</div>}
    </div>
  );
}

export function UseCaseView({ useCase: u }: { useCase: UseCase }) {
  const agent = u.slug === 'operations';
  return (
    <>
      <Crumbs items={[{ label: 'Enterprise', href: '/enterprise' }, { label: 'Use cases', href: '/resources/use-cases' }, { label: u.name, href: '' }]} />
      <SectionView first section={{ kind: 'hero', icon: u.icon, title: u.title, text: u.lead, actions: [u.action, { label: 'Contact sales', href: LINKS.sales }] }} />
      <SectionView section={{ kind: 'logos', count: 8 }} />
      <SectionView section={{ kind: 'features', title: u.values.title, text: u.values.text, items: u.values.items.map(([icon, title, text]) => ({ icon, title, text })) }} />
      <section className="section sec" data-tone="cream">
        <div className="wrap">
          <div className="head"><h2>{u.build.title}</h2><p className="lead">{u.build.text}</p></div>
          <CodeCard label={u.build.label} code={u.build.code}>
            <p>{u.build.test ? <>Test with: “{u.build.test}”</> : u.build.note}</p>
            <ButtonLink href={agent ? LINKS.app : LINKS.console} variant="gold" size="sm" arrow>{agent ? 'Open Mansa' : 'Open the console'}</ButtonLink>
          </CodeCard>
          <div className="built-points">
            <h3>{agent ? 'Built for busy teams' : 'Built for developers'}</h3>
            <ul>{u.build.points.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}</ul>
          </div>
        </div>
      </section>
      {/* What customers say. It hides while every customer it names is on hold (LAUNCH-HOLD.md). */}
      {u.voices.stories.some((s) => storyOf(s)) && (
        <section className="section sec" data-tone="paper">
          <div className="wrap">
            <div className="head"><h2>{u.voices.title}</h2></div>
            <div className="grid" data-columns={3}>
              {hasSession(u.voices.session) && <VideoCard session={sessionOf(u.voices.session)} />}
              {u.voices.stories.map((s) => <QuoteCard key={s} story={s} />)}
            </div>
          </div>
        </section>
      )}
      <section className="section sec" data-tone="paper">
        <div className="wrap">
          <div className="head"><h2>{u.resources.title}</h2></div>
          <ul className="resource-cards">
            {u.resources.links.filter(([, , href]) => onSite(href)).map(([title, kind, href]) => <li key={title}><p className="mono">{kind}</p><h3><Go href={href}>{title}</Go></h3><Icon name={href.startsWith('/') ? 'arrow' : 'out'} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
