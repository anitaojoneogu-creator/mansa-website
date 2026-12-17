import { notFound } from 'next/navigation';
import { UseCaseView } from '@/components/UseCase';
import { USE_CASES } from '@/content/use-cases';
import { metaOf, Schema } from '@/components/seo';

export const dynamicParams = false;
export const generateStaticParams = () => USE_CASES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return USE_CASES.find((u) => u.slug === slug) ?? notFound();
};

const pathOf = async ({ params }: Props) => `/use-cases/${(await params).slug}`;
export const generateMetadata = async (props: Props) => metaOf(await pathOf(props));

export default async function Page(props: Props) {
  return <><Schema path={await pathOf(props)} /><UseCaseView useCase={await find(props)} /></>;
}
