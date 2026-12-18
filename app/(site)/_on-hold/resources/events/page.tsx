import { Academy, EventsTop, Recordings, ShortSessions, Upcoming } from '@/components/Resources';
import { PageView } from '@/components/Sections';
import { EVENTS } from '@/content/pages/resources';
import { metaOf, Schema } from '@/components/seo';

export const metadata = metaOf('/resources/events');

export default function Page() {
  return <><Schema path="/resources/events" /><PageView page={EVENTS} custom={{ top: <EventsTop />, upcoming: <Upcoming />, recordings: <Recordings />, short: <ShortSessions />, academy: <Academy /> }} /></>;
}
