import { Everyday, GrassCta, TranslateHero } from '@/components/ProductParts';
import { metaOf, PageView } from '@/components/Sections';
import { TRANSLATE } from '@/content/pages/products';

export const metadata = metaOf(TRANSLATE);

export default function Page() {
  return <PageView page={TRANSLATE} custom={{ hero: <TranslateHero />, everyday: <Everyday />, grass: <GrassCta /> }} />;
}
