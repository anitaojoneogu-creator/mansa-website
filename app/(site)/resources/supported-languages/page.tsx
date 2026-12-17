import { LanguageList, LanguagesTop } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { SUPPORTED } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/supported-languages');

export default function Page() {
  return <><Schema path="/resources/supported-languages" /><PageView page={SUPPORTED} custom={{ top: <LanguagesTop />, languages: <LanguageList /> }} /></>;
}
