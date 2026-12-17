import { Follow, OverviewHero } from '@/components/EnterpriseParts';
import { PageView } from '@/components/Sections';
import { OVERVIEW } from '@/content/pages/enterprise';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/enterprise');

export default function Page() {
  return <><Schema path="/enterprise" /><PageView page={OVERVIEW} custom={{ hero: <OverviewHero />, follow: <Follow /> }} /></>;
}
