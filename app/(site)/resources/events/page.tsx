import { Academy, EventsTop, Recordings, ShortSessions, Upcoming } from '@/components/Resources';
import { metaOf, PageView } from '@/components/Sections';
import { EVENTS } from '@/content/pages/resources';

export const metadata = metaOf(EVENTS);

export default function Page() {
  return <PageView page={EVENTS} custom={{ top: <EventsTop />, upcoming: <Upcoming />, recordings: <Recordings />, short: <ShortSessions />, academy: <Academy /> }} />;
}
