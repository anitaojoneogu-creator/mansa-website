import { notFound } from 'next/navigation';
import { IndustryView } from '@/components/Industry';
import { metaOf } from '@/components/Sections';
import { INDUSTRIES } from '@/content/industries';

export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return INDUSTRIES.find((i) => i.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props) {
  const page = await find(props);
  return metaOf({ title: `Mansa for ${page.short}`, description: page.lead });
}

export default async function Page(props: Props) {
  return <IndustryView industry={await find(props)} />;
}
