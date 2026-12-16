import { ApiBar, Difference, EnterpriseHero, Pair, Proof } from '@/components/EnterpriseParts';
import { metaOf, PageView } from '@/components/Sections';
import { ENTERPRISE } from '@/content/pages/enterprise';

export const metadata = metaOf(ENTERPRISE);

export default function Page() {
  return <PageView page={ENTERPRISE} custom={{ hero: <EnterpriseHero />, proof: <Proof />, difference: <Difference />, pair: <Pair />, api: <ApiBar /> }} />;
}
