import { Gallery } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { USES } from '@/content/pages/resources';

export const metadata = metaOf(USES);

export default function Page() {
  return <PageView page={USES} custom={{ gallery: <Gallery /> }} />;
}
