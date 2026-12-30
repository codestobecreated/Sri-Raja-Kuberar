import { useState } from 'react';
import { GothramSelect, NakshatraSelect, RasiSelect } from '@/components/shared';
import { Button, FormError, Input } from '@/components/ui';
import { NAKSHATRAS, NAKSHATRAS_EN, RASIS, RASIS_EN } from '@/data/astrology';
import { useRecords } from '@/hooks/useStore';
import { saveData } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { SavedList } from '../parts';

function MemberForm({ value, onSave, onCancel }) {
  const { tx } = useLanguage(), [f, setF] = useState({ name: '', nak: '', rasi: '', goth: '', ...value }), [error, setError] = useState('');
  const set = key => e => { setF({ ...f, [key]: e.target.value }); setError(''); };
  function submit(e) {
    e.preventDefault();
    if (!f.name.trim()) return setError(tx('Enter the name.', 'பெயரை எழுதவும்.'));
    if (!f.nak) return setError(tx('Choose the birth star.', 'நட்சத்திரத்தைத் தேர்வு செய்யவும்.'));
    onSave({ ...f, name: f.name.trim() });
  }
  return (
    <form onSubmit={submit} noValidate className="card !border-gold-400 p-5 md:p-7">
      <h3 className="text-xl font-bold text-temple-900">{value ? tx('Change the details', 'விவரங்களை மாற்ற') : tx('Add a family member', 'குடும்பத்தினரைச் சேர்க்க')}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Input label={tx('Name *', 'பெயர் *')} autoFocus maxLength={80} value={f.name} onChange={set('name')} />
        <NakshatraSelect label={tx('Birth star (nakshatra) *', 'நட்சத்திரம் *')} value={f.nak} onChange={set('nak')} />
        <RasiSelect label={tx('Rasi', 'ராசி')} value={f.rasi} onChange={set('rasi')} />
        <GothramSelect label={tx('Gothram', 'கோத்திரம்')} value={f.goth || undefined} onChange={set('goth')} />
      </div>
      <FormError>{error}</FormError>
      <div className="mt-5 flex flex-wrap gap-3"><Button type="submit">{tx('Save', 'சேமி')}</Button><Button variant="outline" onClick={onCancel}>{tx('Cancel', 'வேண்டாம்')}</Button></div>
    </form>
  );
}

export function FamilyTab() {
  const { tx } = useLanguage(), family = useRecords('family');
  const both = (tamil, english, v) => tx(english[tamil.indexOf(v)] || v, v); // saved in Tamil, for the sankalpam
  return (
    <SavedList list={family} onChange={list => saveData('family', list)} form={MemberForm} nameOf={m => m.name}
      title={tx('Your family', 'உங்கள் குடும்பம்')} text={tx('Saved once, you can fill these names into every booking.', 'ஒருமுறை சேமித்தால், ஒவ்வொரு பதிவிலும் இந்தப் பெயர்களை நிரப்பலாம்.')}
      add={tx('Add a person', 'ஒருவரைச் சேர்க்க')} empty={tx('Nobody is saved yet. Add the names and birth stars the priest reads in the sankalpam.', 'இன்னும் யாரும் சேமிக்கப்படவில்லை. சங்கல்பத்தில் சொல்லும் பெயர்களையும் நட்சத்திரங்களையும் சேர்க்கவும்.')}
      card={m => <><h3 className="text-lg font-bold leading-snug text-temple-900 break-words">{m.name}</h3><p className="text-stone-700">{[m.nak && both(NAKSHATRAS, NAKSHATRAS_EN, m.nak), m.rasi && both(RASIS, RASIS_EN, m.rasi)].filter(Boolean).join(', ')}</p>{m.goth && <p className="text-stone-700">{m.goth}</p>}</>} />
  );
}
