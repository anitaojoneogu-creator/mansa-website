import { Benchmarks } from '@/components/Benchmarks';
import { CustomerProof } from '@/components/Customers';
import { Ranking } from '@/components/Ranking';
import { Method } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { LEADERBOARD } from '@/content/pages/resources';

export const metadata = metaOf(LEADERBOARD);

export default function Page() {
  return <PageView page={LEADERBOARD} custom={{ ranking: <Ranking />, benchmarks: <Benchmarks here />, method: <Method />, proof: <CustomerProof /> }} />;
}
