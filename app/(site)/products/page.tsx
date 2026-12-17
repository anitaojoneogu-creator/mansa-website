import { Voices, Work } from '@/components/ProductParts';
import { PageView } from '@/components/Sections';
import { OVERVIEW } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products');

export default function Page() {
  return <><Schema path="/products" /><PageView page={OVERVIEW} custom={{ work: <Work />, voices: <Voices /> }} /></>;
}
