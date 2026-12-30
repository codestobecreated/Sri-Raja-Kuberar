'use client';
import { AppLink, Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { dayOfMoment, rupee, sumOf } from '@/lib/format';
import { paidOnly } from '../adminStore';
import { exportCsv } from '../exportCsv';
import { Kpi, PaymentCell, ToolButton, Toolbar } from '../parts';

export function DonationsView() {
  const donations = useRecords('donations'), paid = paidOnly(donations);
  const download = () => exportCsv('donations', ['Receipt', 'Donor', 'Mobile', 'PAN', 'Cause', 'Amount', 'Date'], paid.map(d => [d.id, d.contact, d.mobile, d.pan, d.cause, d.amount, dayOfMoment(d.created)]));
  return (
    <>
      <div className="grid md:grid-cols-3 gap-4 mb-6"><Kpi label="Donations received" value={rupee(sumOf(paid, 'amount'))} icon="mdi:hands-pray" /><Kpi label="Donors" value={donations.length} icon="lucide:users" /><Kpi label="Monthly donors" value={donations.filter(d => d.monthly).length} icon="lucide:repeat" /></div>
      <Toolbar><ToolButton icon="lucide:download" onClick={download}>Export (80G register)</ToolButton></Toolbar>
      <Table columns={['Receipt', 'Donor', 'Cause', 'Amount', 'PAN', '']} empty="No donations yet" rows={donations.map(d => [d.id, d.contact, d.cause, <>{rupee(d.amount)}<br /><PaymentCell kind="donations" record={d} /></>, d.pan || '—', <AppLink key="r" href={`/receipt?id=${d.id}&type=donation`} target="_blank" className="text-temple-700 underline">Receipt</AppLink>])} />
    </>
  );
}
