import { notFound } from 'next/navigation';
import { StoryView } from '@/components/Story';
import { STORY_PAGES } from '@/content/stories';
import { metaOf, Schema } from '@/components/seo';

export const dynamicParams = false;
export const generateStaticParams = () => STORY_PAGES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return STORY_PAGES.find((s) => s.slug === slug) ?? notFound();
};

const pathOf = async ({ params }: Props) => `/enterprise/customers/${(await params).slug}`;
export const generateMetadata = async (props: Props) => metaOf(await pathOf(props));

export default async function Page(props: Props) {
  return <><Schema path={await pathOf(props)} /><StoryView story={await find(props)} /></>;
}
