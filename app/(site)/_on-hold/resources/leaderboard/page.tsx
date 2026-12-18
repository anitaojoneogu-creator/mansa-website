import { Benchmarks } from '@/components/Benchmarks';
import { CustomerProof } from '@/components/Customers';
import { Ranking } from '@/components/Ranking';
import { Method } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { LEADERBOARD } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/leaderboard');

export default function Page() {
  return <><Schema path="/resources/leaderboard" /><PageView page={LEADERBOARD} custom={{ ranking: <Ranking />, benchmarks: <Benchmarks here />, method: <Method />, proof: <CustomerProof /> }} /></>;
}
