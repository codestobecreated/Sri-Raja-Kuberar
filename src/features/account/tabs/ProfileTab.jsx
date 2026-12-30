import { useState } from 'react';
import { Button, FormError, Input, toast } from '@/components/ui';
import { NO_DETAILS, PasswordInput, PersonalFields, detailsError } from '@/features/login/fields';
import { messageOf } from '@/features/login/messages';
import { isValidMobile } from '@/lib/format';
import { account, saveData } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { LINK, TabHeading } from '../parts';

function Details({ user }) {
  const { tx } = useLanguage(), [f, setF] = useState({ ...NO_DETAILS, ...user }), [error, setError] = useState('');
  const change = (key, value) => { setF({ ...f, [key]: value }); setError(''); };
  function save(e) {
    e.preventDefault();
    const problem = !f.name.trim() ? 'name' : detailsError(f) || (isValidMobile(f.mobile) ? '' : 'mobile');
    setError(problem);
    if (problem) return;
    const { dob, gender, idProof, mobile } = f;
    saveData('user', { ...user, name: f.name.trim(), mobile: mobile.trim(), dob, gender, idProof, idLast4: idProof ? f.idLast4 : '' });
    toast(tx('Your details are saved', 'உங்கள் விவரங்கள் சேமிக்கப்பட்டன'));
  }
  return (
    <form onSubmit={save} noValidate className="card grid gap-4 p-5 md:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label={tx('Full name *', 'முழுப் பெயர் *')} autoComplete="name" maxLength={120} value={f.name} onChange={e => change('name', e.target.value)} />
        <Input label={tx('Mobile / WhatsApp for your bookings *', 'பதிவுகளுக்கான மொபைல் / WhatsApp *')} inputMode="tel" autoComplete="tel" value={f.mobile} onChange={e => change('mobile', e.target.value)} />
      </div>
      <PersonalFields f={f} change={change} />
      <FormError>{messageOf(error, tx)}</FormError>
      <div><Button type="submit">{tx('Save the details', 'விவரங்களைச் சேமி')}</Button></div>
    </form>
  );
}

/** One line of "how you log in"; its form opens in the same place. what: 'email' | 'password' */
function Credential({ user, what, title, value, open, onOpen, onClose }) {
  const { tx } = useLanguage(), [f, setF] = useState({ current: '', value: '' }), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const set = key => e => { setF({ ...f, [key]: e.target.value }); setError(''); };
  async function save(e) {
    e.preventDefault();
    let problem = !f.value ? what : user.hasPassword && !f.current ? 'current' : '';
    if (!problem) {
      setBusy(true);
      problem = await account('credentials', { current: f.current, [what]: f.value });
      setBusy(false);
    }
    setError(problem);
    if (problem) return;
    toast(what === 'email' ? tx('Your email address is saved', 'உங்கள் மின்னஞ்சல் சேமிக்கப்பட்டது') : tx('Your new password is saved', 'உங்கள் புதிய கடவுச்சொல் சேமிக்கப்பட்டது'));
    setF({ current: '', value: '' });
    onClose();
  }
  return (
    <div className="border-t border-sandal py-4">
      <div className="flex items-center justify-between gap-5"><div className="min-w-0"><h3 className="text-stone-700">{title}</h3><p className="text-lg font-bold text-temple-900 break-words">{value}</p></div>
        {!open && <button type="button" onClick={onOpen} aria-label={tx(`Change: ${title}`, `மாற்று: ${title}`)} className={`shrink-0 py-1 ${LINK}`}>{(what === 'email' ? user.email : user.hasPassword) ? tx('Change', 'மாற்று') : tx('Add', 'சேர்க்க')}</button>}</div>
      {open && (
        <form onSubmit={save} noValidate className="mt-4 grid gap-4 max-w-md">
          {what === 'email' ? <Input label={tx('New email address', 'புதிய மின்னஞ்சல்')} type="email" autoComplete="email" autoFocus maxLength={254} value={f.value} onChange={set('value')} />
            : <PasswordInput label={tx('New password, at least 8 characters', 'புதிய கடவுச்சொல், குறைந்தது 8 எழுத்துகள்')} autoComplete="new-password" autoFocus value={f.value} onChange={set('value')} />}
          {user.hasPassword && <PasswordInput label={tx('Your present password', 'இப்போதைய கடவுச்சொல்')} autoComplete="current-password" value={f.current} onChange={set('current')} />}
          <FormError>{messageOf(error, tx)}</FormError>
          <div className="flex flex-wrap gap-3"><Button type="submit" disabled={busy}>{busy ? tx('Saving…', 'சேமிக்கிறது…') : tx('Save', 'சேமி')}</Button><Button variant="outline" onClick={onClose}>{tx('Cancel', 'வேண்டாம்')}</Button></div>
        </form>
      )}
    </div>
  );
}

export function ProfileTab({ user }) {
  const { tx } = useLanguage(), [open, setOpen] = useState('');
  const line = (what, title, value) => <Credential key={`${what}${open === what}`} user={user} what={what} title={title} value={value} open={open === what} onOpen={() => setOpen(what)} onClose={() => setOpen('')} />;
  return (
    <div className="grid gap-12">
      <section><TabHeading text={tx('They are filled in for you when you book.', 'நீங்கள் பதிவு செய்யும்போது இவை தானாக நிரப்பப்படும்.')}>{tx('Your details', 'உங்கள் விவரங்கள்')}</TabHeading><Details user={user} /></section>
      <section>
        <TabHeading>{tx('How you log in', 'உள்நுழையும் விவரம்')}</TabHeading>
        <div className="card px-5 pt-1 md:px-7">
          <div className="py-4"><h3 className="text-stone-700">{tx('Mobile number', 'மொபைல் எண்')}</h3><p className="text-lg font-bold text-temple-900 tabular-nums">{user.login || user.mobile}</p><p className="text-stone-700">{tx('The temple office can change it for you.', 'இதை மாற்ற கோயில் அலுவலகத்தைக் கேளுங்கள்.')}</p></div>
          {line('email', tx('Email', 'மின்னஞ்சல்'), user.email || tx('Not added yet', 'இன்னும் சேர்க்கவில்லை'))}
          {line('password', tx('Password', 'கடவுச்சொல்'), user.hasPassword ? '••••••••' : tx('Not set yet', 'இன்னும் அமைக்கவில்லை'))}
        </div>
      </section>
    </div>
  );
}
