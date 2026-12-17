import { Gallery } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { USES } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/use-cases');

export default function Page() {
  return <><Schema path="/resources/use-cases" /><PageView page={USES} custom={{ gallery: <Gallery /> }} /></>;
}
