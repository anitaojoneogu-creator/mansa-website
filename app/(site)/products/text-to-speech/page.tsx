import { Figures, SpeechHero, SpeechLanguages, Updates } from '@/components/ProductParts';
import { PageView } from '@/components/Sections';
import { Samples } from '@/components/Stories';
import { SPEECH } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products/text-to-speech');

export default function Page() {
  return <><Schema path="/products/text-to-speech" /><PageView page={SPEECH} custom={{ hero: <SpeechHero />, samples: <Samples />, languages: <SpeechLanguages />, figures: <Figures />, updates: <Updates /> }} /></>;
}
