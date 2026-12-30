'use client';
import { Table, toast } from '@/components/ui';
import { useOnline, useRecords } from '@/hooks/useStore';
import { rupee } from '@/lib/format';
import { logAction, updateRecord } from '../adminStore';
import { COURIER_CANCELLED, ShipButton, ShippedParcel } from '../ShipButton';
import { PaymentCell, Small } from '../parts';

const STATUSES = ['Requested', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Returned'];

export function OrdersView() {
  const orders = useRecords('orders'), { ship } = useOnline();
  function setStatus(o, status) {
    updateRecord('orders', o.id, { status });
    logAction(`Order ${o.id} → ${status}`);
    toast('Status updated');
  }
  function setTracking(o, tracking) {
    if (tracking === (o.tracking || '')) return;
    updateRecord('orders', o.id, { tracking });
    toast('Tracking saved');
  }
  return <Table columns={['Order', 'Customer', 'Items', 'Amount', 'Status', 'Tracking']} empty="No shop orders yet" rows={orders.map(o => [
    o.id, <>{o.name}<Small>{o.mobile}</Small></>, o.items.map((i, n) => <span key={n} className="block">{i.name} × {i.qty}</span>), <>{rupee(o.amount)}<br /><PaymentCell kind="orders" record={o} /></>,
    <select key="s" className="field !w-auto !py-1" aria-label={`Status of ${o.id}`} value={o.status} onChange={e => setStatus(o, e.target.value)}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select>,
    <><input key={`t${o.id}${o.tracking || ''}`} className="field !py-1 !w-36" aria-label={`Tracking number of ${o.id}`} placeholder="AWB no." defaultValue={o.tracking || ''} onBlur={e => setTracking(o, e.target.value.trim())} />{o.courierName && <Small>{o.courierName}</Small>}{ship && o.paid && !o.cancelled && (!o.tracking || o.courierStatus === COURIER_CANCELLED) && <ShipButton kind="orders" record={o} />}<ShippedParcel kind="orders" record={o} /></>,
  ])} />;
}
