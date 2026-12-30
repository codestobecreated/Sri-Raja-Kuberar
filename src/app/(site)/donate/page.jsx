import { DonatePage } from '@/features/donate/DonatePage';
import { textParam } from '@/lib/params';

export const metadata = { title: 'Donate' };

export default async function Page({ searchParams }) {
  const query = await searchParams, cause = textParam(query.cause), amount = textParam(query.amount);
  return <DonatePage key={`${cause}|${amount}`} cause={cause} amount={amount} />;
}
