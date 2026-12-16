import { Figures, SpeechHero, SpeechLanguages, Updates } from '@/components/ProductParts';
import { metaOf, PageView } from '@/components/Sections';
import { Samples } from '@/components/Stories';
import { SPEECH } from '@/content/pages/products';

export const metadata = metaOf(SPEECH);

export default function Page() {
  return <PageView page={SPEECH} custom={{ hero: <SpeechHero />, samples: <Samples />, languages: <SpeechLanguages />, figures: <Figures />, updates: <Updates /> }} />;
}
