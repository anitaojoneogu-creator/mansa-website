import { Blog } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { BLOG } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/blog');

export default function Page() {
  return <><Schema path="/resources/blog" /><PageView page={BLOG} custom={{ blog: <Blog /> }} /></>;
}
