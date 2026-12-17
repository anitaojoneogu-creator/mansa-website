import { Organizations } from '@/components/Pricing';
import { PageView } from '@/components/Sections';
import { ENTERPRISE_PRICING } from '@/content/pages/pricing';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/pricing/enterprise');

export default function Page() {
  return <><Schema path="/pricing/enterprise" /><PageView page={ENTERPRISE_PRICING} custom={{ organizations: <Organizations /> }} /></>;
}
