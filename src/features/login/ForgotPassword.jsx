import { useEffect, useRef, useState } from 'react';
import { WhatsAppButton } from '@/components/shared';
import { Button, FormError, Input, toast } from '@/components/ui';
import { account } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { LINK, LoginFrame } from './LoginFrame';
import { PasswordInput } from './fields';
import { messageOf } from './messages';

const AskOffice = () => {
  const { tx } = useLanguage();
  return <WhatsAppButton text="Vanakkam, I have forgotten the password of my account on the temple website. My name and mobile number:" className="w-full">{tx('Ask the temple office', 'கோயில் அலுவலகத்தில் கேட்க')}</WhatsAppButton>;
};

/** A code by email, then a new password. Without mail (or without an email address in the account) the temple office helps. */
export function ForgotPassword({ login: typed, onBack }) {
  const { lang, tx } = useLanguage(), [f, setF] = useState({ login: typed, code: '', password: '' }), form = useRef(null);
  const [step, setStep] = useState('ask'), [busy, setBusy] = useState(false), [error, setError] = useState(''); // step: ask, code, office
  const set = key => e => { setF({ ...f, [key]: e.target.value }); setError(''); };
  useEffect(() => { form.current?.querySelector('input').focus({ preventScroll: true }); }, [step]);

  async function run(what, data, done) {
    setBusy(true);
    const problem = await account(what, data);
    setBusy(false);
    setError(problem);
    if (!problem) done();
  }
  function ask(e) {
    e?.preventDefault();
    if (!f.login.trim()) return setError('login');
    return run('forgot', { login: f.login, lang }, () => { setStep('code'); if (step === 'code') toast(tx('Asked for a new code', 'புதிய குறியீடு கேட்கப்பட்டது')); });
  }
  function save(e) {
    e.preventDefault();
    if (!f.code.trim()) return setError('code');
    return f.password ? run('reset', f, () => toast(tx('New password saved, you are logged in', 'புதிய கடவுச்சொல் சேமிக்கப்பட்டது, உள்நுழைந்துவிட்டீர்கள்'))) : setError('password');
  }
  const back = <p className="mt-6 text-center"><button type="button" onClick={onBack} className={LINK}>{tx('Back to login', 'உள்நுழைவுக்குத் திரும்ப')}</button></p>;

  if (error === 'mail') return (
    <LoginFrame title={tx('Forgot your password?', 'கடவுச்சொல் மறந்துவிட்டதா?')} text={tx('A code cannot be sent by email right now. The temple office will help you on WhatsApp.', 'இப்போது மின்னஞ்சலில் குறியீடு அனுப்ப முடியாது. கோயில் அலுவலகம் WhatsApp-இல் உதவும்.')}><AskOffice />{back}</LoginFrame>
  );
  if (step === 'ask') return (
    <LoginFrame title={tx('Forgot your password?', 'கடவுச்சொல் மறந்துவிட்டதா?')} text={tx('We send a code to the email address of your account.', 'உங்கள் கணக்கின் மின்னஞ்சலுக்கு ஒரு குறியீடு அனுப்புவோம்.')}>
      <form ref={form} onSubmit={ask} noValidate className="grid gap-4">
        <Input label={tx('Mobile number or email', 'மொபைல் எண் அல்லது மின்னஞ்சல்')} autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={254} value={f.login} onChange={set('login')} />
        <FormError>{messageOf(error, tx)}</FormError>
        <Button type="submit" disabled={busy} className="w-full text-lg">{busy ? tx('Sending…', 'அனுப்புகிறது…') : tx('Send the code', 'குறியீட்டை அனுப்பு')}</Button>
      </form>{back}
    </LoginFrame>
  );
  return (
    <LoginFrame title={tx('Choose a new password', 'புதிய கடவுச்சொல்')} text={tx('If this account has an email address, a 6-digit code is on its way to it. Look in the spam folder too.', 'இந்தக் கணக்கில் மின்னஞ்சல் இருந்தால், அதற்கு 6 இலக்கக் குறியீடு வரும். Spam பகுதியிலும் பாருங்கள்.')}>
      <form ref={form} onSubmit={save} noValidate className="grid gap-4">
        <Input label={tx('Code from the email', 'மின்னஞ்சலில் வந்த குறியீடு')} inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="tabular-nums" value={f.code} onChange={set('code')} />
        <PasswordInput label={tx('New password, at least 8 characters', 'புதிய கடவுச்சொல், குறைந்தது 8 எழுத்துகள்')} autoComplete="new-password" value={f.password} onChange={set('password')} />
        <FormError>{messageOf(error, tx)}</FormError>
        <Button type="submit" disabled={busy} className="w-full text-lg">{busy ? tx('Saving…', 'சேமிக்கிறது…') : tx('Save and log in', 'சேமித்து உள்நுழை')}</Button>
      </form>
      <p className="mt-6 border-t border-sandal pt-5 mb-3 text-stone-700">{tx('No mail?', 'மின்னஞ்சல் வரவில்லையா?')} <button type="button" disabled={busy} onClick={() => ask()} className={LINK}>{tx('Send a new code', 'புதிய குறியீடு அனுப்பு')}</button></p>
      <AskOffice />{back}
    </LoginFrame>
  );
}
