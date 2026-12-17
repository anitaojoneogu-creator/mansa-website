import { AllStories, Results } from '@/components/EnterpriseParts';
import { PageView } from '@/components/Sections';
import { CUSTOMER_STORIES } from '@/content/pages/enterprise';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/enterprise/customers');

export default function Page() {
  return <><Schema path="/enterprise/customers" /><PageView page={CUSTOMER_STORIES} custom={{ results: <Results />, all: <AllStories /> }} /></>;
}
