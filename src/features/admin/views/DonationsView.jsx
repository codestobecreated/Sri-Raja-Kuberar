'use client';
import { AppLink, Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { financialYearText, taxApproved } from '@/lib/donations';
import { dayOfMoment, rupee, sumOf } from '@/lib/format';
import { paidOnly, useSetting } from '../adminStore';
import { exportCsv } from '../exportCsv';
import { Kpi, PaymentCell, ToolButton, Toolbar } from '../parts';

export function DonationsView() {
  const donations = useRecords('donations'), paid = paidOnly(donations), [trust] = useSetting('trust');
  const download = () => exportCsv('donations', ['Financial year', 'Receipt', 'Date', 'Name', 'PAN', 'Address', 'Mobile', 'Email', 'Cause', 'Amount', 'Mode', 'Payment ID'],
    paid.map(d => { const at = d.paidAt || d.created; return [financialYearText(at), d.id, dayOfMoment(at), d.name || d.contact, d.pan, d.address, d.mobile, d.email, d.cause, d.amount, d.paymentId ? 'Electronic' : 'Temple office', d.paymentId]; }));
  return (
    <>
      <div className="grid md:grid-cols-3 gap-4 mb-6"><Kpi label="Donations received" value={rupee(sumOf(paid, 'amount'))} icon="mdi:hands-pray" /><Kpi label="Donors" value={donations.length} icon="lucide:users" /><Kpi label="Monthly donors" value={donations.filter(d => d.monthly).length} icon="lucide:repeat" /></div>
      <div className="card p-5 mb-6 text-sm leading-relaxed">
        <b className="text-base">80G certificates</b>
        {taxApproved(trust) ? <p className="mt-1">Donors get a receipt at once. Their certificate (Form 114) is made by the Income Tax portal: download the register below, copy it into the portal's own Form 113 file and submit that by 31 May after the financial year (April to March), then send each donor the Form 114 from the portal.</p>
          : <p className="mt-1">Receipts do not mention 80G yet. If the trust has a valid 80G approval, enter its number and the PAN of the trust under <AppLink href="#settings" className="text-temple-700 underline">Settings → Trust details</AppLink>.</p>}
      </div>
      <Toolbar><ToolButton icon="lucide:download" onClick={download}>Download donation register</ToolButton></Toolbar>
      <Table columns={['Receipt', 'Donor', 'Cause', 'Amount', 'PAN', '']} empty="No donations yet" rows={donations.map(d => [d.id, <>{d.name || d.contact}{d.contact === 'Anonymous' && <><br /><span className="text-xs text-gray-600">Name not to be shown to others</span></>}</>, d.cause, <>{rupee(d.amount)}<br /><PaymentCell kind="donations" record={d} /></>, d.pan || '—', <AppLink key="r" href={`/receipt?id=${d.id}&type=donation`} target="_blank" className="text-temple-700 underline">Receipt</AppLink>])} />
    </>
  );
}
