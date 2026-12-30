'use client';
import { useState } from 'react';
import { toast } from '@/components/ui';
import { apiPost } from '@/lib/api';
import { putServerRecord } from '@/lib/store/sync';
import { logAction } from './adminStore';
import { LinkButton, Small } from './parts';

const LINK = 'text-temple-700 underline text-xs mt-1.5 block';
export const COURIER_CANCELLED = 'Cancelled'; // in Shiprocket, so that the parcel can be booked again

/** Books the courier in Shiprocket for a paid record; the tracking number comes back by itself. kind: 'orders' (shop) or 'bookings' (prasadam) */
export function ShipButton({ kind, record, weight = '0.5' }) {
  const [busy, setBusy] = useState(false);
  async function ship() {
    const kg = window.prompt(`Send ${record.id} with Shiprocket. The courier charge is taken from the Shiprocket wallet.\n\nParcel weight in kg:`, weight);
    if (!kg) return;
    const state = record.address?.state || window.prompt(`State of ${record.address?.city || 'the address'}:`, 'Tamil Nadu');
    if (!state) return;
    setBusy(true);
    const { data } = await apiPost('ship', { key: kind, id: record.id, kg, state });
    setBusy(false);
    if (!data?.ok) return toast(data?.error || 'Shiprocket could not be reached. Please try again.', { ms: 8000 });
    putServerRecord(kind, data.item);
    const { name, no } = data.item.courier || { name: data.item.courierName, no: data.item.tracking };
    logAction(`${record.id} → Shiprocket ${no}`);
    toast(`Courier booked: ${name}, ${no}.${data.pickupError ? ` The pickup was not accepted (${data.pickupError}). Press "Print label" to ask again.` : ''}`, data.pickupError ? { ms: 10000 } : undefined);
  }
  return <LinkButton className={LINK} disabled={busy} onClick={ship}>{busy ? 'Booking…' : 'Ship with Shiprocket'}</LinkButton>;
}

/** Label, pickup day and last news of a parcel booked in Shiprocket */
export function ShippedParcel({ kind, record }) {
  const [busy, setBusy] = useState(false);
  if (!record.shipmentId || !(record.tracking || record.courier) || record.courierStatus === COURIER_CANCELLED) return record.courierStatus ? <Small>{record.courierStatus} in Shiprocket</Small> : null;
  async function print() {
    const page = window.open('', '_blank'); // before the request, or the browser blocks it
    setBusy(true);
    const { data } = await apiPost('ship/label', { key: kind, id: record.id });
    setBusy(false);
    if (data?.ok) {
      putServerRecord(kind, data.item);
      if (page) page.location = data.url; else window.location = data.url;
    } else {
      page?.close();
      toast(data?.error || 'Shiprocket could not be reached. Please try again.', { ms: 8000 });
    }
  }
  const news = record.courierStatus || (/^\d{4}-/.test(record.pickup) && `Pickup on ${record.pickup.split('-').reverse().join('.')}`) || (record.pickup ? 'Pickup asked for' : 'No pickup asked for yet');
  return <><Small>{news}</Small><LinkButton className={LINK} disabled={busy} onClick={print}>{busy ? 'Getting the label…' : 'Print label'}</LinkButton></>;
}
