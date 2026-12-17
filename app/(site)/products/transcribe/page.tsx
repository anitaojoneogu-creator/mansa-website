import { PageView } from '@/components/Sections';
import { TRANSCRIBE } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products/transcribe');

export default function Page() {
  return <><Schema path="/products/transcribe" /><PageView page={TRANSCRIBE} /></>;
}
