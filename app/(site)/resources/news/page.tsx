import { AllNews, NewsTop, Press } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { NEWS } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/news');

export default function Page() {
  return <><Schema path="/resources/news" /><PageView page={NEWS} custom={{ top: <NewsTop />, all: <AllNews />, press: <Press /> }} /></>;
}
