'use client';
import { Stars } from '@/components/shared';
import { Button, Icon } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, useSetting } from '../adminStore';

const STATE_CLASS = { approved: 'bg-green-100 text-green-700', hidden: 'bg-gray-200' };

export function ReviewsView() {
  const catalog = useCatalog(), [saved, save] = useSetting('reviews');
  const reviews = saved || catalog.reviews.map(r => ({ ...r, state: 'approved', reply: '' }));
  const change = (i, patch) => save(reviews.map((r, n) => (n === i ? { ...r, ...patch } : r)));
  const moderate = (i, state) => { change(i, { state }); logAction(`Review by ${reviews[i].name} → ${state}`); };
  const reply = i => { const text = window.prompt('Reply from temple:'); if (text) change(i, { reply: text }); };
  if (!reviews.length) return <div className="card p-10 text-center text-gray-500">No reviews yet.</div>;
  return (
    <div className="space-y-4">{reviews.map((r, i) => (
      <div key={i} className="card p-5"><div className="flex flex-wrap justify-between gap-2"><div><b>{r.name}</b> <Stars rating={r.rating} /><p className="text-xs text-gray-500">{r.pooja} · <Icon name="lucide:check" /> verified booking</p></div><span className={`chip ${STATE_CLASS[r.state] || 'bg-gold-100 text-gold-700'}`}>{r.state}</span></div>
        <p className="text-sm mt-2">{r.text}</p>{r.reply && <p className="text-sm mt-2 bg-temple-50 rounded-lg p-2">↳ <b>Temple:</b> {r.reply}</p>}
        <div className="flex gap-2 mt-3">{[['Approve', () => moderate(i, 'approved')], ['Hide', () => moderate(i, 'hidden')], ['Reply', () => reply(i)]].map(([label, onClick]) => <Button key={label} variant="outline" className="text-xs !py-1" onClick={onClick}>{label}</Button>)}</div></div>
    ))}</div>
  );
}
