import { redirect } from 'next/navigation';
import { PoojaListPage } from '@/features/poojas/PoojaListPage';
import { textParam } from '@/lib/params';

export const metadata = { title: 'All E-Poojas' };

export default async function Page({ searchParams }) {
  const query = await searchParams, category = textParam(query.cat), temple = textParam(query.temple);
  if (category === 'darshan') redirect('/darshan'); // earlier address
  return <PoojaListPage key={`${category}|${temple}`} category={category} temple={temple} />;
}
