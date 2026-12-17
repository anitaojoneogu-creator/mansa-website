import { ApiBar, Difference, EnterpriseHero, Pair, Proof } from '@/components/EnterpriseParts';
import { PageView } from '@/components/Sections';
import { ENTERPRISE } from '@/content/pages/enterprise';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/enterprise/mansa-for-enterprise');

export default function Page() {
  return <><Schema path="/enterprise/mansa-for-enterprise" /><PageView page={ENTERPRISE} custom={{ hero: <EnterpriseHero />, proof: <Proof />, difference: <Difference />, pair: <Pair />, api: <ApiBar /> }} /></>;
}
