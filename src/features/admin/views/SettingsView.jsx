'use client';
import { Button, Input, Select, Table, formValues, toast } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { logAction, useSetting } from '../adminStore';
import { TrustDetails } from '../TrustDetails';

const DEFAULTS = { gateway: 'Razorpay', intl: 'Stripe', delivery: 99, freeAbove: 999, langs: 'English, Tamil', gst: 0 };
const options = list => list.map(x => <option key={x}>{x}</option>);

export function SettingsView() {
  const [saved, save] = useSetting('settings'), s = saved || DEFAULTS, log = useRecords('adm_log');
  return (
    <>
      <TrustDetails />
      <form key={JSON.stringify(s)} onSubmit={e => { save(formValues(e)); logAction('Settings updated'); toast('Settings saved'); }} className="card p-6 grid md:grid-cols-3 gap-4">
        <Select label="Payment gateway (INR)" name="gateway" defaultValue={s.gateway}>{options(['Razorpay', 'PayU', 'Cashfree'])}</Select><Select label="International gateway" name="intl" defaultValue={s.intl}>{options(['Stripe', 'Razorpay International'])}</Select><Input label="GST rate %" name="gst" type="number" defaultValue={s.gst} />
        <Input label="Prasadam delivery charge (₹)" name="delivery" type="number" defaultValue={s.delivery} /><Input label="Free shipping above (₹)" name="freeAbove" type="number" defaultValue={s.freeAbove} /><div><Input label="Languages" name="langs" defaultValue={s.langs} /><p className="text-[11px] text-gray-500">Next: Telugu, Kannada, Hindi</p></div>
        <Button type="submit" className="md:col-span-3">Save settings</Button></form>
      <h2 className="font-bold mt-8 mb-3">Activity log (audit trail)</h2>
      <Table columns={['Time', 'User', 'Action']} empty="No activity yet" rows={log.map(l => [l.at, l.by, l.msg])} />
    </>
  );
}
