import { Compare, Tiers } from '@/components/Pricing';
import { metaOf, PageView } from '@/components/Sections';
import { INDIVIDUAL } from '@/content/pages/pricing';

export const metadata = metaOf(INDIVIDUAL);

export default function Page() {
  return <PageView page={INDIVIDUAL} custom={{ tiers: <Tiers />, compare: <Compare /> }} />;
}
