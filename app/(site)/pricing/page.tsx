import { Compare, Tiers } from '@/components/Pricing';
import { PageView } from '@/components/Sections';
import { INDIVIDUAL } from '@/content/pages/pricing';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/pricing');

export default function Page() {
  return <><Schema path="/pricing" /><PageView page={INDIVIDUAL} custom={{ tiers: <Tiers />, compare: <Compare /> }} /></>;
}
