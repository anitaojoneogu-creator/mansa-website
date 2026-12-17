import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/Article';
import { shelf } from '@/content/articles';
import { metaOf, Schema } from '@/components/seo';

export const dynamicParams = false;
export const generateStaticParams = () => shelf('blog').map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return shelf('blog').find((a) => a.slug === slug) ?? notFound();
};

const pathOf = async ({ params }: Props) => `/resources/blog/${(await params).slug}`;
export const generateMetadata = async (props: Props) => metaOf(await pathOf(props));

export default async function Page(props: Props) {
  return <><Schema path={await pathOf(props)} /><ArticleView article={await find(props)} /></>;
}
