'use client';
import { Button, Icon, toast } from '@/components/ui';
import { rupee } from '@/lib/format';
import { DELIVERED, STAGES, VIDEO_SENT } from '@/lib/stages';
import { paidUntilAfter } from '@/lib/plans';
import { useCatalog } from '@/providers/CatalogProvider';
import { logAction, updateRecord } from '../adminStore';

export const Kpi = ({ label, value, icon, className = 'bg-white' }) => <div className={`card p-5 ${className}`}><div className="flex justify-between"><p className="text-sm text-gray-500">{label}</p><span className="text-xl"><Icon name={icon} /></span></div><b className="text-3xl text-temple-900 block mt-2">{value}</b></div>;
export const Toolbar = ({ children }) => <div className="flex flex-wrap gap-2 items-center mb-4 no-print">{children}</div>;
export const ToolButton = ({ icon, children, ...props }) => <Button variant="outline" className="text-sm !py-2" {...props}>{icon && <Icon name={icon} />} {children}</Button>;
export const Small = ({ children }) => <span className="block text-xs text-gray-500">{children}</span>;
export const LinkButton = ({ className = 'text-temple-700', ...props }) => <button type="button" className={`font-semibold ${className}`} {...props} />;
export const StageChip = ({ stage = 0 }) => <span className={`chip ${stage >= DELIVERED ? 'bg-green-100 text-green-700' : stage >= VIDEO_SENT ? 'bg-blue-100 text-blue-700' : 'bg-gold-100 text-gold-700'}`}>{STAGES[stage]}</span>;

const REFUND = { pending: ['Refund started', 'bg-gold-100 text-gold-700'], processed: ['Refunded', 'bg-blue-100 text-blue-700'], failed: ['Refund FAILED', 'bg-red-50 text-red-700'] };
const Refunds = ({ list = [] }) => list.map(x => <span key={x.id} title={x.id} className={`chip mt-1 ${REFUND[x.state][1]}`}>{REFUND[x.state][0]} {rupee(x.amount)}</span>);

/** Requests come in unpaid. Staff mark them paid after the money is received, or cancel them to free the seat. */
export function PaymentCell({ kind, record: r }) {
  const { today } = useCatalog();
  if (r.paymentId) return <><span className="chip bg-green-100 text-green-700">Paid online</span><Small>{r.paymentId}</Small><Refunds list={r.refunds} />{r.cancelled && !r.fullyRefunded && <span className="chip bg-red-50 text-red-700">Cancelled – refund in Razorpay</span>}</>;
  if (r.cancelled) return <span className="chip bg-gray-200">Cancelled</span>;
  function save(patch, text) {
    updateRecord(kind, r.id, patch);
    logAction(`${r.id}: ${text}`);
    toast('Saved. Please tell the devotee on WhatsApp.');
  }
  const togglePaid = () => save({ paid: !r.paid, ...(kind === 'subs' && { active: !r.paid }), ...(['subs', 'members'].includes(kind) && { paidUntil: r.paid ? undefined : paidUntilAfter(kind, { per: r.per }, today) }) }, r.paid ? 'marked not paid' : 'marked paid');
  const cancel = () => { if (window.confirm(`Cancel request ${r.id}? Its seat becomes free for others.`)) save({ cancelled: true }, 'cancelled'); };
  return (
    <>
      <span className={`chip ${r.paid ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-700'}`}>{r.paid ? 'Paid' : 'Not paid'}</span>
      <div className="flex gap-3 mt-1.5 text-xs"><LinkButton className="text-temple-700 underline" onClick={togglePaid}>{r.paid ? 'Undo' : 'Mark paid'}</LinkButton>{!r.paid && <LinkButton className="text-red-700 underline" onClick={cancel}>Cancel</LinkButton>}</div>
    </>
  );
}
