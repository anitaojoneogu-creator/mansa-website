import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/Article';
import { metaOf } from '@/components/Sections';
import { shelf } from '@/content/articles';

export const dynamicParams = false;
export const generateStaticParams = () => shelf('guides').map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return shelf('guides').find((a) => a.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props) {
  const page = await find(props);
  return metaOf({ title: page.title, description: page.lead });
}

export default async function Page(props: Props) {
  return <ArticleView article={await find(props)} />;
}
