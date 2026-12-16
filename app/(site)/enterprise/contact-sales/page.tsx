import { SalesForm, SalesTop } from '@/components/EnterpriseParts';
import { metaOf, PageView } from '@/components/Sections';
import { CONTACT_SALES } from '@/content/pages/enterprise';

export const metadata = metaOf(CONTACT_SALES);

export default function Page() {
  return <PageView page={CONTACT_SALES} custom={{ top: <SalesTop />, form: <SalesForm /> }} />;
}
