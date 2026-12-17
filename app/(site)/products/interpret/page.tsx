import { Bento, InterpretHero } from '@/components/ProductParts';
import { PageView } from '@/components/Sections';
import { Meeting, Places } from '@/components/Stories';
import { INTERPRET } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products/interpret');

export default function Page() {
  return <><Schema path="/products/interpret" /><PageView page={INTERPRET} custom={{ hero: <InterpretHero />, window: <Meeting />, places: <Places />, bento: <Bento /> }} /></>;
}
