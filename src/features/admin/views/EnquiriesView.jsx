'use client';
import { useEffect, useState } from 'react';
import { AppLink, Button, toast } from '@/components/ui';
import { digitsOf, formatMomentWithTime } from '@/lib/format';
import { changeEnquiry, staffEnquiries } from '@/lib/store/sync';
import { exportCsv } from '../exportCsv';
import { ToolButton, Toolbar } from '../parts';
import { StaffList } from '../staffCatalog';

const waNumber = mobile => { const n = digitsOf(mobile); return n.length === 10 ? `91${n}` : n; };

function Enquiry({ enquiry: m, onChange }) {
  const [busy, setBusy] = useState(false);
  async function mark() {
    setBusy(true);
    const saved = await changeEnquiry(m.id, !m.answered);
    setBusy(false);
    if (!saved) return toast('Not saved. Please try again.');
    onChange(saved);
  }
  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-2"><div><b>{m.name || 'No name'}</b><p className="text-sm text-gray-600">{m.subject && `${m.subject}, `}{formatMomentWithTime(m.created)}</p></div><span className={`chip ${m.answered ? 'bg-green-100 text-green-700' : 'bg-gold-100 text-gold-700'}`}>{m.answered ? 'Answered' : 'To answer'}</span></div>
      <p className="mt-3 whitespace-pre-line break-words">{m.message}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        {m.mobile && <><AppLink href={`tel:${m.mobile}`} className="text-temple-700 underline">{m.mobile}</AppLink><AppLink href={`https://wa.me/${waNumber(m.mobile)}`} target="_blank" className="text-temple-700 underline">WhatsApp</AppLink></>}
        {m.email && <AppLink href={`mailto:${m.email}`} className="text-temple-700 underline break-all">{m.email}</AppLink>}
        <Button variant="outline" className="text-sm !py-1.5" disabled={busy} onClick={mark}>{m.answered ? 'Not answered yet' : 'Mark answered'}</Button>
      </div>
    </article>
  );
}

/** Messages from the contact page */
export function EnquiriesView() {
  const [data, setData] = useState(undefined);
  useEffect(() => { staffEnquiries().then(setData); }, []);
  const list = data?.enquiries || [], waiting = list.filter(m => !m.answered);
  const onChange = saved => setData({ ...data, enquiries: list.map(m => (m.id === saved.id ? saved : m)) });
  return (
    <StaffList list={data}>
      <Toolbar><b>{waiting.length} to answer</b>{data?.newsletter.length > 0 && <ToolButton icon="lucide:download" onClick={() => exportCsv('newsletter', ['Email', 'Since'], data.newsletter.map(s => [s.email, s.since.slice(0, 10)]))}>Newsletter addresses ({data.newsletter.length})</ToolButton>}</Toolbar>
      {list.length ? <div className="space-y-4">{[...waiting, ...list.filter(m => m.answered)].map(m => <Enquiry key={m.id} enquiry={m} onChange={onChange} />)}</div> : <p className="card p-10 text-center text-gray-600">No enquiries yet. Messages from the Contact page come here.</p>}
    </StaffList>
  );
}
