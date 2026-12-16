import { AllGuides, FeaturedGuide, GuidesTop } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { GUIDES } from '@/content/pages/resources';

export const metadata = metaOf(GUIDES);

export default function Page() {
  return <PageView page={GUIDES} custom={{ top: <GuidesTop />, featured: <FeaturedGuide />, all: <AllGuides /> }} />;
}
