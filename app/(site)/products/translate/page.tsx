import { Everyday, GrassCta, TranslateHero } from '@/components/ProductParts';
import { PageView } from '@/components/Sections';
import { TRANSLATE } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products/translate');

export default function Page() {
  return <><Schema path="/products/translate" /><PageView page={TRANSLATE} custom={{ hero: <TranslateHero />, everyday: <Everyday />, grass: <GrassCta /> }} /></>;
}
