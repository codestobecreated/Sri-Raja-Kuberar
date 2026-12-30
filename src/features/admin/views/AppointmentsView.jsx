'use client';
import { useState } from 'react';
import { Button, Input, Table, toast } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { formatDate } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, updateRecord, useSetting } from '../adminStore';
import { LinkButton, Small } from '../parts';

function LimitCard({ limit, onSave }) {
  const { hospital } = useCatalog(), [value, setValue] = useState(limit);
  return (
    <div className="card p-5 flex flex-wrap items-end gap-3 mb-6"><Input label="Max appointments per day" type="number" min="1" max={hospital.slots.length} className="!w-32" value={value} onChange={e => setValue(e.target.value)} /><Button onClick={() => onSave(Math.max(1, +value))}>Save</Button>
      <p className="text-sm text-gray-500">Time slots: {hospital.slots.join(', ')} · closed on Sundays</p></div>
  );
}

export function AppointmentsView() {
  const { hospital, today } = useCatalog(), [saved, saveLimit] = useSetting('apptLimit'), limit = saved ?? hospital.maxPerDay;
  const appointments = useRecords('appointments').filter(a => a.date && a.time).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const perDay = Object.entries(appointments.filter(a => a.status !== 'cancelled' && a.date >= today).reduce((n, a) => ({ ...n, [a.date]: (n[a.date] || 0) + 1 }), {}));
  function cancel(a) {
    if (!window.confirm(`Cancel appointment ${a.id}? Its slot becomes free for others.`)) return;
    updateRecord('appointments', a.id, { status: 'cancelled' });
    logAction(`Appointment cancelled ${a.id}`);
    toast('Cancelled – the slot is free again');
  }
  return (
    <>
      <LimitCard key={limit} limit={limit} onSave={n => { saveLimit(n); logAction(`Appointment limit → ${n} per day`); toast('Saved'); }} />
      <div className="flex flex-wrap gap-2 mb-6">{perDay.length ? perDay.slice(0, 14).map(([day, n]) => <span key={day} className={`chip ${n >= limit ? 'bg-red-100 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>{formatDate(day, { day: 'numeric', month: 'short' })}: {n}/{limit}{n >= limit && ' · Full'}</span>) : <span className="text-sm text-gray-500">No upcoming appointments.</span>}</div>
      <Table columns={['ID', 'Date & time', 'Patient', 'Department', 'Mode', 'Status', '']} empty="No appointments yet" rows={appointments.map(a => {
        const cancelled = a.status === 'cancelled';
        return [a.id, <><b>{formatDate(a.date)}</b><br />{a.time}</>, <>{a.name}<Small>{a.mobile}{a.age && ` · ${a.age} yrs`}</Small></>, a.dept, a.mode,
          <span key="s" className={`chip ${cancelled ? 'bg-gray-200' : 'bg-emerald-100 text-emerald-700'}`}>{cancelled ? 'Cancelled' : 'Booked'}</span>, !cancelled && <LinkButton key="c" className="text-red-600" onClick={() => cancel(a)}>Cancel</LinkButton>];
      })} />
    </>
  );
}
