import { PageMotion } from '@/components/Motion';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { BASE } from '@/content/site';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {BASE && <p className="preview-note">Design preview. Customers, quotes and scores are samples, and prices aren’t final.</p>}
      <SiteHeader />
      <PageMotion>{children}</PageMotion>
      <SiteFooter />
    </>
  );
}
