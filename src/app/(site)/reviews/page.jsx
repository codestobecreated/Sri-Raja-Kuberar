import { ReviewsPage } from '@/features/reviews/ReviewsPage';
import { textParam } from '@/lib/params';

export const metadata = { title: 'Devotee Reviews', description: 'What devotees say after a pooja, darshan or order at Sri Navapasana Raja Murugan temple, and a form to write your own.' };

export default async function Page({ searchParams }) {
  const id = textParam((await searchParams).id);
  return <ReviewsPage key={id} id={id} />;
}
