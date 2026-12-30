import { PanchangamPage } from '@/features/panchangam/PanchangamPage';
import { textParam } from '@/lib/params';

export const metadata = { title: 'Panchangam, Horai & Gowri' };

/** ?date=2027-01-05 opens that day */
export default async function Page({ searchParams }) {
  const date = textParam((await searchParams).date), valid = /^\d{4}-\d\d-\d\d$/.test(date) && !isNaN(new Date(date));
  return <PanchangamPage key={date} date={valid ? date : null} />;
}
