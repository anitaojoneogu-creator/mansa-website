import { notFound } from 'next/navigation';
import { IndustryView } from '@/components/Industry';
import { INDUSTRIES } from '@/content/industries';
import { metaOf, Schema } from '@/components/seo';

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return INDUSTRIES.find((i) => i.slug === slug) ?? notFound();
};

const pathOf = async ({ params }: Props) => `/industries/${(await params).slug}`;
export const generateMetadata = async (props: Props) => metaOf(await pathOf(props));

export default async function Page(props: Props) {
  return <><Schema path={await pathOf(props)} /><IndustryView industry={await find(props)} /></>;
}
