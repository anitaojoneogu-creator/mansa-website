import { notFound } from 'next/navigation';
import { VideoView } from '@/components/Videos';
import { VIDEOS } from '@/content/videos';
import { metaOf, Schema } from '@/components/seo';

const TUTORIALS = VIDEOS.filter((v) => v.shelf === 'tutorials');

export const dynamicParams = false;
export const generateStaticParams = () => TUTORIALS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return TUTORIALS.find((v) => v.slug === slug) ?? notFound();
};

const pathOf = async ({ params }: Props) => `/resources/tutorials/${(await params).slug}`;
export const generateMetadata = async (props: Props) => metaOf(await pathOf(props));

export default async function Page(props: Props) {
  return <><Schema path={await pathOf(props)} /><VideoView video={await find(props)} /></>;
}
