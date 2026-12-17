import { AgentEnd, AgentHero, AgentOrbit, AgentRail, AgentSteps, AgentWall } from '@/components/Agent';
import { PageView } from '@/components/Sections';
import { MANSA_AGENT } from '@/content/pages/products';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/products/mansa-agent');

export default function Page() {
  return <><Schema path="/products/mansa-agent" /><PageView page={MANSA_AGENT} custom={{ hero: <AgentHero />, orbit: <AgentOrbit />, rail: <AgentRail />, steps: <AgentSteps />, wall: <AgentWall />, end: <AgentEnd /> }} /></>;
}
