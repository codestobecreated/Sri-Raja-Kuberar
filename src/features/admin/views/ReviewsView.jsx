'use client';
import { useEffect, useState } from 'react';
import { Stars } from '@/components/shared';
import { Button, Textarea, toast } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { allReviews, changeReview } from '@/lib/store/sync';
import { logAction } from '../adminStore';

const STATES = { waiting: ['To read', 'bg-gold-100 text-gold-700'], approved: ['On the website', 'bg-green-100 text-green-700'], hidden: ['Hidden', 'bg-gray-200 text-gray-700'] };
const KINDS = { orders: 'Order', darshan: 'Special Darshan' };

function Review({ review: r, onChange }) {
  const [reply, setReply] = useState(null), [busy, setBusy] = useState(false);
  async function change(patch, what) {
    setBusy(true);
    const saved = await changeReview(r.id, patch);
    setBusy(false);
    if (!saved) return toast('Not saved. Please try again.');
    logAction(`Review by ${r.name} (${r.ref}): ${what}`);
    setReply(null);
    onChange(saved);
  }
  const [label, color] = STATES[r.state], small = 'text-sm !py-1.5';
  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><b>{r.name}</b>{r.city && `, ${r.city}`} <Stars rating={r.rating} /><p className="text-sm text-gray-600">{r.title || KINDS[r.kind]}, {r.ref}, written {formatDate(r.date)}</p></div>
        <span className={`chip ${color}`}>{label}</span>
      </div>
      <p className="mt-3 whitespace-pre-line break-words">{r.text}</p>
      {r.reply && reply === null && <p className="mt-3 rounded-lg bg-temple-50 p-3 whitespace-pre-line break-words"><b>Temple:</b> {r.reply}</p>}
      {reply !== null && <div className="mt-3"><Textarea label="Reply of the temple, shown below the review" rows="3" maxLength="1000" value={reply} onChange={e => setReply(e.target.value)} /></div>}
      <div className="flex flex-wrap gap-2 mt-4">
        {reply !== null ? <><Button disabled={busy} className={small} onClick={() => change({ reply }, reply.trim() ? 'reply saved' : 'reply removed')}>Save reply</Button><Button variant="outline" className={small} onClick={() => setReply(null)}>Cancel</Button></> : <>
          {r.state !== 'approved' && <Button disabled={busy} className={small} onClick={() => change({ state: 'approved' }, 'approved')}>Show on website</Button>}
          {r.state !== 'hidden' && <Button disabled={busy} variant="outline" className={small} onClick={() => change({ state: 'hidden' }, 'hidden')}>Hide</Button>}
          <Button variant="outline" className={small} onClick={() => setReply(r.reply)}>{r.reply ? 'Change reply' : 'Reply'}</Button></>}
      </div>
    </article>
  );
}

export function ReviewsView() {
  const [reviews, setReviews] = useState(undefined), [filter, setFilter] = useState('');
  useEffect(() => { allReviews().then(setReviews); }, []);
  if (reviews === undefined) return <p role="status">Loading the reviews…</p>;
  if (!reviews) return <div className="card p-10 text-center text-gray-600">The reviews could not be loaded. Log in with a staff number, then open this page again.</div>;
  if (!reviews.length) return <div className="card p-10 text-center text-gray-600">No reviews yet. Devotees can write one when their paid pooja, darshan or order is finished.</div>;
  const count = state => reviews.filter(r => r.state === state).length, list = filter ? reviews.filter(r => r.state === filter) : reviews;
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-4">{[['', `All (${reviews.length})`], ...Object.entries(STATES).map(([id, [label]]) => [id, `${label} (${count(id)})`])].map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`chip !px-4 !py-2 border ${filter === id ? 'bg-temple-700 text-white border-temple-700' : 'bg-white border-sandal'}`}>{label}</button>)}</div>
      <p className="mb-4 text-sm text-gray-600">A change is on the website within a minute.</p>
      {list.length ? <div className="space-y-4">{list.map(r => <Review key={r.id} review={r} onChange={saved => setReviews(all => all.map(x => (x.id === saved.id ? saved : x)))} />)}</div> : <p className="card p-8 text-center text-gray-600">Nothing here.</p>}
    </>
  );
}
