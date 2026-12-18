import { BuiltWith } from '@/components/BuiltWith';
import { Contact } from '@/components/Contact';
import { CustomerWall } from '@/components/Customers';
import { Hero } from '@/components/Hero';
import { Industries } from '@/components/Industries';
import { LanguageMixing } from '@/components/LanguageMixing';
import { ApiSection, EveryWay, FinalCta } from '@/components/Platform';
import { Play } from '@/components/Play';
import { Screen, secondsOf } from '@/components/Screen';
import { SCREENS } from '@/content/screens';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/');

export default function Home() {
  return (
    <>
      <Schema path="/" />
      <Hero />
      {/* "See Mansa in the real world" (components/SeeItInAction.tsx) is hidden for now. */}
      <LanguageMixing />
      <CustomerWall />
      {/* "Built for real-world results" (CustomerProof in components/Customers.tsx) is hidden for now. */}
      <BuiltWith />
      {/* The benchmark chart (components/Benchmarks.tsx) is on hold with the leaderboard: see LAUNCH-HOLD.md. */}
      <Industries screens={['order', 'healthcare', 'balance', 'government', 'education'].map((name) => <div key={name} className="phone"><Play seconds={secondsOf(SCREENS[name], true)}><Screen {...SCREENS[name]} quick /></Play></div>)} />
      <ApiSection />
      <EveryWay />
      <FinalCta />
      <Contact />
    </>
  );
}
