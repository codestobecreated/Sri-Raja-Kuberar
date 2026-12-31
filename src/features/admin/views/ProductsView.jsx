'use client';
import { useState } from 'react';
import { Table, toast } from '@/components/ui';
import { logAction } from '../adminStore';
import { LinkButton, Small } from '../parts';
import { StaffList, useStaffCatalog } from '../staffCatalog';

const LOW_STOCK = 5;
const FIELDS = [['price', 'Price'], ['mrp', 'MRP'], ['stock', 'Stock']];

export function ProductsView() {
  const { list, change } = useStaffCatalog('PRODUCTS'), [edits, setEdits] = useState({}), [busy, setBusy] = useState('');
  async function save(p, patch, what) {
    setBusy(p.id);
    const failed = await change(p.id, patch);
    setBusy('');
    if (failed) return toast(failed, { ms: 5000 });
    setEdits(e => ({ ...e, [p.id]: undefined }));
    logAction(`Product ${what}: ${p.name}`);
    toast('Saved. It is on the website within a minute.');
  }
  const field = (p, [key, label]) => <input key={key} type="number" min="0" step="1" aria-label={`${label} of ${p.name}`} className={`field !py-1 !w-24 ${key === 'stock' && p.stock < LOW_STOCK ? '!border-red-400' : ''}`} value={edits[p.id]?.[key] ?? p[key] ?? ''} onChange={e => setEdits({ ...edits, [p.id]: { ...edits[p.id], [key]: e.target.value } })} />;
  return (
    <StaffList list={list}>
      <p className="mb-4 text-sm text-gray-600">The stock goes down by itself when an order is paid online. Take off what is sold at the temple by hand.</p>
      <Table columns={['Product', 'Price (₹)', 'MRP (₹)', 'Stock', 'Website', '']} rows={(list || []).map(p => [
        <><b>{p.name}</b><Small>{p.cat}</Small></>, ...FIELDS.map(f => field(p, f)),
        <span key="s" className={`chip ${!p.shown ? 'bg-gray-200' : p.stock ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-700'}`}>{!p.shown ? 'Hidden' : p.stock ? 'Shown' : 'Out of stock'}</span>,
        <div key="a" className="flex gap-4 whitespace-nowrap">{edits[p.id] && <LinkButton disabled={busy === p.id} onClick={() => save(p, Object.fromEntries(Object.entries(edits[p.id]).map(([k, v]) => [k, v === '' ? null : +v])), 'changed')}>Save</LinkButton>}<LinkButton disabled={busy === p.id} className="text-gray-600" onClick={() => save(p, { shown: !p.shown }, p.shown ? 'hidden' : 'shown')}>{p.shown ? 'Hide' : 'Show'}</LinkButton></div>,
      ])} />
    </StaffList>
  );
}
