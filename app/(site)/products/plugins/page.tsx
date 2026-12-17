import { Filter } from '@/components/Filter';
import { Crumbs, PhotoCta } from '@/components/Sections';
import { Gathering } from '@/components/Stories';
import { ButtonLink, Icon, TextLink } from '@/components/ui';
import { type Plugin, PLUGIN_TOPICS, PLUGINS } from '@/content/pages/products';
import { LINKS } from '@/content/site';
import { metaOf, Schema } from '@/components/seo';

const text = 'Bring the tools and sources you already use into every Mansa conversation.';
const group = (p: Plugin) => (p.soon ? 'Coming soon' : p.kind === 'Plugin' ? 'Featured plugins' : 'Connectors for Mansa Agent');
export const metadata = metaOf('/products/plugins');

export default function Page() {
  return (
    <>
      <Schema path="/products/plugins" />
      <div className="plugins-top">
        <Crumbs items={[{ label: 'Products', href: '/products' }, { label: 'Plugins', href: '' }]} />
        <section className="hero-page">
          <div className="wrap">
            <div className="head"><h1 className="h1-page">Plugins and connectors</h1><p className="lead">{text}</p></div>
            <div className="cta-row"><ButtonLink href={LINKS.sales} variant="outline" size="sm">Submit a plugin</ButtonLink><TextLink href={LINKS.docs}>Read the docs</TextLink></div>
          </div>
        </section>
        <Gathering />
      </div>
      <section className="section sec" data-tone="paper" aria-label="All plugins and connectors">
        <div className="wrap">
          <Filter side what="plugins" columns={3} search="Search plugins and connectors" topics={PLUGIN_TOPICS} entries={PLUGINS.map((p) => ({
            key: p.name, group: group(p), topics: [p.topic], text: `${p.name} ${p.kind} ${p.text}`,
            node: (
              <article className="plugin-card">
                <div><i className="icon-tile"><Icon name={p.icon} /></i><div><h3>{p.name}</h3><p>{p.soon ? p.kind : `${p.kind} · ${p.by}`}</p></div></div>
                <p>{p.text}</p>
                {!p.soon && <ButtonLink href={LINKS.app} variant="outline" size="sm">Add in Mansa</ButtonLink>}
              </article>
            ),
          }))} />
        </div>
      </section>
      <PhotoCta photo="night" title="Build a plugin for Mansa" text="Bring your service to people who work in African languages. Read the docs to get started, then submit your plugin for review." actions={[{ label: 'Read the docs', href: LINKS.docs }, { label: 'Submit a plugin', href: LINKS.sales }]} />
    </>
  );
}
