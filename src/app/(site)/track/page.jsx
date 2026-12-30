import { TrackPage } from '@/features/track/TrackPage';
import { textParam } from '@/lib/params';

export const metadata = { title: 'Track Your Booking', description: 'See where your pooja, prasadam or shop order, or darshan ticket stands.' };

export default async function Page({ searchParams }) {
  const id = textParam((await searchParams).id);
  return <TrackPage key={id} id={id} />;
}
