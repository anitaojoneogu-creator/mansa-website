import { LanguageList, LanguagesTop } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { SUPPORTED } from '@/content/pages/resources';

export const metadata = metaOf(SUPPORTED);

export default function Page() {
  return <PageView page={SUPPORTED} custom={{ top: <LanguagesTop />, languages: <LanguageList /> }} />;
}
