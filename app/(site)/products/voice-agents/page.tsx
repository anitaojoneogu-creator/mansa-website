import { CallsHero } from '@/components/ProductParts';
import { PageView } from '@/components/Sections';
import { VOICE_AGENTS } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products/voice-agents');

export default function Page() {
  return <><Schema path="/products/voice-agents" /><PageView page={VOICE_AGENTS} custom={{ hero: <CallsHero /> }} /></>;
}
