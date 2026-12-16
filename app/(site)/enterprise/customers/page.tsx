import { AllStories, Results } from '@/components/EnterpriseParts';
import { metaOf, PageView } from '@/components/Sections';
import { CUSTOMER_STORIES } from '@/content/pages/enterprise';

export const metadata = metaOf(CUSTOMER_STORIES);

export default function Page() {
  return <PageView page={CUSTOMER_STORIES} custom={{ results: <Results />, all: <AllStories /> }} />;
}
