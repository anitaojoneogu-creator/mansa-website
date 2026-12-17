import { PlansBand } from '@/components/EnterpriseParts';
import { PageView } from '@/components/Sections';
import { TEAMS } from '@/content/pages/enterprise';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/enterprise/teams');

export default function Page() {
  return <><Schema path="/enterprise/teams" /><PageView page={TEAMS} custom={{ plans: <PlansBand /> }} /></>;
}
