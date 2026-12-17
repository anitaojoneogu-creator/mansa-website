import { SalesForm, SalesTop } from '@/components/EnterpriseParts';
import { PageView } from '@/components/Sections';
import { CONTACT_SALES } from '@/content/pages/enterprise';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/enterprise/contact-sales');

export default function Page() {
  return <><Schema path="/enterprise/contact-sales" /><PageView page={CONTACT_SALES} custom={{ top: <SalesTop />, form: <SalesForm /> }} /></>;
}
