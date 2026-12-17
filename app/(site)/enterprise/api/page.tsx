import { PageView } from '@/components/Sections';
import { API } from '@/content/pages/enterprise';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/enterprise/api');

export default function Page() {
  return <><Schema path="/enterprise/api" /><PageView page={API} /></>;
}
