import { AllNews, NewsTop, Press } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { NEWS } from '@/content/pages/resources';

export const metadata = metaOf(NEWS);

export default function Page() {
  return <PageView page={NEWS} custom={{ top: <NewsTop />, all: <AllNews />, press: <Press /> }} />;
}
