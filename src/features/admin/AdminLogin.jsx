'use client';
import { useState } from 'react';
import { AppLink, Button, Input, TempleImage, toast } from '@/components/ui';
import { IMG } from '@/data/images';
import { saveData, sendOtp, verifyOtp } from '@/lib/store/sync';
import { logAction } from './adminStore';

export function AdminLogin() {
  const [mobile, setMobile] = useState(''), [code, setCode] = useState(''), [sent, setSent] = useState(false), [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const res = sent ? await verifyOtp(code) : await sendOtp(mobile);
    setBusy(false);
    if (sent) {
      if (!res) return toast('Incorrect OTP');
      saveData('adm_session', { mobile, at: Date.now() });
      return logAction('Admin login');
    }
    if (res.error) return toast(res.error, { ms: 5000 });
    if (res.demoCode) toast(`Test OTP: ${res.demoCode}`, { ms: 8000 });
    setSent(true);
  }
  return (
    <main className="min-h-screen grid place-items-center kolam-bg px-4">
      <form onSubmit={submit} className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl">
        <div className="text-center"><TempleImage src={IMG.logoFull} alt="" className="w-28 h-auto mx-auto" /><h1 className="font-display text-2xl text-temple-900 mt-3">Admin Panel</h1><p className="text-sm text-gray-500">Secure login with OTP</p></div>
        <Input label="Staff mobile number" wrapClassName="mt-6" inputMode="tel" autoComplete="tel" required readOnly={sent} placeholder="98765 43210" value={mobile} onChange={e => setMobile(e.target.value)} />
        {sent && <Input label="OTP" wrapClassName="mt-3" className="text-center tracking-[.5em] font-bold" maxLength={6} inputMode="numeric" autoComplete="one-time-code" autoFocus required value={code} onChange={e => setCode(e.target.value)} />}
        <Button type="submit" className="w-full mt-5" disabled={busy}>{sent ? 'Verify & login' : 'Send OTP'}</Button>
        <AppLink href="/" className="block text-center text-xs text-gray-500 mt-4">← Back to website</AppLink>
      </form>
    </main>
  );
}
