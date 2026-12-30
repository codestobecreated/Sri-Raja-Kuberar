'use client';
import { useRouter } from 'next/navigation';
import { Button, Icon } from '@/components/ui';
import { useHydrated } from '@/hooks/useBrowser';
import { useConnection, useRecords } from '@/hooks/useStore';
import { byId } from '@/lib/catalog';
import { hasCertificate } from '@/lib/stages';
import { Certificate } from './Certificate';
import { Receipt } from './Receipt';

const RECORDS = { donation: 'donations', order: 'orders' };
const Message = ({ icon, children }) => <div className="p-12 text-center">{icon && <div className="text-5xl"><Icon name={icon} /></div>}<p className="mt-3">{children}</p></div>;

/** type: booking (default), cert (sankalpam certificate), donation or order */
export function ReceiptPage({ id, type = 'booking' }) {
  const router = useRouter(), ready = useHydrated(), checking = useConnection() === 'checking';
  const record = byId(useRecords(RECORDS[type] || 'bookings'), id);
  let content;
  if (!record) content = <Message icon="lucide:receipt">{!ready || checking ? 'Opening…' : 'Receipt not found.'}</Message>;
  else if (type !== 'cert') content = <Receipt record={record} type={type} />;
  else if (hasCertificate(record)) content = <Certificate booking={record} />;
  else content = <Message>The sankalpam certificate is available after your pooja has been performed.</Message>;
  return (
    <div className="min-h-screen bg-gray-100 print:bg-white print:min-h-0 py-px">
      <div className="no-print max-w-3xl mx-auto px-4 pt-6 flex justify-between"><button type="button" onClick={() => (window.history.length > 1 ? router.back() : router.push('/'))} className="text-temple-700 font-semibold">← Back</button><Button variant="green" className="text-sm !py-2" onClick={() => window.print()}><Icon name="lucide:download" /> Download / Print PDF</Button></div>
      <main className="max-w-3xl mx-auto my-6 bg-white shadow-soft print:shadow-none">{content}</main>
    </div>
  );
}
