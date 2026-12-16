import { metaOf, PageView } from '@/components/Sections';
import { TRANSCRIBE } from '@/content/pages/products';

export const metadata = metaOf(TRANSCRIBE);

export default function Page() {
  return <PageView page={TRANSCRIBE} />;
}
