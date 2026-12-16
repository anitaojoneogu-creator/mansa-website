import { notFound } from 'next/navigation';
import { metaOf } from '@/components/Sections';
import { VideoView } from '@/components/Videos';
import { VIDEOS } from '@/content/videos';

const TUTORIALS = VIDEOS.filter((v) => v.shelf === 'tutorials');

export const dynamicParams = false;
export const generateStaticParams = () => TUTORIALS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return TUTORIALS.find((v) => v.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props) {
  const page = await find(props);
  return metaOf({ title: page.title, description: page.about });
}

export default async function Page(props: Props) {
  return <VideoView video={await find(props)} />;
}
