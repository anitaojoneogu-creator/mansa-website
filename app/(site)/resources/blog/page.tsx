import { Blog } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { BLOG } from '@/content/pages/resources';

export const metadata = metaOf(BLOG);

export default function Page() {
  return <PageView page={BLOG} custom={{ blog: <Blog /> }} />;
}
