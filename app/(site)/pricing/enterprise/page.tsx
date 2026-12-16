import { Organizations } from '@/components/Pricing';
import { metaOf, PageView } from '@/components/Sections';
import { ENTERPRISE_PRICING } from '@/content/pages/pricing';

export const metadata = metaOf(ENTERPRISE_PRICING);

export default function Page() {
  return <PageView page={ENTERPRISE_PRICING} custom={{ organizations: <Organizations /> }} />;
}
