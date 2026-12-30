'use client';
import { Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { dayOfMoment, formatDate, formatMoment, rupee, sumOf } from '@/lib/format';
import { dateOf, isoOf } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { paidOnly } from '../adminStore';
import { exportCsv } from '../exportCsv';
import { ToolButton, Toolbar } from '../parts';
import { CHART_COLORS, Chart, HIDE_LEGEND } from '../parts/Chart';

const GST = 0.18;
const beforeTax = amount => Math.round(amount / (1 + GST));

export function ReportsView() {
  const { today } = useCatalog(), paid = paidOnly(useRecords('bookings')), now = dateOf(today);
  const perPooja = Object.entries(paid.reduce((n, b) => ({ ...n, [b.name]: (n[b.name] || 0) + +b.amount }), {}));
  const months = Array.from({ length: 6 }, (_, i) => isoOf(new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)));
  const download = () => exportCsv('gst-report', ['Invoice', 'Date', 'Amount'], paid.map(b => [b.id, dayOfMoment(b.created), b.amount]));
  return (
    <>
      <Toolbar><ToolButton icon="lucide:download" onClick={download}>GST report CSV</ToolButton></Toolbar>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-5 min-w-0"><b>Revenue by pooja</b><Chart type="bar" labels={perPooja.map(([name]) => name)} values={perPooja.map(([, sum]) => sum)} dataset={{ backgroundColor: CHART_COLORS[0], borderRadius: 6 }} options={{ indexAxis: 'y', ...HIDE_LEGEND }} /></div>
        <div className="card p-5 min-w-0"><b>Revenue by month</b><Chart type="line" labels={months.map(m => formatDate(m, { month: 'short' }))} values={months.map(m => sumOf(paid.filter(b => dayOfMoment(b.created).slice(0, 7) === m.slice(0, 7)), 'amount'))} dataset={{ borderColor: CHART_COLORS[1], backgroundColor: 'rgba(245,179,36,.15)', fill: true, tension: 0.3 }} options={HIDE_LEGEND} /></div>
      </div>
      <div className="mt-6"><Table columns={['Invoice', 'Date', 'Taxable', 'GST 18%*', 'Total']} empty="No paid bookings yet" rows={paid.map(b => [b.id, formatMoment(b.created), rupee(beforeTax(b.amount)), rupee(b.amount - beforeTax(b.amount)), rupee(b.amount)])} /><p className="text-xs text-gray-500 mt-2">*Religious services may be GST-exempt; set the applicable rate in Settings.</p></div>
    </>
  );
}
