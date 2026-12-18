import { LegalView } from '@/components/Legal';
import { metaOf, Schema } from '@/components/seo';
import { TERMS_OF_SERVICE, TERMS_OF_SERVICE_US, TERMS_UPDATED, TERMS_UPDATED_US } from '@/content/legal';

// Keep this address: Mansa's Google sign-in and app listings point to it.
export const metadata = metaOf('/terms');

export default function Page() {
  return <><Schema path="/terms" /><LegalView title="Terms of Service" versions={[{ country: 'Ghana', updated: TERMS_UPDATED, text: TERMS_OF_SERVICE }, { country: 'United States', updated: TERMS_UPDATED_US, text: TERMS_OF_SERVICE_US }]} /></>;
}
