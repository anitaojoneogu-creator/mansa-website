import { notFound } from 'next/navigation';
import { metaOf } from '@/components/Sections';
import { VideoView, WorkshopView } from '@/components/Videos';
import { VIDEOS, WORKSHOPS } from '@/content/videos';

const RECORDINGS = VIDEOS.filter((v) => v.shelf === 'events');

export const dynamicParams = false;
export const generateStaticParams = () => [...WORKSHOPS, ...RECORDINGS].map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { title, about } = [...WORKSHOPS, ...RECORDINGS].find((e) => e.slug === slug) ?? notFound();
  return metaOf({ title, description: about });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const workshop = WORKSHOPS.find((w) => w.slug === slug);
  if (workshop) return <WorkshopView workshop={workshop} />;
  return <VideoView video={RECORDINGS.find((v) => v.slug === slug) ?? notFound()} />;
}
