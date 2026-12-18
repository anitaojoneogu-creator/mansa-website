import type { Metadata } from 'next';
import { ButtonLink, Chip } from '@/components/ui';
import { LINKS, PAGES } from '@/content/site';

// Holds the place of every page that is in the menus but not built yet.
// To build one, add app/<path>/page.tsx. It takes over from this page automatically.
type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => [...PAGES.keys()].map((path) => ({ slug: path.slice(1).split('/') }));
const nameOf = async ({ params }: Props) => PAGES.get(`/${(await params).slug.join('/')}`)!;

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: await nameOf(props), robots: { index: false } };
}

export default async function HoldingPage(props: Props) {
  return (
    <div className="wrap holding">
      <Chip>Coming soon</Chip>
      <h1>{await nameOf(props)}</h1>
      <p className="lead">We’re still building this page. Mansa itself is ready to use today.</p>
      <div className="cta-row"><ButtonLink href={LINKS.app} size="lg" arrow>Try Mansa</ButtonLink><ButtonLink href="/" size="lg" variant="outline">Back to home</ButtonLink></div>
    </div>
  );
}
