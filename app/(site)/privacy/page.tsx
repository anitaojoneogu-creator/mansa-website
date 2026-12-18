import { LegalView } from '@/components/Legal';
import { metaOf, Schema } from '@/components/seo';
import { PRIVACY_POLICY, PRIVACY_POLICY_US, PRIVACY_UPDATED, PRIVACY_UPDATED_US } from '@/content/legal';

// Keep this address: Mansa's Google sign-in and app listings point to it.
export const metadata = metaOf('/privacy');

export default function Page() {
  return <><Schema path="/privacy" /><LegalView title="Privacy Policy" versions={[{ country: 'Ghana', updated: PRIVACY_UPDATED, text: PRIVACY_POLICY }, { country: 'United States', updated: PRIVACY_UPDATED_US, text: PRIVACY_POLICY_US }]} /></>;
}
