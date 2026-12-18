import { LINKS } from '@/content/site';
import { type Story, STORY_PAGES } from '@/content/stories';
import { Card, Prose } from './Article';
import { Scene } from './Screen';
import { Crumbs, PhotoCta, Stats, storyOf } from './Sections';

const named = (slug: string) => STORY_PAGES.find((s) => s.slug === slug)!;
const industryOf = (s: Story) => s.facts[0][1];

export const StoryCard = ({ story: s, short }: { story: Story; short?: boolean }) => (
  <Card href={`/enterprise/customers/${s.slug}`} media={s} label={short ? undefined : industryOf(s)} title={short ? nameOf(s) : s.title} text={short ? s.card : undefined} />
);

const nameOf = (s: Story) => storyName[s.slug];
const storyName: Record<string, string> = Object.fromEntries(['Kora Bank', 'Savanna Health', 'Lumo Telecom', 'Zuri Logistics', 'Nile Learning', 'Sahel Agro'].flatMap((n) => { const s = storyOf(n); return s ? [[s.slug, n]] : []; }));

export function StoryView({ story: s }: { story: Story }) {
  const name = nameOf(s);
  const { quote, person, role } = storyOf(name)!;
  const [first, ...others] = s.parts;
  return (
    <>
      <Crumbs items={[{ label: 'Customer stories', href: '/enterprise/customers' }, { label: name, href: '' }]} />
      <article className="article story">
        <header className="wrap narrow"><h1 className="h1-page">{s.title}</h1></header>
        <div className="wrap cover"><Scene screen={s.screen} photo={s.photo} first /></div>
        <div className="wrap story-stats"><Stats items={s.stats} /></div>
        <div className="company">
          <div className="wrap">
            <strong>{name}</strong>
            <div>
              <p>{s.about}</p>
              <dl>{s.facts.map(([term, value]) => <div key={term}><dt className="mono">{term}</dt><dd>{value}</dd></div>)}</dl>
            </div>
          </div>
        </div>
        <div className="wrap narrow">
          <Prose parts={[
            { h: first[0] }, first[1],
            ...others.flatMap(([h, text]) => [{ h }, text]),
            { quote, by: `${person}, ${role}, ${name}` },
            { h: 'Results' }, { list: s.results },
            { h: `Tips from the ${name.split(' ')[0]} team` }, { steps: s.tips },
          ]} />
        </div>
      </article>
      <section className="section sec">
        <div className="wrap">
          <h2 className="more-title">More customer stories</h2>
          <div className="grid" data-columns={3}>{s.more.map((slug) => <StoryCard key={slug} story={named(slug)} />)}</div>
        </div>
      </section>
      <PhotoCta look="glow" title="Tell us what you want to build" actions={[{ label: 'Contact sales', href: LINKS.sales }, { label: 'Try Mansa', href: LINKS.app }]} />
    </>
  );
}
