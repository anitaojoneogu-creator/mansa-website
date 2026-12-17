import { AllVideos, TutorialsTop } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { TUTORIALS } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/tutorials');

export default function Page() {
  return <><Schema path="/resources/tutorials" /><PageView page={TUTORIALS} custom={{ top: <TutorialsTop />, videos: <AllVideos /> }} /></>;
}
