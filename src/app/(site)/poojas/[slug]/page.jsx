import { BookingPage } from '@/features/booking/BookingPage';
import { itemOfPage } from '@/lib/itemPage';
import { textParam } from '@/lib/params';

export async function generateMetadata(props) {
  const { name, tagline } = await itemOfPage('POOJAS', props);
  return { title: { absolute: `${name} – Book Online | Sri Navapasana Raja Murugan` }, description: tagline };
}

export default async function Page(props) {
  const { id } = await itemOfPage('POOJAS', props), { date, gift } = await props.searchParams;
  return <BookingPage key={`${id}|${textParam(date)}`} id={id} date={textParam(date)} gift={textParam(gift) === '1'} />;
}
