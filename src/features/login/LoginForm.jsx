import { useState } from 'react';
import { AppLink, Button, Checkbox, FormError, Input, toast } from '@/components/ui';
import { showLogin } from '@/lib/loginPopup';
import { account } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { ForgotPassword } from './ForgotPassword';
import { LINK, LoginFrame } from './LoginFrame';
import { PasswordInput } from './fields';
import { messageOf } from './messages';

export function LoginForm() {
  const { tx } = useLanguage(), [f, setF] = useState({ login: '', password: '', remember: true });
  const [forgot, setForgot] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const change = (key, value) => { setF({ ...f, [key]: value }); setError(''); };

  async function submit(e) {
    e.preventDefault();
    let problem = !f.login.trim() ? 'login' : !f.password ? 'password' : '';
    if (!problem) {
      setBusy(true);
      problem = await account('login', f);
      setBusy(false);
    }
    setError(problem);
    if (!problem) toast(tx('Vanakkam, you are logged in', 'வணக்கம், உள்நுழைந்துவிட்டீர்கள்'), { icon: 'mdi:hands-pray' });
  }

  if (forgot) return <ForgotPassword login={f.login} onBack={() => { setForgot(false); setError(''); }} />;
  return (
    <LoginFrame title={tx('Welcome back', 'மீண்டும் வருக')} text={tx('Log in to your account', 'உங்கள் கணக்கில் உள்நுழையுங்கள்')}>
      <form onSubmit={submit} noValidate className="grid gap-4">
        <Input label={tx('Mobile number or email', 'மொபைல் எண் அல்லது மின்னஞ்சல்')} autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={254} value={f.login} onChange={e => change('login', e.target.value)} />
        <PasswordInput label={tx('Password', 'கடவுச்சொல்')} autoComplete="current-password" value={f.password} onChange={e => change('password', e.target.value)} />
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <Checkbox className="!text-[15px]" checked={f.remember} onChange={e => change('remember', e.target.checked)}>{tx('Remember me', 'என்னை நினைவில் வை')}</Checkbox>
          <button type="button" onClick={() => setForgot(true)} className={LINK}>{tx('Forgot password?', 'கடவுச்சொல் மறந்துவிட்டதா?')}</button>
        </div>
        <FormError>{error && <>{messageOf(error, tx)} {error === 'staff' && <AppLink href="/admin" className="font-bold underline">{tx('Admin page', 'நிர்வாகப் பக்கம்')}</AppLink>}</>}</FormError>
        <Button type="submit" disabled={busy} className="w-full text-lg">{busy ? tx('Logging in…', 'உள்நுழைகிறது…') : tx('Log in', 'உள்நுழை')}</Button>
      </form>
      <p className="mt-6 text-center text-lg text-stone-800">{tx('No account yet?', 'கணக்கு இல்லையா?')} <button type="button" onClick={() => showLogin('signup')} className={LINK}>{tx('Create one', 'புதிய கணக்கு தொடங்க')}</button></p>
      <p className="mt-6 border-t border-sandal pt-5 text-center text-stone-700">{tx('You can book a pooja without an account too.', 'கணக்கு இல்லாமலும் பூஜை பதிவு செய்யலாம்.')} <AppLink href="/poojas" className={LINK}>{tx('See the poojas', 'பூஜைகளைப் பார்க்க')}</AppLink></p>
    </LoginFrame>
  );
}
