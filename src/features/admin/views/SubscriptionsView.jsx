'use client';
import { Table, toast } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { formatDate, rupee, sumOf } from '@/lib/format';
import { paidUntilAfter, subscriptionDue } from '@/lib/plans';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, updateRecord } from '../adminStore';
import { Kpi, LinkButton, PaymentCell, Small } from '../parts';

/** Until when it is paid. A month paid at the temple office is added here; online payments add it themselves. */
function PaidUntil({ sub: s }) {
  const { today } = useCatalog();
  if (!s.paid) return '—';
  function addMonth() {
    const paidUntil = paidUntilAfter('subs', s, today);
    if (!window.confirm(`Was the next month of ${s.id} (${rupee(s.price)}) paid at the temple office? It will be paid until ${formatDate(paidUntil)}.`)) return;
    updateRecord('subs', s.id, { paidUntil });
    logAction(`${s.id}: paid until ${paidUntil}`);
    toast('Saved');
  }
  return <>{s.paidUntil ? formatDate(s.paidUntil) : 'Not set'}{subscriptionDue(s, today) && <><Small>{s.paidUntil >= today ? 'Next month can be paid' : <b className="text-red-700">Payment due</b>}</Small><LinkButton className="text-temple-700 underline text-xs" onClick={addMonth}>Add a month</LinkButton></>}</>;
}

export function SubscriptionsView() {
  const { today, specialDays } = useCatalog(), subs = useRecords('subs'), next = specialDays.find(d => d.date >= today);
  const active = subs.filter(s => s.active && !s.cancelled && s.paidUntil >= today);
  return (
    <>
      <div className="grid md:grid-cols-3 gap-4 mb-6"><Kpi label="Active and paid" value={active.length} icon="lucide:repeat" /><Kpi label="Paid each month" value={rupee(sumOf(active, 'price'))} icon="lucide:wallet" /><Kpi label="Next run" value={next ? formatDate(next.date) : '—'} icon="lucide:calendar" /></div>
      <Table columns={['ID', 'Plan', 'Name', 'Nakshatra', 'Amount', 'Paid until', 'Status']} empty="No subscriptions yet" rows={subs.map(s => [s.id, s.plan, <>{s.name}<Small>{s.mobile}</Small></>, s.nak, `${rupee(s.price)}/mo`, <PaidUntil sub={s} />, <>{s.paid && <span className="block">{s.active ? 'Active' : 'Paused'}</span>}<PaymentCell kind="subs" record={s} /></>])} />
    </>
  );
}
