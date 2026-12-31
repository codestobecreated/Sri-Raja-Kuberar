'use client';
import { Table } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { formatDate, formatMoment, rupee, sumOf } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { exportCsv } from '../exportCsv';
import { Kpi, PaymentCell, Small, ToolButton, Toolbar } from '../parts';

/** Registrations for festivals and homams */
export function EventsView() {
  const { events } = useCatalog(), registrations = useRecords('eventRegs'), active = registrations.filter(r => !r.cancelled);
  const download = () => exportCsv('event-registrations', ['ID', 'Event', 'Name', 'Mobile', 'Seats', 'Amount', 'Paid'], active.map(r => [r.id, r.event, r.name, r.mobile, r.seats, r.amount || 0, r.amount ? (r.paid ? 'Yes' : 'No') : 'Free']));
  return (
    <>
      {events.length > 0 && <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">{events.map(e => <Kpi key={e.id} label={`${e.name}, ${formatDate(e.date)}`} value={`${sumOf(active.filter(r => r.event === e.name), 'seats')} seats`} icon="lucide:users" />)}</div>}
      <Toolbar><ToolButton icon="lucide:download" onClick={download}>Export CSV</ToolButton></Toolbar>
      <Table columns={['ID', 'Event', 'Name', 'Seats', 'Payment']} empty="No registrations yet" rows={registrations.map(r => [<>{r.id}{r.created && <Small>{formatMoment(r.created)}</Small>}</>, r.event, <>{r.name}<Small>{r.mobile}</Small></>, r.seats, r.amount ? <>{rupee(r.amount)}<br /><PaymentCell kind="eventRegs" record={r} /></> : <>Free{r.cancelled && <Small>Cancelled</Small>}</>])} />
    </>
  );
}
