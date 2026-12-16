import { AgentEnd, AgentHero, AgentOrbit, AgentRail, AgentSteps, AgentWall } from '@/components/Agent';
import { metaOf, PageView } from '@/components/Sections';
import { MANSA_AGENT } from '@/content/pages/products';

export const metadata = metaOf(MANSA_AGENT);

export default function Page() {
  return <PageView page={MANSA_AGENT} custom={{ hero: <AgentHero />, orbit: <AgentOrbit />, rail: <AgentRail />, steps: <AgentSteps />, wall: <AgentWall />, end: <AgentEnd /> }} />;
}
