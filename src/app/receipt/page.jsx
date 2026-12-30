import { ReceiptPage } from '@/features/receipt/ReceiptPage';
import { textParam } from '@/lib/params';

export const metadata = { title: 'Receipt' };

export default async function Page({ searchParams }) {
  const query = await searchParams;
  return <ReceiptPage id={textParam(query.id)} type={textParam(query.type) || 'booking'} />;
}
