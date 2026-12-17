import { ModelPrice, Rates } from '@/components/Pricing';
import { PageView } from '@/components/Sections';
import { API_PRICING } from '@/content/pages/pricing';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/pricing/api');

export default function Page() {
  return <><Schema path="/pricing/api" /><PageView page={API_PRICING} custom={{ model: <ModelPrice />, rates: <Rates /> }} /></>;
}
