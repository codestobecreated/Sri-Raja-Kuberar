import { useState } from 'react';
import { Dropdown, Field, Input } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** Password with a button that shows what was typed */
export function PasswordInput({ label, className, ...props }) {
  const { tx } = useLanguage(), [shown, setShown] = useState(false);
  return (
    <Field label={label} className={className}>{id => (
      <div className="relative">
        <input id={id} type={shown ? 'text' : 'password'} className="field !pr-20" maxLength={128} {...props} />
        <button type="button" onClick={() => setShown(!shown)} aria-pressed={shown} aria-label={tx('Show the password', 'கடவுச்சொல்லைக் காட்டு')} className="absolute inset-y-0 right-0 px-4 text-sm font-bold text-temple-700">{shown ? tx('Hide', 'மறை') : tx('Show', 'காட்டு')}</button>
      </div>)}
    </Field>
  );
}

const GENDERS = [['Male', 'ஆண்'], ['Female', 'பெண்'], ['Other', 'மற்றவர்']];
const ID_PROOFS = [['Aadhaar', 'ஆதார்'], ['Voter ID', 'வாக்காளர் அட்டை'], ['Passport', 'பாஸ்போர்ட்']];
export const NO_DETAILS = { dob: '', gender: '', idProof: '', idLast4: '' };

/** Date of birth, gender and photo ID: nobody has to give them. f: { dob, gender, idProof, idLast4 }; change(key, value) */
export function PersonalFields({ f, change }) {
  const { today } = useCatalog(), { tx } = useLanguage(), choices = list => list.map(([en, ta]) => [en, tx(en, ta)]);
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label={tx('Date of birth (optional)', 'பிறந்த தேதி (விரும்பினால்)')} type="date" min="1900-01-01" max={today} autoComplete="bday" value={f.dob} onChange={e => change('dob', e.target.value)} />
        <Dropdown label={tx('Gender (optional)', 'பாலினம் (விரும்பினால்)')} value={f.gender} onChange={v => change('gender', v)} options={[['', tx('Choose', 'தேர்வு செய்க')], ...choices(GENDERS)]} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Dropdown className={f.idProof ? '' : 'sm:col-span-2'} label={tx('Photo ID proof (optional)', 'அடையாள அட்டை (விரும்பினால்)')} value={f.idProof} onChange={v => change('idProof', v)} options={[['', tx('Choose', 'தேர்வு செய்க')], ...choices(ID_PROOFS)]} />
        {f.idProof && <Input label={tx('Last 4 characters of its number', 'அதன் எண்ணின் கடைசி 4 எழுத்துகள்')} maxLength={4} autoComplete="off" value={f.idLast4} onChange={e => change('idLast4', e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} />}
        {f.idProof && <p className="-mt-2 text-[15px] text-stone-600 sm:col-span-2">{tx('For your safety we never ask for the full number.', 'உங்கள் பாதுகாப்பிற்காக முழு எண்ணை நாங்கள் கேட்பதில்லை.')}</p>}
      </div>
    </>
  );
}

export const detailsError = f => (f.idProof && f.idLast4.length !== 4 ? 'id' : '');
