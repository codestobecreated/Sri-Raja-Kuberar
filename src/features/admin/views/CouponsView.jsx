'use client';
import { Button, Input, Table, formValues } from '@/components/ui';
import { DEFAULT_COUPONS } from '@/data/coupons';
import { useRecords } from '@/hooks/useStore';
import { formatDate } from '@/lib/format';
import { todayIso } from '@/lib/time';
import { logAction, useSetting } from '../adminStore';
import { Small } from '../parts';

export function CouponsView() {
  const [saved, save] = useSetting('coupons'), coupons = saved || DEFAULT_COUPONS, bookings = useRecords('bookings'), today = todayIso();
  const usedIn = code => bookings.filter(b => b.paid && b.coupon === code).length;
  function create(e) {
    const form = e.currentTarget, f = formValues(e), code = f.code.trim().toUpperCase();
    save([...coupons.filter(c => c.code !== code), { code, off: +f.off, until: f.until, on: true }]);
    logAction(`Coupon created ${code}`);
    form.reset();
  }
  const toggle = i => save(coupons.map((c, n) => (n === i ? { ...c, on: !c.on } : c)));
  return (
    <>
      <form onSubmit={create} className="card p-5 grid md:grid-cols-4 gap-3 items-end mb-6"><Input label="Code" name="code" className="uppercase" required /><Input label="% off" name="off" type="number" min="1" max="90" required /><Input label="Valid until" name="until" type="date" required /><Button type="submit">Create coupon</Button></form>
      <Table columns={['Code', 'Discount', 'Paid bookings', 'Valid until', 'Status']} rows={coupons.map((c, i) => [<b key="c" className="tracking-wider">{c.code}</b>, `${c.off}%`, usedIn(c.code), <>{formatDate(c.until)}{c.until < today && <Small>Ended</Small>}</>, <button key="s" type="button" onClick={() => toggle(i)} className={`chip ${c.on ? 'bg-green-100 text-green-700' : 'bg-gray-200'}`}>{c.on ? 'Active' : 'Disabled'}</button>])} />
    </>
  );
}
