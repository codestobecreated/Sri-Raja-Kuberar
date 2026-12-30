'use client';
import { Button, Icon, Table, toast } from '@/components/ui';
import { useOnline, useRecords } from '@/hooks/useStore';
import { DELIVERED, DISPATCHED } from '@/lib/stages';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, paidOnly, updateRecord } from '../adminStore';
import { COURIER_CANCELLED, ShipButton, ShippedParcel } from '../ShipButton';
import { LinkButton, Small, StageChip, ToolButton, Toolbar } from '../parts';

const shipTo = (name, a) => (a ? `${name}, ${[a.line, a.city, a.state, a.pin, a.country !== 'India' && a.country].filter(Boolean).join(', ')}` : '—');

function NextStep({ booking: b }) {
  const { ship: shiprocket } = useOnline(), stage = b.status || 0, inIndia = (b.address?.country || 'India') === 'India';
  function ship() {
    const no = window.prompt('Tracking number from the courier')?.trim();
    if (!no) return;
    updateRecord('bookings', b.id, { status: DISPATCHED, courier: { name: window.prompt('Courier name', 'DTDC') || 'Courier', no } });
    logAction(`Prasadam dispatched ${b.id}`);
    toast(`Tracking number saved: ${no}`, { icon: 'lucide:package' });
  }
  function deliver() {
    updateRecord('bookings', b.id, { status: DELIVERED });
    logAction(`Delivered ${b.id}`);
  }
  if (stage >= DELIVERED) return '✓';
  if (stage === DISPATCHED && b.courierStatus !== COURIER_CANCELLED) return <LinkButton onClick={deliver}>Mark delivered</LinkButton>;
  return (
    <>
      <Button className="text-xs !py-1.5" onClick={ship}>Add courier number</Button>
      {shiprocket && inIndia && (!b.courier || b.courierStatus === COURIER_CANCELLED) && <ShipButton kind="bookings" record={b} weight="0.3" />}
    </>
  );
}

export function DispatchView() {
  const { dakshinai } = useCatalog(), parcels = paidOnly(useRecords('bookings')).filter(b => b.prasadam), registrations = useRecords('eventRegs').filter(r => r.dakshinai);
  return (
    <>
      <Toolbar><ToolButton icon="lucide:printer" onClick={() => window.print()}>Packing list & labels</ToolButton><span className="text-xs text-gray-500"><Icon name="lucide:gift" /> = {dakshinai.name}: {dakshinai.items.join(', ')}</span></Toolbar>
      <Table columns={['Booking', 'Ship to', 'Status', 'Courier', '']} rows={parcels.map(b => [
        <>{b.id} {b.dakshinai && <span className="chip bg-gold-100 text-gold-700"><Icon name="lucide:gift" /> Dakshinai</span>}<Small>{b.name}</Small></>, shipTo(b.contact, b.address), <StageChip key="s" stage={b.status} />,
        b.courier ? <>{b.courier.name} · <b>{b.courier.no}</b><ShippedParcel kind="bookings" record={b} /></> : '—', <NextStep key="n" booking={b} />,
      ])} />
      <h2 className="font-bold text-temple-900 mt-8 mb-3"><Icon name="lucide:gift" /> Dakshinai for Kumbabishekam / homam registrations</h2>
      <Table columns={['Registration', 'Event', 'Ship to', 'Seats']} empty="No event registrations yet" rows={registrations.map(r => [<>{r.id}<Small>{r.mobile}</Small></>, r.event, shipTo(r.name, r.address), r.seats])} />
    </>
  );
}
