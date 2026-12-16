import { FollowCards, Newsletter } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { COMMUNITY } from '@/content/pages/resources';

export const metadata = metaOf(COMMUNITY);

export default function Page() {
  return <PageView page={COMMUNITY} custom={{ follow: <FollowCards />, newsletter: <Newsletter /> }} />;
}
