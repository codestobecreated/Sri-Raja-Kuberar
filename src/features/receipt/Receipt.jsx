'use client';
import { TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useStored } from '@/hooks/useStore';
import { certificateDay, financialYearText, taxApproved } from '@/lib/donations';
import { formatDate, formatMoment, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';

const amountOf = r => (r.currency && r.currency !== 'INR' ? `${r.currency} ${r.amount}` : rupee(r.amount));

function linesOf(r, type) {
  if (type === 'donation') return [[`Donation – ${r.cause}`, amountOf(r)]];
  if (type === 'order') return r.items.map(i => [`${i.name} × ${i.qty}`, rupee(i.price * i.qty)]);
  return [[`${r.name} – ${r.pkg} package (${formatDate(r.date)})`, amountOf(r)]];
}
const titleOf = (r, type) => (!r.paid ? 'Request – not a receipt' : r.fullyRefunded ? 'Refunded payment' : type === 'donation' ? 'Donation Receipt' : 'Payment Receipt');

/** For the donor's tax return, once the trust's 80G approval is entered in the admin panel. The certificate itself can only come from the Income Tax portal. */
function TaxNote({ record: r }) {
  const trust = useStored('adm_trust'), at = r.paidAt || r.created;
  if (!taxApproved(trust) || !r.paid || r.fullyRefunded) return null;
  return (
    <div className="mt-6 border-t pt-4 text-sm leading-relaxed text-gray-700">
      <p><b>{trust.name || 'The trust'}</b>, PAN {trust.pan}. Approved for donations under section 80G of the Income-tax Act, 1961 (section 133 of the Income-tax Act, 2025). Approval number {trust.approval}{trust.validity && `, valid until ${trust.validity}`}.</p>
      <p className="mt-2">Financial year {financialYearText(at)}. The certificate for your tax return (Form 114) is given by {formatDate(certificateDay(at), { day: 'numeric', month: 'long', year: 'numeric' })}. Please keep this receipt until then.</p>
    </div>
  );
}

export function Receipt({ record: r, type }) {
  const { site } = useCatalog();
  return (
    <div className="p-6 sm:p-10">
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 border-b-2 border-gold-400 pb-4">
        <div className="flex items-center gap-3"><TempleImage src={IMG.logoFull} alt="" className="w-24 h-auto shrink-0" /><div><b className="font-display text-xl text-temple-900">{site.name}</b><p className="text-xs text-gray-500 max-w-xs">{site.address}</p><p className="text-xs text-gray-500">{[site.phone, site.email].filter(Boolean).join(' · ')}</p></div></div>
        <div className="text-right shrink-0"><b className="text-lg text-maroon-600 uppercase tracking-wider">{titleOf(r, type)}</b><p className="text-xs text-gray-500">No: {r.id}</p><p className="text-xs text-gray-500">{formatMoment((type === 'donation' && r.paidAt) || r.created, { dateStyle: 'medium' })}</p></div>
      </div>
      <div className="grid grid-cols-2 gap-6 mt-6 text-sm"><div><p className="text-gray-500 text-xs uppercase">{r.paid ? 'Received from' : 'Requested by'}</p><b>{(type === 'donation' && r.name) || r.contact || r.name}</b>{type === 'donation' && r.address && <p className="break-words">{r.address}</p>}<p>{r.mobile}</p>{r.pan && <p>PAN: {r.pan}</p>}</div>
        <div className="text-right"><p className="text-gray-500 text-xs uppercase">Payment</p>{r.paid ? <><p className={`font-semibold ${r.fullyRefunded ? 'text-red-700' : 'text-green-700'}`}>{r.fullyRefunded ? 'REFUNDED' : 'PAID'}</p>{r.paymentId && <p className="text-xs text-gray-600 break-all">Online, {r.paymentId}</p>}</> : <><p className="text-red-700 font-semibold">NOT PAID</p><p className="text-xs text-gray-500">Waiting for the temple office</p></>}</div></div>
      <table className="w-full mt-6 text-sm"><thead><tr className="bg-temple-800 text-white"><th className="text-left p-3">Description</th><th className="text-right p-3">Amount</th></tr></thead>
        <tbody>{linesOf(r, type).map(([text, amount]) => <tr key={text} className="border-b"><td className="p-3">{text}</td><td className="p-3 text-right">{amount}</td></tr>)}</tbody>
        <tfoot><tr><td className="p-3 text-right font-bold">Total</td><td className="p-3 text-right font-bold text-lg text-temple-800">{amountOf(r)}</td></tr>{r.refunded > 0 && <tr><td className="px-3 pb-3 text-right">Refunded</td><td className="px-3 pb-3 text-right">− {rupee(r.refunded)}</td></tr>}</tfoot></table>
      {type === 'donation' && <TaxNote record={r} />}
      {r.members && <div className="mt-6 text-sm"><b>Sankalpam names:</b> {r.members.map(m => m.name).join(', ')}</div>}
      <p className="text-xs text-gray-400 mt-10 text-center">{r.paid ? 'This is a computer-generated receipt and does not need a signature.' : 'This is a record of your request. It is not proof of payment.'}</p>
    </div>
  );
}
