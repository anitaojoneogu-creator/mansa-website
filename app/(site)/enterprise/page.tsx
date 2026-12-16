import { Follow, OverviewHero } from '@/components/EnterpriseParts';
import { metaOf, PageView } from '@/components/Sections';
import { OVERVIEW } from '@/content/pages/enterprise';

export const metadata = metaOf(OVERVIEW);

export default function Page() {
  return <PageView page={OVERVIEW} custom={{ hero: <OverviewHero />, follow: <Follow /> }} />;
}
