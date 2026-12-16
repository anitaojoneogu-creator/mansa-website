import { AllVideos, TutorialsTop } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { TUTORIALS } from '@/content/pages/resources';

export const metadata = metaOf(TUTORIALS);

export default function Page() {
  return <PageView page={TUTORIALS} custom={{ top: <TutorialsTop />, videos: <AllVideos /> }} />;
}
