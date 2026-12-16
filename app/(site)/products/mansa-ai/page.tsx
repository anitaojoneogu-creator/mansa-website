import { AiHero, ChatCards, FluentLines, Trusted } from '@/components/ProductParts';
import { metaOf, PageView } from '@/components/Sections';
import { MANSA_AI } from '@/content/pages/products';

export const metadata = metaOf(MANSA_AI);

export default function Page() {
  return <PageView page={MANSA_AI} custom={{ hero: <AiHero />, fluent: <FluentLines />, chat: <ChatCards />, trusted: <Trusted /> }} />;
}
