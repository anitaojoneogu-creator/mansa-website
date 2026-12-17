import { FollowCards, Newsletter } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { COMMUNITY } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/community');

export default function Page() {
  return <><Schema path="/resources/community" /><PageView page={COMMUNITY} custom={{ follow: <FollowCards />, newsletter: <Newsletter /> }} /></>;
}
