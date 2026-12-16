import { notFound } from 'next/navigation';
import { metaOf } from '@/components/Sections';
import { StoryView } from '@/components/Story';
import { STORY_PAGES } from '@/content/stories';

export const dynamicParams = false;
export const generateStaticParams = () => STORY_PAGES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return STORY_PAGES.find((s) => s.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props) {
  const page = await find(props);
  return metaOf({ title: page.title, description: page.about });
}

export default async function Page(props: Props) {
  return <StoryView story={await find(props)} />;
}
