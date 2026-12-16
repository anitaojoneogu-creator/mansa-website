import { CallsHero } from '@/components/ProductParts';
import { metaOf, PageView } from '@/components/Sections';
import { VOICE_AGENTS } from '@/content/pages/products';

export const metadata = metaOf(VOICE_AGENTS);

export default function Page() {
  return <PageView page={VOICE_AGENTS} custom={{ hero: <CallsHero /> }} />;
}
