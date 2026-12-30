import { useState } from 'react';
import { AppLink, Button, FormError, Input, toast } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { isValidMobile } from '@/lib/format';
import { showLogin } from '@/lib/loginPopup';
import { account } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { LINK, LoginFrame } from './LoginFrame';
import { NO_DETAILS, PasswordInput, PersonalFields, detailsError } from './fields';
import { messageOf } from './messages';

export function SignUpForm() {
  const { tx } = useLanguage(), [f, setF] = useState({ name: '', mobile: '', email: '', password: '', again: '', ...NO_DETAILS });
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const here = useRecords('bookings').length + useRecords('orders').length;
  const change = (key, value) => { setF({ ...f, [key]: value }); setError(''); }, set = key => e => change(key, e.target.value);

  async function submit(e) {
    e.preventDefault();
    let problem = !f.name.trim() ? 'name' : detailsError(f) || (!isValidMobile(f.mobile) ? 'mobile' : !f.password ? 'password' : f.password !== f.again ? 'different' : '');
    if (!problem) {
      setBusy(true);
      const { again: _, ...data } = f;
      problem = await account('signup', data);
      setBusy(false);
    }
    setError(problem);
    if (!problem) toast(tx('Vanakkam, your account is ready', 'வணக்கம், உங்கள் கணக்கு தயார்'), { icon: 'mdi:hands-pray' });
  }
  return (
    <LoginFrame title={tx('Create an account', 'புதிய கணக்கு')} text={tx('Book poojas and buy our Creations without typing your details every time.', 'ஒவ்வொரு முறையும் விவரங்களை எழுதாமல் பூஜை பதிவு செய்யுங்கள், பொருட்கள் வாங்குங்கள்.')}>
      {here > 0 && <p className="mb-5 rounded-card border border-gold-200 bg-gold-50 p-4 text-stone-800">{tx('The bookings and orders made on this device will be in your account.', 'இந்தச் சாதனத்தில் செய்த பதிவுகளும் ஆர்டர்களும் உங்கள் கணக்கில் சேரும்.')}</p>}
      <form onSubmit={submit} noValidate className="grid gap-4">
        <Input label={tx('Full name *', 'முழுப் பெயர் *')} autoComplete="name" maxLength={120} value={f.name} onChange={set('name')} />
        <PersonalFields f={f} change={change} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label={tx('Mobile number *', 'மொபைல் எண் *')} inputMode="tel" autoComplete="tel" value={f.mobile} onChange={set('mobile')} />
          <Input label={tx('Email (optional)', 'மின்னஞ்சல் (விரும்பினால்)')} type="email" autoComplete="email" maxLength={254} value={f.email} onChange={set('email')} />
          <p className="-mt-2 text-[15px] text-stone-600 sm:col-span-2">{tx('If you forget your password, we send a code to your email.', 'கடவுச்சொல் மறந்தால், உங்கள் மின்னஞ்சலுக்குத்தான் குறியீடு அனுப்புவோம்.')}</p>
          <PasswordInput label={tx('Password, at least 8 characters *', 'கடவுச்சொல், குறைந்தது 8 எழுத்துகள் *')} autoComplete="new-password" value={f.password} onChange={set('password')} />
          <PasswordInput label={tx('Password once more *', 'கடவுச்சொல் மீண்டும் ஒருமுறை *')} autoComplete="new-password" value={f.again} onChange={set('again')} />
        </div>
        <FormError>{messageOf(error, tx)}</FormError>
        <Button type="submit" disabled={busy} className="w-full text-lg">{busy ? tx('Creating your account…', 'கணக்கு உருவாகிறது…') : tx('Sign up', 'கணக்கு தொடங்கு')}</Button>
      </form>
      <p className="mt-4 text-[15px] text-stone-600">{tx('By signing up you agree to our ', 'கணக்கு தொடங்குவதன் மூலம் எங்கள் ')}<AppLink href="/policy?p=terms" target="_blank" className="underline underline-offset-4">{tx('terms', 'விதிமுறைகளையும்')}</AppLink>{tx(' and ', ' ')}<AppLink href="/policy?p=privacy" target="_blank" className="underline underline-offset-4">{tx('privacy policy', 'தனியுரிமைக் கொள்கையையும்')}</AppLink>{tx('.', ' ஏற்கிறீர்கள்.')}</p>
      <p className="mt-6 text-center text-lg text-stone-800">{tx('Already have an account?', 'ஏற்கெனவே கணக்கு உள்ளதா?')} <button type="button" onClick={() => showLogin()} className={LINK}>{tx('Log in', 'உள்நுழை')}</button></p>
    </LoginFrame>
  );
}
