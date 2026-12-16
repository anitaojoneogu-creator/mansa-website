import { PlansBand } from '@/components/EnterpriseParts';
import { metaOf, PageView } from '@/components/Sections';
import { TEAMS } from '@/content/pages/enterprise';

export const metadata = metaOf(TEAMS);

export default function Page() {
  return <PageView page={TEAMS} custom={{ plans: <PlansBand /> }} />;
}
