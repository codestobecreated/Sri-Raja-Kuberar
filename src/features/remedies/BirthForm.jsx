import { useState } from 'react';
import { Button, FormError, Input } from '@/components/ui';
import { NAKSHATRAS, NAKSHATRAS_EN } from '@/data/astrology';
import { birthStar, starsOfDate } from '@/lib/panchang';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** Finds the birth star from date and time. onFound({ star, padam, rasi }); without a time only { star } */
export function BirthForm({ onFound }) {
  const { today } = useCatalog(), { tx } = useLanguage(), [born, setBorn] = useState(''), [time, setTime] = useState('');
  const [error, setError] = useState(''), [stars, setStars] = useState(null); // stars: the day had two, the devotee chooses
  const change = set => e => { set(e.target.value); setError(''); setStars(null); };
  function find(e) {
    e.preventDefault();
    setStars(null);
    if (!born || born > today || born < '1900-01-01') return setError(tx('Enter the date of birth.', 'பிறந்த தேதியை எழுதவும்.'));
    if (time) return onFound(birthStar(born, time));
    const found = starsOfDate(born);
    if (found.length === 1) onFound({ star: found[0].star }); else setStars(found);
  }
  const when = (s, i) => (s.until && i ? tx(`born between ${stars[i - 1].until} and ${s.until}`, `${stars[i - 1].until} முதல் ${s.until} வரை பிறந்தவர்`) : s.until ? tx(`born before ${s.until}`, `${s.until}-க்கு முன் பிறந்தவர்`) : tx(`born after ${stars[i - 1].until}`, `${stars[i - 1].until}-க்குப் பின் பிறந்தவர்`));
  return (
    <form onSubmit={find} noValidate className="card p-5 md:p-7 grid gap-4">
      <p className="text-stone-700">{tx('We find it from the date and time of birth.', 'பிறந்த தேதி, நேரத்திலிருந்து கண்டறியலாம்.')}</p>
      <Input label={tx('Date of birth *', 'பிறந்த தேதி *')} type="date" min="1900-01-01" max={today} value={born} onChange={change(setBorn)} />
      <div><Input label={tx('Time of birth', 'பிறந்த நேரம்')} type="time" value={time} onChange={change(setTime)} aria-describedby="time-help" /><p id="time-help" className="mt-1.5 text-sm text-stone-600">{tx('Leave it empty if you do not know it. For births in India.', 'தெரியாவிட்டால் காலியாக விடவும். இந்தியாவில் பிறந்தவர்களுக்கு.')}</p></div>
      <div><FormError>{error}</FormError><Button type="submit" className="w-full mt-1 text-lg">{tx('Find my star', 'நட்சத்திரத்தைக் காட்டு')}</Button></div>
      {stars && (
        <div role="status" className="border-t border-sandal pt-4">
          <p className="text-stone-700">{tx('The nakshatra changed on that day. Which one is yours?', 'அன்று நட்சத்திரம் மாறியுள்ளது. உங்களுடையது எது?')}</p>
          <div className="mt-3 grid gap-2">{stars.map((s, i) => <button key={s.star} type="button" onClick={() => onFound({ star: s.star })} className="rounded-xl border-2 border-sandal bg-white hover:border-gold-400 px-4 py-2.5 text-left transition"><b className="text-temple-900">{tx(NAKSHATRAS_EN, NAKSHATRAS)[s.star]}</b> <span className="text-stone-600">{when(s, i)}</span></button>)}</div>
        </div>
      )}
    </form>
  );
}
