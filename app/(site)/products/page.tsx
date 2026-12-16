import { Voices, Work } from '@/components/ProductParts';
import { metaOf, PageView } from '@/components/Sections';
import { OVERVIEW } from '@/content/pages/products';

export const metadata = metaOf(OVERVIEW);

export default function Page() {
  return <PageView page={OVERVIEW} custom={{ work: <Work />, voices: <Voices /> }} />;
}
