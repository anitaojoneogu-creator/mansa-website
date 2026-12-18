import { LANGUAGES } from '@/content/languages';
import { ASK, CHIPS, DIFFERENCE, HELP, type Plan, TEAM_PLANS } from '@/content/pages/enterprise';
import { CONTACT_EMAIL, LINKS, SOCIAL } from '@/content/site';
import { STORY_PAGES } from '@/content/stories';
import { STORIES } from '@/content/unverified';
import { EMAIL, type Field } from './fields';
import { MailForm } from './MailForm';
import { Picture, Scene } from './Screen';
import { Head, storyOf } from './Sections';
import { ButtonLink, Go, Icon, TextLink } from './ui';

// Parts that only the enterprise pages use. The words are in content/pages/enterprise.ts.

/* ---------- Overview ---------- */

export function OverviewHero() {
  return (
    <section className="hero-page on-photo reach-hero" data-tone="dark">
      <Picture name="photo-savanna" sizes="100vw" first />
      <div className="wrap">
        <h1>AI for every language</h1>
        <p className="lead">Understand. Build. Work in your language.</p>
        <a className="prompt-link" href={LINKS.app}><span className="sr-only">Try Mansa. For example: </span>{ASK}<i><Icon name="arrow" /></i></a>
        <p>One platform, every Mansa product</p>
        <ul className="product-chips">{CHIPS.map(([icon, name, href]) => <li key={name}><Go href={href}><Icon name={icon} />{name}</Go></li>)}</ul>
      </div>
    </section>
  );
}

export function Follow() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap follow-row">
        <h2>Follow Mansa</h2>
        <ul>{SOCIAL.map((s) => <li key={s.name}><ButtonLink href={s.href} variant="ghost" size="sm">{s.name} <Icon name="out" /></ButtonLink></li>)}</ul>
      </div>
    </section>
  );
}

/* ---------- Teams ---------- */

export function PlansBand() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <div className="band" data-tone="dark">
          <div><h2>Plans for every team</h2><p>Start with Pro or Max for the people who need Mansa Agent, and pay for Mansa Translate, Mansa Transcribe and Mansa TTS from Mansa Credits. Talk to us about custom pricing for large teams.</p></div>
          <div className="cta-row"><ButtonLink href="/pricing/enterprise" variant="light">See pricing</ButtonLink><ButtonLink href={LINKS.sales} variant="quiet">Contact sales</ButtonLink></div>
        </div>
      </div>
    </section>
  );
}

/** Plans side by side. */
export function PlanCards({ plans }: { plans: Plan[] }) {
  return (
    <ul className="plan-cards">
      {plans.map((p) => (
        <li key={p.name} data-tone={p.dark ? 'dark' : undefined}>
          <h3>{p.name}</h3>
          <p>{p.about}</p>
          <p className="plan-price">{p.price}</p>
          <ButtonLink href={p.action.href} variant={p.dark ? 'light' : 'primary'}>{p.action.label}</ButtonLink>
          <ul className="checks">{p.points.map((point) => <li key={point}><Icon name="check" />{point}</li>)}</ul>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Mansa for Enterprise ---------- */

const AROUND: [photo: 'market' | 'hands' | 'hills' | 'seeds' | 'evening' | 'gourds', screen?: string][] = [['market'], ['hands'], ['hills', 'interpret'], ['seeds'], ['evening', 'order'], ['gourds', 'ai']];

export function EnterpriseHero() {
  return (
    <section className="hero-page around">
      <div className="around-photos" aria-hidden="true">
        {AROUND.map(([photo, screen]) => (screen ? <Scene key={photo} screen={screen} photo={photo} decorative sizes="16rem" /> : <div key={photo}><Picture name={`photo-${photo}`} sizes="16rem" /></div>))}
      </div>
      <div className="wrap">
        <p className="mono">Mansa for Enterprise</p>
        <h1>Work in every language you serve</h1>
        <p className="lead">Give every team Mansa Chat, Mansa Agent, Mansa Interpret and Mansa Voice Agents, with the controls, privacy and support an enterprise needs.</p>
        <div className="cta-row"><ButtonLink href={LINKS.sales}>Get Enterprise plan</ButtonLink><ButtonLink href="/enterprise/teams" variant="ghost">See Mansa for Teams</ButtonLink></div>
      </div>
    </section>
  );
}

function Said({ name }: { name: string }) {
  const s = storyOf(name)!;
  return <figure><b>{name}</b><blockquote>“{s.quote}”</blockquote><figcaption>{s.person}, {s.role}</figcaption></figure>;
}

export function Proof() {
  // Every card here is a sample customer, so the section hides while they are on hold (LAUNCH-HOLD.md).
  if (!['Kora Bank', 'Sahel Agro', 'Savanna Health'].every((name) => storyOf(name))) return null;
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <Head title="Trusted by teams across Africa" center />
        <div className="grid proof-cards" data-columns={4}>
          <Said name="Kora Bank" />
          <div><b>Kora Bank</b><p><strong>62%</strong>faster replies to customers writing in local languages.</p></div>
          <Said name="Sahel Agro" />
          <div><b>Savanna Health</b><p><strong>3x</strong>as many patients helped in their own language within a quarter.</p></div>
        </div>
      </div>
    </section>
  );
}

export function Difference() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <Head icon="spark" title="The Mansa difference" text="Built for the languages your people speak, with privacy and control from day one." center />
        <div className="difference">
          <ul className="ruled">{DIFFERENCE.map((d) => <li key={d.title}><h3>{d.title}</h3><p>{d.text}</p></li>)}</ul>
          <div className="link-card side-card">
            <Scene screen="rules" photo="hills" decorative sizes="18rem" />
            <h3><a href="#privacy">How we keep your data private</a></h3>
            <span aria-hidden="true">Read more <Icon name="down" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pair() {
  return <section className="section sec" data-tone="paper"><div className="wrap"><Head icon="users" title="Do more with Mansa for Enterprise" center /><PlanCards plans={TEAM_PLANS} /></div></section>;
}

export function ApiBar() {
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap"><div className="api-line"><p><Icon name="code" />Already building with the Mansa API? Bring your API usage under the same enterprise plan.</p><ButtonLink href="/enterprise/api" variant="outline" size="sm">Learn more</ButtonLink></div></div>
    </section>
  );
}

/* ---------- Customers ---------- */

const named = (slug: string) => STORIES.find((s) => s.slug === slug)!.name;

export function Results() {
  if (!STORY_PAGES.length) return null;
  return (
    <section className="section sec" data-tone="paper">
      <div className="wrap">
        <h2 className="sr-only">Results</h2>
        <ul className="grid result-cards" data-columns={3}>
          {STORY_PAGES.map((s) => (
            <li key={s.slug}>
              <Picture name={`photo-${s.tile}`} sizes="(max-width: 48rem) 100vw, 25rem" />
              <span className="tag-soft">{named(s.slug)}</span>
              <p><strong>{s.stats[0][0]}</strong>{s.stats[0][1]}</p>
              <Go href={`/enterprise/customers/${s.slug}`}>Read story<span className="sr-only"> from {named(s.slug)}</span> <Icon name="arrow" /></Go>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AllStories() {
  if (!STORY_PAGES.length) return null;
  return (
    <section className="section sec" data-tone="cream">
      <div className="wrap">
        <Head title="All stories" />
        <ul className="ruled">{STORY_PAGES.map((s) => <li key={s.slug}><h3>{named(s.slug)}</h3><p>{s.card}</p><TextLink href={`/enterprise/customers/${s.slug}`}>Read story</TextLink></li>)}</ul>
      </div>
    </section>
  );
}

/* ---------- Contact sales ---------- */

export function SalesTop() {
  return <section className="hero-page"><div className="wrap"><Head first title="Contact sales" text="Tell us how you want to use Mansa and we will help you choose the right setup." /></div></section>;
}

const FIELDS: Field[] = [
  { name: 'first', label: 'First name', ask: 'first name', auto: 'given-name' },
  { name: 'last', label: 'Last name', ask: 'last name', auto: 'family-name' },
  { ...EMAIL, wide: true },
  { name: 'company', label: 'Company', ask: 'company name', auto: 'organization' },
  { name: 'country', label: 'Country', auto: 'country-name' },
  { name: 'size', label: 'Team size', type: 'select', placeholder: 'Select team size', options: ['1 to 10 people', '11 to 50 people', '51 to 200 people', '201 to 1,000 people', 'More than 1,000 people'], wide: true },
  { name: 'languages', label: 'Languages you need', type: 'select', placeholder: 'Select languages', options: ['Several languages', ...LANGUAGES.map((l) => l.name)], wide: true },
  { name: 'needs', label: 'How can we help?', type: 'textarea', wide: true },
];

export function SalesForm() {
  return (
    <section className="section sec" data-tone="dark">
      <div className="wrap talk">
        <div>
          <Head label="For complex needs" title="Talk to our team" text="For larger rollouts, custom rate limits, invoicing, dedicated language work or deployment help, send us a note and we will be in touch." />
          <ul className="checks">{HELP.map((h) => <li key={h}><Icon name="check" />{h}</li>)}</ul>
          <p>Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        </div>
        <MailForm id="sales" subject="Sales enquiry" fields={FIELDS} button="Send to sales" />
      </div>
    </section>
  );
}
