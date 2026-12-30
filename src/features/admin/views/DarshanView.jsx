'use client';
import { useState } from 'react';
import { Button, Input, Table, toast } from '@/components/ui';
import { DARSHAN_CAPACITY } from '@/data/darshan';
import { useRecords } from '@/hooks/useStore';
import { formatDate, rupee } from '@/lib/format';
import { todayIso } from '@/lib/time';
import { logAction, useSetting } from '../adminStore';
import { LinkButton, PaymentCell, Small } from '../parts';

const NONE = [];

function CapacityCard({ capacity, onSave }) {
  const [value, setValue] = useState(capacity), [day, setDay] = useState('');
  const today = todayIso(), [saved, save] = useSetting('darshanClosed'), blocked = (saved ?? NONE).filter(d => d >= today).sort();
  function block() {
    if (!day || day < today || blocked.includes(day)) return;
    save([...blocked, day]);
    setDay('');
    logAction(`Blocked darshan date ${day}`);
    toast('Date blocked');
  }
  function open(d) {
    save(blocked.filter(x => x !== d));
    logAction(`Opened darshan date ${d}`);
    toast('Date opened again');
  }
  return (
    <div className="card p-5 flex flex-wrap items-end gap-3 mb-6"><Input label="Default capacity per slot" type="number" min="1" className="!w-32" value={value} onChange={e => setValue(e.target.value)} /><Button onClick={() => onSave(+value)}>Save</Button>
      <p className="text-sm text-gray-500">Block a date: <input type="date" min={today} aria-label="Date to block" className="field !w-auto !py-1 inline" value={day} onChange={e => setDay(e.target.value)} /> <LinkButton onClick={block}>Block</LinkButton></p>
      {blocked.length > 0 && <p className="w-full text-sm text-gray-700">No darshan booking on: {blocked.map(d => <span key={d} className="mr-4 whitespace-nowrap"><b>{formatDate(d)}</b> <LinkButton onClick={() => open(d)}>Open again</LinkButton></span>)}</p>}</div>
  );
}

export function DarshanView() {
  const tickets = useRecords('darshan'), [saved, save] = useSetting('slotcap'), capacity = saved ?? DARSHAN_CAPACITY;
  return (
    <>
      <CapacityCard key={capacity} capacity={capacity} onSave={n => { save(n); logAction(`Slot capacity → ${n}`); toast('Saved'); }} />
      <Table columns={['Ticket', 'Devotee', 'Date', 'Slot', 'Persons', 'Amount']} empty="No darshan tickets yet" rows={tickets.map(d => [d.id, <>{d.name}<Small>{d.mobile}</Small></>, formatDate(d.date), d.slot, d.persons, <>{rupee(d.amount)}<br /><PaymentCell kind="darshan" record={d} /></>])} />
    </>
  );
}
