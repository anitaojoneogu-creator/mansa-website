import { AiHero, ChatCards, FluentLines, Trusted } from '@/components/ProductParts';
import { PageView } from '@/components/Sections';
import { MANSA_AI } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products/mansa-ai');

export default function Page() {
  return <><Schema path="/products/mansa-ai" /><PageView page={MANSA_AI} custom={{ hero: <AiHero />, fluent: <FluentLines />, chat: <ChatCards />, trusted: <Trusted /> }} /></>;
}
