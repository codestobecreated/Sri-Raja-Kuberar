'use client';
import { Button, Input, Table, formValues } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { logAction, useSetting } from '../adminStore';

const DEFAULTS = [{ code: 'PRADOSHAM10', off: 10, uses: 142, until: '2026-12-31', on: true }, { code: 'FIRST15', off: 15, uses: 388, until: '2027-03-31', on: true }];

export function CouponsView() {
  const [saved, save] = useSetting('coupons'), coupons = saved || DEFAULTS;
  function create(e) {
    const form = e.currentTarget, f = formValues(e), code = f.code.trim().toUpperCase();
    save([...coupons, { code, off: +f.off, until: f.until, uses: 0, on: true }]);
    logAction(`Coupon created ${code}`);
    form.reset();
  }
  const toggle = i => save(coupons.map((c, n) => (n === i ? { ...c, on: !c.on } : c)));
  return (
    <>
      <form onSubmit={create} className="card p-5 grid md:grid-cols-4 gap-3 items-end mb-6"><Input label="Code" name="code" className="uppercase" required /><Input label="% off" name="off" type="number" min="1" max="90" required /><Input label="Valid until" name="until" type="date" required /><Button type="submit">Create coupon</Button></form>
      <Table columns={['Code', 'Discount', 'Used', 'Valid until', 'Status']} rows={coupons.map((c, i) => [<b key="c" className="tracking-wider">{c.code}</b>, `${c.off}%`, c.uses, formatDate(c.until), <button key="s" type="button" onClick={() => toggle(i)} className={`chip ${c.on ? 'bg-green-100 text-green-700' : 'bg-gray-200'}`}>{c.on ? 'Active' : 'Disabled'}</button>])} />
    </>
  );
}
