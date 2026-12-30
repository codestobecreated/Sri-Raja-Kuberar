'use client';
import { useState } from 'react';
import { PageHero } from '@/components/shared';
import { Button, Icon, toast } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { useMantraPlayer } from './useMantraPlayer';

const TIMES = [1, 3, 11, 108];

function Mantra({ mantra: m, playing, onPlay, onStop }) {
  const { tx, name, lang } = useLanguage(), roman = lang !== 'ta' && m.roman;
  return (
    <article className={`border-t border-sandal py-8 md:py-10 grid md:grid-cols-12 gap-x-10 gap-y-5 items-start transition ${playing ? 'bg-gold-50 -mx-4 px-4 lg:-mx-8 lg:px-8' : ''}`}>
      <div className="md:col-span-4">
        <h2 className="text-2xl font-bold leading-snug text-temple-900 text-balance">{name(m, 'name', 'name_ta')}</h2>
        {m.deity && <p className="font-semibold text-gold-700">{name(m, 'deity', 'deity_ta')}</p>}
        <div className="mt-4 flex items-center gap-4">
          <Button variant={playing ? 'outline' : 'gold'} className="!px-7" onClick={playing ? onStop : onPlay} aria-label={`${playing ? tx('Stop', 'நிறுத்து') : tx('Listen', 'கேளுங்கள்')}: ${name(m, 'name', 'name_ta')}`}>{playing ? <span aria-hidden="true" className="w-3 h-3 rounded-sm bg-current" /> : <Icon name="lucide:play" />} {playing ? tx('Stop', 'நிறுத்து') : tx('Listen', 'கேளுங்கள்')}</Button>
          {playing?.times > 1 && <b role="status" className="text-lg tabular-nums text-temple-800">{playing.round} / {playing.times}</b>}
        </div>
      </div>
      <div className="md:col-span-8 min-w-0">
        <p lang="ta" className="text-[1.35rem] md:text-[1.75rem] font-semibold !leading-[1.6] whitespace-pre-line text-temple-900">{m.text_ta || m.text}</p>
        {roman && <p className="mt-3 text-lg leading-relaxed whitespace-pre-line text-stone-700">{roman}</p>}
        <p className="mt-4 text-stone-700"><b className="text-temple-900">{tx('Meaning: ', 'பொருள்: ')}</b>{name(m, 'meaning', 'ta') || m.ta}</p>
      </div>
    </article>
  );
}

export function MantrasPage() {
  const { mantras } = useCatalog(), { t, tx } = useLanguage(), { playing, play, stop } = useMantraPlayer(), [times, setTimes] = useState(1);
  function listen(mantra) {
    if (!play(mantra, times)) toast(tx('This device has no voice to read mantras. Please read along below.', 'இந்தக் கருவியில் மந்திரம் படிக்கும் குரல் இல்லை. கீழே பார்த்துப் படியுங்கள்.'), { ms: 5000 });
  }
  return (
    <>
      <PageHero title={tx('Mantras and Slokas', 'மந்திரங்கள், ஸ்லோகங்கள்')} subtitle={tx('Listen, read along and know the meaning.', 'கேளுங்கள், கூடவே சொல்லுங்கள், பொருளை அறியுங்கள்.')} crumbs={[[t('panchangam'), '/panchangam'], [tx('Mantras', 'மந்திரங்கள்')]]} />
      <section className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="pb-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <p id="times" className="text-lg font-bold text-temple-900">{tx('How many times?', 'எத்தனை முறை கேட்க வேண்டும்?')}</p>
          <div role="group" aria-labelledby="times" className="flex gap-2">{TIMES.map(n => <button key={n} type="button" aria-pressed={n === times} disabled={!!playing} onClick={() => setTimes(n)} className={`h-11 min-w-[3.25rem] px-4 rounded-full border font-bold tabular-nums transition disabled:opacity-60 ${n === times ? 'bg-temple-700 text-white border-temple-700' : 'bg-white border-temple-200 text-temple-900 hover:border-gold-400'}`}>{n}</button>)}</div>
        </div>
        <div className="border-b border-sandal">{mantras.map(m => <Mantra key={m.name} mantra={m} playing={playing?.name === m.name ? playing : null} onPlay={() => listen(m)} onStop={stop} />)}</div>
        {mantras.some(m => !m.audio) && <p className="mt-6 text-[15px] text-stone-600 max-w-4xl">{tx("Mantras without a recording are read by your device's voice. Learn the exact pronunciation from a priest.", 'ஒலிப்பதிவு இல்லாத மந்திரங்களை உங்கள் கருவியின் குரல் படிக்கும். சரியான உச்சரிப்பை அர்ச்சகரிடம் கற்றுக்கொள்ளுங்கள்.')}</p>}
      </section>
      <section className="bg-[#f8ecd6]"><div className="max-w-7xl mx-auto px-4 py-10 md:py-12 flex flex-wrap items-center justify-between gap-5">
        <div><h2 className="text-2xl md:text-3xl font-bold leading-snug text-temple-900">{tx('Chant 108 times yourself', 'நீங்களே 108 முறை ஜபியுங்கள்')}</h2><p className="mt-1 text-lg text-stone-700">{tx('The japa counter keeps count for you.', 'ஜப எண்ணிக்கையை நாங்கள் எண்ணிக் காட்டுகிறோம்.')}</p></div>
        <Button href="/dhyana#japam" className="text-lg">{tx('Open the japa counter', 'ஜபம் தொடங்கு')}</Button>
      </div></section>
    </>
  );
}
