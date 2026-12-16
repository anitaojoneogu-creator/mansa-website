import type { CSSProperties } from 'react';
import type { Industry } from '@/content/industries';
import { SCREENS } from '@/content/screens';
import { LINKS } from '@/content/site';
import { AppWindow } from './AppWindow';
import { Play } from './Play';
import { Picture, Scene } from './Screen';
import { Crumbs, SectionView } from './Sections';
import { Icon, TextLink, ButtonLink } from './ui';

/** Four tools joined by lines to the Mansa mark. */
export function Connect({ title, text, tools }: Industry['connect']) {
  return (
    <section className="section sec connect" data-tone="paper">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="lead">{text}</p>
        <ul>{tools.map(([icon, name]) => <li key={name}><i><Icon name={icon} /></i>{name}</li>)}</ul>
        <div className="connect-hub" aria-hidden="true"><Icon name="branch" />Mansa</div>
        <TextLink href="/products/plugins">Explore connectors</TextLink>
      </div>
    </section>
  );
}

export function IndustryView({ industry: p }: { industry: Industry }) {
  const report = SCREENS[`${REPORTS[p.slug]}-report`];
  const facts = report.blocks[0].kind === 'facts' ? report.blocks[0].items : [];
  return (
    <>
      <Crumbs items={[{ label: 'Enterprise', href: '/enterprise' }, { label: 'Industries', href: '' }, { label: p.name, href: '' }]} />
      <section className="hero-page industry-hero" data-split="true">
        <div className="wrap">
          <div className="head">
            <h1 className="h1-page">{p.title}</h1>
            <p className="lead">{p.lead}</p>
            <ButtonLink href={LINKS.app} variant="dark">Get started</ButtonLink>
          </div>
          <div className="day">
            <Play seconds={2} first><AppWindow name={p.day.app} title={p.day.heading} badge="Example" menu={[['grid', 'Today'], ['users', p.day.first], ['mic', 'Interpret'], ['file', 'Notes'], ['chart', 'Reports']]}>
              <ul className="day-rows" style={{ '--at': '.6s', '--for': '.16s' } as CSSProperties}>{p.day.rows.map(([languages, what, time], i) => <li key={what} className="act" style={{ '--i': i } as CSSProperties}><i /><div><strong>{what}</strong><span>{languages}</span></div><time>{time}</time></li>)}</ul>
            </AppWindow></Play>
            <div className="day-prompt"><p>{p.day.prompt}</p><span><Icon name="plus" /><i className="app-dark"><Icon name="up" /></i></span></div>
          </div>
        </div>
      </section>
      <SectionView section={{ kind: 'logos', text: p.built }} />
      <section className="section sec statement" data-tone="paper">
        <div className="wrap">
          <h2>{p.statement}</h2>
          <div className="duo">
            <Scene screen={REPORTS[p.slug]} photo={p.photo} />
            <ul className="points">{p.points.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
          </div>
        </div>
      </section>
      <SectionView section={{ kind: 'quote', story: p.story }} />
      <section className="section sec cases" data-tone="dark">
        <div className="wrap">
          <h2>{p.cases.title}</h2>
          <div className="cases-report">
            <Picture name={`photo-${p.photo}`} />
            <div className="report">
              <div><strong>{report.title}</strong><span className="badge">Example</span></div>
              <dl>{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
            </div>
          </div>
          <ul className="grid" data-columns={3} data-look="card">{p.cases.items.map(([icon, title, text]) => <li key={title}><i className="feature-icon"><Icon name={icon} /></i><h3>{title}</h3><p>{text}</p></li>)}</ul>
        </div>
      </section>
      <Connect {...p.connect} />
      <SectionView section={{ kind: 'faq', items: p.faq, groups: p.faqGroups }} />
      <SectionView section={{ kind: 'cta', look: 'glow', title: `Get more done with Mansa for ${p.short}`, actions: [{ label: 'Get started', href: LINKS.app }, { label: 'Contact sales', href: LINKS.sales }] }} />
    </>
  );
}

// The name of each industry's screens in content/screens.ts.
const REPORTS: Record<string, string> = { agriculture: 'agriculture', education: 'education', 'fintech-and-banking': 'banking', 'government-and-legal': 'government', healthcare: 'healthcare', nonprofits: 'nonprofits', telecoms: 'telecoms' };
