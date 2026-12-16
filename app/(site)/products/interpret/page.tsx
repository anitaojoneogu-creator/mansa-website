import { Bento, InterpretHero } from '@/components/ProductParts';
import { metaOf, PageView } from '@/components/Sections';
import { Meeting, Places } from '@/components/Stories';
import { INTERPRET } from '@/content/pages/products';

export const metadata = metaOf(INTERPRET);

export default function Page() {
  return <PageView page={INTERPRET} custom={{ hero: <InterpretHero />, window: <Meeting />, places: <Places />, bento: <Bento /> }} />;
}
