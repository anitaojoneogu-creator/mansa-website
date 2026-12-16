import { notFound } from 'next/navigation';
import { ExampleView, Head, metaOf, PageView } from '@/components/Sections';
import { TabPanels } from '@/components/TabPanels';
import { CAPABILITIES, DEPTHS } from '@/content/pages/capabilities';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CAPABILITIES).map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => CAPABILITIES[(await params).slug] ?? notFound();

export const generateMetadata = async (props: Props) => metaOf(await find(props));

/** The same question asked three ways, on the Answer modes page. */
const depth = (
  <section className="section sec" data-tone="cream">
    <div className="wrap">
      <Head icon="layers" title="The right depth for every question" text="Answer modes sit right in the composer, next to Reply in, in every chat." center />
      <TabPanels name="depth" label="Answer modes" center items={DEPTHS}>{DEPTHS.map((d) => <ExampleView key={d.id} example={d} />)}</TabPanels>
    </div>
  </section>
);

export default async function Page(props: Props) {
  return <PageView page={await find(props)} custom={{ depth }} />;
}
