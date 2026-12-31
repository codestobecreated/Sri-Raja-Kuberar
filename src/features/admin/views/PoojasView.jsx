'use client';
import { useState } from 'react';
import { Button, FormError, Input, Modal, Table, formValues, toast } from '@/components/ui';
import { byId } from '@/lib/catalog';
import { formatDate, rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction } from '../adminStore';
import { LinkButton, Small } from '../parts';
import { StaffList, useStaffCatalog } from '../staffCatalog';

function EditModal({ pooja: p, change, onClose }) {
  const [error, setError] = useState(''), [busy, setBusy] = useState(false);
  async function submit(e) {
    const { date, cutoff, ...prices } = formValues(e);
    setBusy(true);
    const failed = await change(p.id, { prices: Object.fromEntries(Object.entries(prices).map(([id, v]) => [id, +v])), ...(date && (date !== p.date || cutoff !== p.cutoff) && { date, cutoff }) });
    setBusy(false);
    if (failed) return setError(failed);
    logAction(`Pooja changed: ${p.name}`);
    toast('Saved. It is on the website within a minute.');
    onClose();
  }
  return (
    <Modal onClose={onClose} label={`Change ${p.name}`}><form className="p-7 space-y-4" onSubmit={submit}><h2 className="font-display text-2xl pr-8">{p.name}</h2>
      <div className="grid sm:grid-cols-3 gap-3">{p.pkgs.map(k => <Input key={k.id} label={`${k.name} (₹)`} name={k.id} type="number" min="1" step="1" required defaultValue={k.price} />)}</div>
      {p.daily ? <p className="text-sm text-gray-600">This pooja is done every day, so it has no date.</p> : <><div className="grid sm:grid-cols-2 gap-3"><Input label="Pooja date" name="date" type="date" required defaultValue={p.date} /><Input label="Last day to book" name="cutoff" type="date" required defaultValue={p.cutoff} /></div><p className="text-sm text-gray-600">When this date is over, the website goes on to the next special day of this pooja, such as Sashti or Pradosham, if it has one. Otherwise give a new date here.</p></>}
      <FormError>{error}</FormError><Button type="submit" className="w-full" disabled={busy}>Save changes</Button></form></Modal>
  );
}

export function PoojasView() {
  const { poojas: onSite } = useCatalog(), { list, change } = useStaffCatalog('POOJAS'), [editing, setEditing] = useState(null);
  async function toggle(p) {
    const failed = await change(p.id, { stopped: !p.stopped });
    if (failed) return toast(failed);
    logAction(`Booking ${p.stopped ? 'opened' : 'stopped'}: ${p.name}`);
    toast(p.stopped ? 'Booking is open again' : 'Booking is stopped');
  }
  const noDate = p => !p.stopped && !p.daily && byId(onSite, p.id)?.closed !== false;
  const when = p => { const s = byId(onSite, p.id); return p.daily ? 'Every day' : p.stopped || !s || s.closed ? 'No open date' : <>{formatDate(s.date)}<Small>Book until {formatDate(s.cutoff)}</Small></>; };
  return (
    <StaffList list={list}>
      <Table columns={['Pooja', 'Next date', 'Prices', 'Booking', '']} rows={(list || []).map(p => [
        <b key="n">{p.name}</b>, when(p), p.pkgs.map(k => <span key={k.id} className="block whitespace-nowrap">{k.name} {rupee(k.price)}</span>),
        <span key="s" className={`chip ${p.stopped ? 'bg-gray-200' : noDate(p) ? 'bg-red-50 text-red-700' : 'bg-green-100 text-green-700'}`}>{p.stopped ? 'Stopped' : noDate(p) ? 'Needs a date' : 'Open'}</span>,
        <div key="a" className="flex gap-4 whitespace-nowrap"><LinkButton onClick={() => setEditing(p)}>Change</LinkButton><LinkButton className={p.stopped ? 'text-temple-700' : 'text-red-600'} onClick={() => toggle(p)}>{p.stopped ? 'Open booking' : 'Stop booking'}</LinkButton></div>,
      ])} />
      {editing && <EditModal pooja={editing} change={change} onClose={() => setEditing(null)} />}
    </StaffList>
  );
}
