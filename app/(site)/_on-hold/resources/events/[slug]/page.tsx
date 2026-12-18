import { notFound } from 'next/navigation';
import { VideoView, WorkshopView } from '@/components/Videos';
import { VIDEOS, WORKSHOPS } from '@/content/videos';
import { metaOf, Schema } from '@/components/seo';

const RECORDINGS = VIDEOS.filter((v) => v.shelf === 'events');

export const dynamicParams = false;
export const generateStaticParams = () => [...WORKSHOPS, ...RECORDINGS].map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

const pathOf = async ({ params }: Props) => `/resources/events/${(await params).slug}`;
export const generateMetadata = async (props: Props) => metaOf(await pathOf(props));

export default async function Page(props: Props) {
  const { slug } = await props.params;
  const schema = <Schema path={await pathOf(props)} />;
  const workshop = WORKSHOPS.find((w) => w.slug === slug);
  if (workshop) return <>{schema}<WorkshopView workshop={workshop} /></>;
  return <>{schema}<VideoView video={RECORDINGS.find((v) => v.slug === slug) ?? notFound()} /></>;
}
