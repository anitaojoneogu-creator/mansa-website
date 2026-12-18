import { EMAIL } from '@/components/fields';
import { MailForm } from '@/components/MailForm';
import { Picture } from '@/components/Screen';
import { Crumbs } from '@/components/Sections';
import { Shrinking } from '@/components/Stories';
import { TextLink } from '@/components/ui';
import { metaOf, Schema } from '@/components/seo';

const text = 'A smaller, faster Mansa for phones, low bandwidth and quick everyday tasks.';
export const metadata = metaOf('/products/mansa-nano');

export default function Page() {
  return (
    <>
      <Schema path="/products/mansa-nano" />
      <Crumbs items={[{ label: 'Products', href: '/products' }, { label: 'Mansa Nano', href: '' }]} />
      <section className="nano on-photo" data-tone="dark">
        <Picture name="photo-meadow" sizes="100vw" first />
        <div className="wrap">
          <span className="tag-soft">Coming soon</span>
          <h1>Mansa Nano</h1>
          <p className="lead">{text} Join the list and we will tell you when it is ready.</p>
          <MailForm bar kind="list" id="nano" subject="Mansa Nano waiting list" fields={[EMAIL]} button="Notify me" done="You’re on the list. We’ll email you when Mansa Nano is ready." doneButton="On the list" />
          <TextLink href="/products/mansa-ai">Back to Mansa Chat</TextLink>
        </div>
      </section>
      <Shrinking />
    </>
  );
}
