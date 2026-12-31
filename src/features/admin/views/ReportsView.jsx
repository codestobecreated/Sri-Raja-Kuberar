'use client';
import { useState } from 'react';
import { Input, Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { dayOfMoment, formatDate, formatMoment, rupee, sumOf } from '@/lib/format';
import { dateOf, isoOf } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { exportCsv } from '../exportCsv';
import { Small, ToolButton, Toolbar } from '../parts';
import { CHART_COLORS, Chart, HIDE_LEGEND } from '../parts/Chart';

const KINDS = { bookings: 'Poojas', orders: 'Shop and prasadam', donations: 'Donations', darshan: 'Special Darshan', eventRegs: 'Events', subs: 'Subscriptions', members: 'Memberships' };
const itemsOf = r => r.items?.map(i => `${i.name} × ${i.qty}`).join(', ');

/** One line for each payment received. A refund is taken off the payment it belongs to. */
function paymentsOf(kind, r) {
  const back = id => sumOf((r.refunds || []).filter(x => x.state === 'processed' && (!id || x.payment === id)), 'amount');
  const line = (p, amount) => ({ kind, ref: r.id, at: p.at || '', day: p.at ? dayOfMoment(p.at) : '', name: r.contact || r.name || '', about: itemsOf(r) || r.cause || r.event || r.plan || (kind === 'darshan' ? r.slot : r.name) || '', payment: p.id, amount });
  if (r.payments?.length) return r.payments.map(p => line(p, p.amount - back(p.id)));
  // cancelled but paid online: the money is still here until it is refunded
  return r.paid && (!r.cancelled || r.paymentId) ? [line({ id: r.paymentId, at: r.paidAt || r.created }, (+r.amount || 0) - back())] : [];
}

export function ReportsView() {
  const { today } = useCatalog(), now = dateOf(today), [from, setFrom] = useState(`${today.slice(0, 7)}-01`), [to, setTo] = useState(today);
  const records = { bookings: useRecords('bookings'), orders: useRecords('orders'), donations: useRecords('donations'), darshan: useRecords('darshan'), eventRegs: useRecords('eventRegs'), subs: useRecords('subs'), members: useRecords('members') };
  const all = Object.keys(KINDS).flatMap(kind => records[kind].flatMap(r => paymentsOf(kind, r))).sort((a, b) => b.at.localeCompare(a.at));
  const shown = all.filter(p => (!from || p.day >= from) && (!to || p.day <= to)), totals = Object.keys(KINDS).map(kind => sumOf(shown.filter(p => p.kind === kind), 'amount'));
  const months = Array.from({ length: 6 }, (_, i) => isoOf(new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)));
  const download = () => exportCsv(`payments-${from}-${to}`, ['Date', 'For', 'Request ID', 'Name', 'Details', 'Amount', 'Mode', 'Razorpay payment ID'], shown.map(p => [p.day, KINDS[p.kind], p.ref, p.name, p.about, p.amount, p.payment ? 'Online' : 'Temple office', p.payment]));
  return (
    <>
      <div className="flex flex-wrap items-end gap-3 mb-6"><Input label="From" type="date" value={from} onChange={e => setFrom(e.target.value)} /><Input label="To" type="date" value={to} onChange={e => setTo(e.target.value)} /><ToolButton icon="lucide:download" onClick={download}>Download CSV</ToolButton></div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5 min-w-0"><h2 className="font-bold mb-3">Received in these days</h2><dl className="text-sm">{Object.values(KINDS).map((label, i) => <div key={label} className="flex justify-between border-t py-2"><dt>{label}</dt><dd>{rupee(totals[i])}</dd></div>)}<div className="flex justify-between border-t-2 py-2 text-base font-bold"><dt>Total</dt><dd>{rupee(sumOf(shown, 'amount'))}</dd></div></dl></div>
        <div className="card p-5 min-w-0"><h2 className="font-bold mb-3">Received by month (₹)</h2><Chart type="bar" labels={months.map(m => formatDate(m, { month: 'short' }))} values={months.map(m => sumOf(all.filter(p => p.day.slice(0, 7) === m.slice(0, 7)), 'amount'))} dataset={{ backgroundColor: CHART_COLORS[0], borderRadius: 6 }} options={HIDE_LEGEND} /></div>
      </div>
      <Toolbar><h2 className="font-bold mt-8">Payments</h2></Toolbar>
      <Table columns={['Date', 'For', 'Name', 'Amount', 'Payment']} empty="Nothing was paid in these days" rows={shown.map(p => [p.at ? formatMoment(p.at) : '—', <>{KINDS[p.kind]}<Small>{p.about}</Small></>, <>{p.name}<Small>{p.ref}</Small></>, rupee(p.amount), p.payment || 'Temple office'])} />
      <p className="text-sm text-gray-600 mt-3">Refunds are already taken off. Razorpay&apos;s own fees are not: see the settlements in the Razorpay dashboard. Your auditor decides about GST; this list has no tax worked out.</p>
    </>
  );
}
