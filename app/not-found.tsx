import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { ButtonLink, Chip } from '@/components/ui';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap holding">
        <Chip>Page not found</Chip>
        <h1>We can’t find that page.</h1>
        <p className="lead">The link may be old, or the address may have a typo.</p>
        <div className="cta-row"><ButtonLink href="/" size="lg">Back to home</ButtonLink></div>
      </main>
      <SiteFooter />
    </>
  );
}
