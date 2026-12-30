'use client';
import { useState } from 'react';
import { Table, toast } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { formatDate, rupee } from '@/lib/format';
import { STAGES, isWaiting } from '@/lib/stages';
import { logAction, updateRecord } from '../adminStore';
import { exportCsv } from '../exportCsv';
import { PaymentCell, Small, StageChip, ToolButton, Toolbar } from '../parts';

const matches = (b, text) => JSON.stringify([b.id, b.name, b.mobile, b.contact, b.members]).toLowerCase().includes(text.trim().toLowerCase());
const amountOf = b => (b.currency && b.currency !== 'INR' ? `${b.currency} ${b.amount}` : rupee(b.amount));

function StageSelect({ booking: b }) {
  function change(e) {
    const status = +e.target.value;
    updateRecord('bookings', b.id, { status });
    logAction(`${b.id} → ${STAGES[status]}`);
    toast('Status updated. Please tell the devotee on WhatsApp.');
  }
  return <select className="field !w-auto !py-1 text-xs" aria-label={`Stage of ${b.id}`} value={b.status || 0} onChange={change}>{STAGES.map((s, i) => <option key={s} value={i}>{s}</option>)}</select>;
}

export function BookingsView() {
  const bookings = useRecords('bookings'), [text, setText] = useState(''), [stage, setStage] = useState('');
  const shown = bookings.filter(b => (stage === '' || (b.status || 0) === +stage) && matches(b, text));
  const download = () => exportCsv('bookings', ['ID', 'Pooja', 'Date', 'Mobile', 'Amount', 'Paid', 'Status'], bookings.map(b => [b.id, b.name, b.date, b.mobile, b.amount, b.paid ? 'Yes' : 'No', b.cancelled ? 'Cancelled' : STAGES[b.status || 0]]));
  return (
    <>
      <Toolbar><input className="field max-w-xs !py-2" placeholder="Search ID / name / mobile" aria-label="Search bookings" value={text} onChange={e => setText(e.target.value)} /><select className="field max-w-[12rem] !py-2" aria-label="Status" value={stage} onChange={e => setStage(e.target.value)}><option value="">All status</option>{STAGES.map((s, i) => <option key={s} value={i}>{s}</option>)}</select><ToolButton icon="lucide:download" onClick={download}>Export CSV</ToolButton></Toolbar>
      <Table columns={['ID', 'Pooja / date', 'Devotees', 'Contact', 'Amount', 'Status', 'Update']} rows={shown.map(b => [
        <b key="id">{b.id}</b>, <>{b.name}<Small>{formatDate(b.date)} · {b.pkg}</Small></>, b.members.map((m, i) => <span key={i} className="block">{m.name}</span>), b.mobile,
        <>{amountOf(b)}{b.member && <Small>{b.member.plan} member, {b.member.off}% off</Small>}<br /><PaymentCell kind="bookings" record={b} /></>, b.cancelled ? '—' : isWaiting(b) ? <span key="w" className="chip bg-gold-100 text-gold-700">Requested</span> : <StageChip key="s" stage={b.status} />, <StageSelect key="u" booking={b} />,
      ])} />
    </>
  );
}
