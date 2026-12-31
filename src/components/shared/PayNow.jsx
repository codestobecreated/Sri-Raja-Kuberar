'use client';
import { useState } from 'react';
import { AppLink, Button, Icon } from '@/components/ui';
import { useOnline } from '@/hooks/useStore';
import { rupee } from '@/lib/format';
import { payOnline } from '@/lib/payment';
import { subscriptionDue } from '@/lib/plans';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const PAYABLE = ['bookings', 'orders', 'donations', 'darshan', 'eventRegs', 'subs', 'members']; // the same list as backend temple/payments.py
const FULL_DATE = { day: 'numeric', month: 'long', year: 'numeric' };
const Box = ({ good, children }) => <div role="status" className={`text-sm mt-4 rounded-xl border p-3 ${good ? 'bg-green-50 border-green-200 text-green-900' : 'bg-gold-50 border-gold-200 text-stone-800'}`}>{children}</div>;

/** "Pay online" for a saved request. While online payment is off, or can't be used for it, `children` are shown instead. */
export function PayNow({ kind, record, children = null }) {
  const { pay } = useOnline(), { site, today } = useCatalog(), { tx, dayText } = useLanguage();
  const [busy, setBusy] = useState(false), [result, setResult] = useState({});
  const monthly = kind === 'subs', amount = record.amount ?? record.price, until = result.item?.paidUntil;
  if (monthly && !result.item && !subscriptionDue(record, today)) return children;
  if (result.item || (record.paid && !monthly)) return <Box good><b className="flex items-center justify-center gap-2"><Icon name="lucide:circle-check" /> {tx('Payment received, thank you', 'கட்டணம் கிடைத்தது, நன்றி')}</b>{until && <span className="block">{tx(`Paid until ${dayText(until, FULL_DATE)}.`, `${dayText(until, FULL_DATE)} வரை செலுத்தப்பட்டது.`)}</span>}{kind === 'donations' ? <AppLink href={`/receipt?id=${record.id}&type=donation`} className="mt-1 inline-block text-base font-semibold underline underline-offset-4">{tx('Open your receipt', 'உங்கள் ரசீதைத் திறக்க')}</AppLink> : tx('The temple office will send you the details on WhatsApp.', 'கோவில் அலுவலகம் விவரங்களை WhatsApp-இல் அனுப்பும்.')}</Box>;
  if (result.pending) return <Box><b className="block">{tx('Your payment is being confirmed', 'உங்கள் கட்டணம் உறுதி செய்யப்படுகிறது')}</b>{tx(`Please do not pay again. If it is not shown as paid in a few minutes, call ${site.phone} with request ID ${record.id}.`, `மீண்டும் செலுத்த வேண்டாம். சில நிமிடங்களில் உறுதியாகவில்லை என்றால் ${site.phone} எண்ணை அழைத்து கோரிக்கை எண் ${record.id} சொல்லுங்கள்.`)}</Box>;
  if (!pay || !PAYABLE.includes(kind) || !(amount > 0) || record.cancelled) return children;
  async function start() {
    setBusy(true);
    const res = await payOnline(kind, record, site.name);
    setBusy(false);
    setResult(res);
  }
  return (
    <div className="mt-4">
      <Button className="w-full !py-3.5" disabled={busy} onClick={start}><Icon name="lucide:lock-keyhole" /> {busy ? tx('Opening payment…', 'திறக்கிறது…') : monthly && record.paid ? tx(`Pay ${rupee(amount)} for the next month`, `அடுத்த மாதத்திற்கு ${rupee(amount)} செலுத்து`) : tx(`Pay ${rupee(amount)} online`, `${rupee(amount)} ஆன்லைனில் செலுத்து`)}</Button>
      <p className="text-xs text-gray-600 mt-2">{tx('UPI, cards and net banking through Razorpay.', 'Razorpay வழியாக UPI, கார்டு, நெட் பேங்கிங்.')}{!record.paid && tx(' You can also send the request on WhatsApp and pay later.', ' WhatsApp-இல் அனுப்பி பிறகும் செலுத்தலாம்.')}</p>
      {result.error && <p role="alert" className="text-sm text-red-700 mt-2">{result.error}</p>}
    </div>
  );
}

/** The line under a form's button that says how payment works. `children`: while online payment is off; `online`: instead of the usual line */
export function PaymentNote({ children, online, className }) {
  const { pay } = useOnline(), { tx } = useLanguage();
  return <p className={className}>{pay ? online || tx('You can pay online in the next step, or send the request on WhatsApp and pay later.', 'அடுத்து ஆன்லைனில் செலுத்தலாம், அல்லது WhatsApp-இல் அனுப்பி பிறகு செலுத்தலாம்.') : children}</p>;
}
