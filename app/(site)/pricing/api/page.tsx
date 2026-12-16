import { ModelPrice, Rates } from '@/components/Pricing';
import { metaOf, PageView } from '@/components/Sections';
import { API_PRICING } from '@/content/pages/pricing';

export const metadata = metaOf(API_PRICING);

export default function Page() {
  return <PageView page={API_PRICING} custom={{ model: <ModelPrice />, rates: <Rates /> }} />;
}
