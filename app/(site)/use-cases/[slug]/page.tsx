import { notFound } from 'next/navigation';
import { metaOf } from '@/components/Sections';
import { UseCaseView } from '@/components/UseCase';
import { USE_CASES } from '@/content/use-cases';

export const dynamicParams = false;
export const generateStaticParams = () => USE_CASES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return USE_CASES.find((u) => u.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props) {
  const page = await find(props);
  return metaOf({ title: `${page.name} with Mansa`, description: page.lead });
}

export default async function Page(props: Props) {
  return <UseCaseView useCase={await find(props)} />;
}
