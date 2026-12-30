import { redirect } from 'next/navigation';
import { redirectOldAddress } from '@/lib/itemPage';
import { textParam } from '@/lib/params';

/** Earlier address: /pooja?id=… */
export default async function Page({ searchParams }) {
  if (textParam((await searchParams).id) === 'special-darshan') redirect('/darshan');
  await redirectOldAddress('POOJAS', '/poojas', searchParams);
}
