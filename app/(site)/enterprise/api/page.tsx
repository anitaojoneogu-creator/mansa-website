import { metaOf, PageView } from '@/components/Sections';
import { API } from '@/content/pages/enterprise';

export const metadata = metaOf(API);

export default function Page() {
  return <PageView page={API} />;
}
