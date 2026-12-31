import { useState } from 'react';
import { Button, FormError, Input, formValues, toast } from '@/components/ui';
import { isPan } from '@/lib/donations';
import { logAction, useSetting } from './adminStore';

/** Shown on donation receipts and in the policies; see lib/donations.js */
export function TrustDetails() {
  const [saved, save] = useSetting('trust'), [error, setError] = useState(''), t = saved || {};
  function submit(e) {
    const f = Object.fromEntries(Object.entries(formValues(e)).map(([k, v]) => [k, v.trim()]));
    f.pan = f.pan.toUpperCase();
    if (f.pan && !isPan(f.pan)) return setError('Check the PAN of the trust: 10 characters, like AAATT1234F.');
    if (f.approval && !f.pan) return setError('The 80G approval number needs the PAN of the trust as well.');
    setError('');
    save(f);
    logAction('Trust details updated');
    toast('Saved. The receipts and policies show it now.');
  }
  return (
    <form key={JSON.stringify(t)} onSubmit={submit} className="card p-6 mb-6">
      <h2 className="text-lg font-bold">Trust details</h2>
      <p className="mt-1 mb-4 text-sm text-gray-600">Copy these from the trust deed and the 80G approval order. Receipts mention 80G only when the approval number is entered here, so leave it empty if the trust has no approval that is still valid.</p>
      <div className="grid md:grid-cols-3 gap-4">
        <Input label="Registered name of the trust" name="name" defaultValue={t.name} /><Input label="PAN of the trust" name="pan" maxLength="10" className="uppercase" defaultValue={t.pan} /><Input label="80G approval number" name="approval" defaultValue={t.approval} />
        <Input label="80G valid until (as in the order)" name="validity" defaultValue={t.validity} /><Input label="Grievance officer: name" name="officer" defaultValue={t.officer} /><Input label="Grievance officer: position" name="position" defaultValue={t.position} />
      </div>
      <FormError>{error}</FormError>
      <Button type="submit" className="mt-4">Save trust details</Button>
    </form>
  );
}
