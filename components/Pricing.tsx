import type { ReactNode } from 'react';
import { COMPARE, ORGANIZATIONS, PRICING_TABS, RATES, TIERS, TOKENS } from '@/content/pages/pricing';
import { LINKS } from '@/content/site';
import { PlanCards } from './EnterpriseParts';
import { Head } from './Sections';
import { ButtonLink, Go, Icon } from './ui';

// Parts that only the pricing pages use. The words and prices are in content/pages/pricing.ts.

function Top({ at, children }: { at: string; children: ReactNode }) {
  return (
    <section className="hero-page pricing-top">
      <div className="wrap">
        <h1 className="h1-page">Pricing</h1>
        <nav className="shelves" aria-label="Pricing">{PRICING_TABS.map(([name, href]) => <Go key={href} href={href} aria-current={name === at ? 'page' : undefined} data-here={name === at || undefined}>{name}</Go>)}</nav>
        {children}
      </div>
    </section>
  );
}

export function Tiers() {
  return (
    <Top at="Individual">
      <h2 className="sr-only">Individual plans</h2>
      <ul className="tiers">
        {TIERS.map((t) => (
          <li key={t.name} data-tone={t.best ? 'dark' : undefined}>
            <Icon name={t.icon} />
            {t.best && <span className="status">Recommended</span>}
            <h3>{t.name}</h3>
            <p>{t.about}</p>
            <p className="price"><strong>{t.price}</strong> {t.price !== '$0' && 'per month'}</p>
            <ButtonLink href={LINKS.app} variant={t.best ? 'light' : t.lead ? 'primary' : 'outline'} size="sm">{t.action}</ButtonLink>
            {t.lead && <p className="lead-in">{t.lead}</p>}
            <ul className="checks">{t.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul>
          </li>
        ))}
      </ul>
      <p className="small-print">Mansa Chat and Mansa Agent are covered by your plan. Mansa Translate, Mansa Transcribe and Mansa TTS are usage-based and paid from Mansa Credits in the app or through the API. Usage beyond your plan is pay as you go.</p>
    </Top>
  );
}

const cell = (value: string | boolean) => {
  if (typeof value === 'string') return value;
  return value ? <><Icon name="check" /><span className="sr-only">Included</span></> : <><span aria-hidden="true">–</span><span className="sr-only">Not included</span></>;
};

export function Compare() {
  return (
    <section className="section sec" data-tone="paper" id="compare">
      <div className="wrap">
        <Head title="Compare features across plans" />
        <div className="compare" tabIndex={0} role="region" aria-label="Plan comparison">
          <table>
            <thead><tr><td />{TIERS.map((t) => <th key={t.name} scope="col">{t.name}</th>)}</tr></thead>
            {COMPARE.map(({ group, rows }) => (
              <tbody key={group}>
                <tr><th colSpan={5} scope="colgroup"><span>{group}</span></th></tr>
                {rows.map(([name, ...values]) => <tr key={name}><th scope="row">{name}</th>{values.map((v, i) => <td key={i}>{cell(v)}</td>)}</tr>)}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}

export function ModelPrice() {
  return (
    <Top at="API">
      <div className="api-price">
        <h2>Pay as you go with Mansa Credits</h2>
        <p>API usage is billed by usage from your Mansa Credits balance. No minimum spend to start.</p>
        <div className="model-price">
          <div><h3>Mansa AI</h3><code>mansa-ai</code><p>Chat, writing, reasoning and translation in African languages.</p></div>
          <dl>{TOKENS.map(([name, price]) => <div key={name}><dt>{name}</dt><dd><strong>{price}</strong> per 1M tokens</dd></div>)}</dl>
        </div>
      </div>
    </Top>
  );
}

export function Rates() {
  return (
    <section className="section sec" data-tone="cream">
      <div className="wrap">
        <Head title="Mansa Tools and platform features" />
        <ul className="ruled rates">{RATES.map(([name, about, price, unit]) => <li key={name}><h3>{name}</h3><p>{about}</p><p><strong>{price}</strong> {unit}</p></li>)}</ul>
      </div>
    </section>
  );
}

export const Organizations = () => <Top at="Enterprise"><h2 className="sr-only">Plans for organizations</h2><PlanCards plans={ORGANIZATIONS} /></Top>;
