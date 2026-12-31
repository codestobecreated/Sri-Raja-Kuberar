'use client';
import { Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { dayOfMoment, formatDate, rupee, sumOf } from '@/lib/format';
import { VIDEO_SENT } from '@/lib/stages';
import { addDays } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { paidOnly } from '../adminStore';
import { Kpi, StageChip } from '../parts';
import { CHART_COLORS, Chart, HIDE_LEGEND } from '../parts/Chart';

export function DashboardView() {
  const { today } = useCatalog();
  const bookings = useRecords('bookings'), orders = useRecords('orders'), donations = useRecords('donations'), darshan = useRecords('darshan');
  const active = bookings.filter(b => !b.cancelled), week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const perPooja = Object.entries(active.reduce((n, b) => ({ ...n, [b.name]: (n[b.name] || 0) + 1 }), {}));
  return (
    <>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <Kpi label="Today's bookings" value={bookings.filter(b => dayOfMoment(b.created) === today).length} icon="lucide:receipt" />
        <Kpi label="Received (poojas and shop)" value={rupee(sumOf(paidOnly(bookings), 'amount') + sumOf(paidOnly(orders), 'amount'))} icon="lucide:wallet" />
        <Kpi label="Pending videos" value={active.filter(b => (b.status || 0) < VIDEO_SENT).length} icon="lucide:video" className="bg-gold-50" />
        <Kpi label="Prasadam to dispatch" value={active.filter(b => b.prasadam && b.status === VIDEO_SENT).length} icon="lucide:package" className="bg-gold-50" />
      </div>
      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="card p-5 lg:col-span-2 min-w-0"><b className="text-temple-900">Paid bookings – last 7 days</b><Chart type="bar" height={110} labels={week.map(d => formatDate(d, { weekday: 'short' }))} values={week.map(d => sumOf(paidOnly(bookings).filter(b => dayOfMoment(b.created) === d), 'amount'))} dataset={{ label: '₹', backgroundColor: CHART_COLORS[0], borderRadius: 6 }} options={HIDE_LEGEND} /></div>
        <div className="card p-5 min-w-0"><b className="text-temple-900">Bookings by pooja</b><Chart type="doughnut" labels={perPooja.map(([name]) => name)} values={perPooja.map(([, n]) => n)} dataset={{ backgroundColor: CHART_COLORS }} options={{ plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } } }} /></div>
      </div>
      <b className="text-temple-900 block mb-3 mt-6">Recent bookings</b>
      <Table columns={['ID', 'Pooja', 'Devotee', 'Date', 'Amount', 'Status']} rows={bookings.slice(0, 6).map(b => [b.id, b.name, b.contact || b.members[0].name, formatDate(b.date), rupee(b.amount), <StageChip key="s" stage={b.status} />])} />
      <div className="grid md:grid-cols-3 gap-4 mt-6"><Kpi label="Donations received" value={rupee(sumOf(paidOnly(donations), 'amount'))} icon="mdi:hands-pray" /><Kpi label="Shop orders" value={orders.length} icon="lucide:shopping-bag" /><Kpi label="Darshan tickets" value={darshan.length} icon="lucide:ticket" /></div>
    </>
  );
}
