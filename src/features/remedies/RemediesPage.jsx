'use client';
import { useRef, useState } from 'react';
import { PageHero } from '@/components/shared';
import { PictureIcon } from '@/components/ui';
import { NAKSHATRAS, NAKSHATRAS_EN } from '@/data/astrology';
import { useStored } from '@/hooks/useStore';
import { setLocal } from '@/lib/store/local';
import { useLanguage } from '@/providers/LanguageProvider';
import { BirthForm } from './BirthForm';
import { StarDetails, StarPoojas } from './StarDetails';

const TABS = { know: ['Yes, I know it', 'தெரியும்'], find: ['No, find it', 'தெரியாது, கண்டுபிடி'] };

function StarList({ star, onChoose }) {
  const { tx } = useLanguage();
  return (
    <div role="group" aria-label={tx('Nakshatra', 'நட்சத்திரம்')} className="grid grid-cols-2 sm:grid-cols-3 gap-2">
      {NAKSHATRAS.map((ta, i) => (
        <button key={ta} type="button" aria-pressed={i === star} onClick={() => onChoose({ star: i })} className={`min-h-[3rem] rounded-xl border px-3 py-1.5 text-left font-bold leading-tight transition ${i === star ? 'bg-temple-700 border-temple-700 text-white' : 'bg-white border-sandal text-temple-900 hover:border-gold-400'}`}>{tx(NAKSHATRAS_EN[i], ta)}{tx(<span className={`block text-sm font-normal ${i === star ? 'text-gold-100' : 'text-stone-600'}`}>{ta}</span>, null)}</button>
      ))}
    </div>
  );
}

/**
 * One question at the left, its answer at the right; nothing scrolls. On phones the answer takes the place of the question,
 * and "Change" brings the question back.
 */
export function RemediesPage() {
  const { t, tx } = useLanguage(), top = useRef(null), answer = useRef(null);
  // the star is remembered in this browser, the panchangam uses it too; padam and rasi only until the page is left
  const star = useStored('myNak', ''), [birth, setBirth] = useState(null), [tab, setTab] = useState('know'), [asking, setAsking] = useState(false);
  const chosen = star !== '', showAnswer = chosen && !asking; // on phones; wide screens always show both
  function choose(found) {
    setBirth(found);
    setLocal('myNak', found.star);
    setAsking(false);
    if (window.matchMedia('(min-width: 1024px)').matches) return;
    requestAnimationFrame(() => { // the pressed button is gone now: go on at the answer, which begins where the question did
      if (top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ behavior: 'instant' });
      answer.current?.focus({ preventScroll: true });
    });
  }
  return (
    <>
      <PageHero title={tx('Nakshatra Remedies', 'நட்சத்திர பரிகாரம்')} subtitle={tx('The deity, the days and the poojas for your birth star.', 'உங்கள் ஜன்ம நட்சத்திரத்திற்கான தெய்வம், நாட்கள், பூஜைகள்.')} crumbs={[[t('panchangam'), '/panchangam'], [tx('Remedies', 'பரிகாரம்')]]} />
      <section ref={top} className="max-w-7xl mx-auto px-4 py-8 md:py-14 grid lg:grid-cols-12 gap-5 lg:gap-10 items-start scroll-mt-[4.5rem]">
        <div className={`lg:col-span-5 min-w-0 ${showAnswer ? 'hidden lg:block' : ''}`}>
          <h2 id="question" className="text-2xl font-bold leading-snug text-temple-900">{tx('Do you know your birth star?', 'உங்கள் நட்சத்திரம் தெரியுமா?')}</h2>
          <div role="group" aria-labelledby="question" className="mt-3 mb-5 grid grid-cols-2 gap-2">{Object.entries(TABS).map(([key, label]) => <button key={key} type="button" aria-pressed={key === tab} onClick={() => setTab(key)} className={`min-h-[2.75rem] px-3 py-1.5 rounded-full border font-semibold leading-tight transition ${key === tab ? 'bg-temple-700 text-white border-temple-700' : 'bg-white border-temple-200 text-temple-900 hover:border-gold-400'}`}>{tx(...label)}</button>)}</div>
          {tab === 'know' ? <StarList star={star} onChoose={choose} /> : <BirthForm onFound={choose} />}
        </div>
        <div ref={answer} tabIndex={-1} aria-live="polite" className={`lg:col-span-7 min-w-0 outline-none ${showAnswer ? '' : 'hidden lg:block'}`}>
          {chosen ? <StarDetails birth={birth?.star === star ? birth : { star }} onChange={() => setAsking(true)} /> : (
            <div className="rounded-card border-2 border-dashed border-gold-300 px-6 py-16 text-center"><PictureIcon name="remedies" className="w-20 h-20 mx-auto" /><p className="mt-4 text-xl font-bold text-temple-900">{tx('Choose your star', 'நட்சத்திரத்தைத் தேர்ந்தெடுங்கள்')}</p><p className="mt-1 text-stone-700">{tx('Its deity, next days and poojas appear here.', 'அதற்கான தெய்வம், நாட்கள், பூஜைகள் இங்கே தெரியும்.')}</p></div>
          )}
        </div>
      </section>
      {chosen && <div className={showAnswer ? '' : 'hidden lg:block'}><StarPoojas star={star} /></div>}
    </>
  );
}
