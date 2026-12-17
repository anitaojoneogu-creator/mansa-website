import { AllGuides, FeaturedGuide, GuidesTop } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { GUIDES } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/guides');

export default function Page() {
  return <><Schema path="/resources/guides" /><PageView page={GUIDES} custom={{ top: <GuidesTop />, featured: <FeaturedGuide />, all: <AllGuides /> }} /></>;
}
