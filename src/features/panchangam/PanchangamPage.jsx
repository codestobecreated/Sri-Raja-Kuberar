'use client';
import { useRef, useState } from 'react';
import { PageHero, StickyBar, showListTop } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { useHash } from '@/hooks/useBrowser';
import { addDays } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { DayView } from './DayView';
import { MuhurthamView } from './MuhurthamView';
import { GowriView, HoraiView } from './SlotsView';
import { TharabalamView } from './TharabalamView';

const TABS = {
  today: { label: ['Day', 'நாள்காட்டி'], View: DayView },
  horai: { label: ['Horai', 'ஓரை'], View: HoraiView },
  gowri: { label: ['Gowri', 'கௌரி'], View: GowriView },
  thara: { label: ['Tharabalam', 'தாராபலம்'], View: TharabalamView },
  muhurtham: { label: ['Muhurtham', 'முகூர்த்தம்'], View: MuhurthamView, allDays: true },
};
const ARROW = 'w-11 h-11 shrink-0 rounded-full border border-temple-200 bg-white text-2xl leading-none text-temple-700 hover:bg-gold-50';

export function PanchangamPage({ date = null }) {
  const { today } = useCatalog(), { t, tx } = useLanguage(), hash = useHash(), top = useRef(null);
  const [picked, setPicked] = useState(date), day = picked || today;
  const tab = Object.hasOwn(TABS, hash) ? hash : 'today', { View, allDays } = TABS[tab];
  function choose(key) {
    window.history.replaceState(null, '', `#${key}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    showListTop(top);
  }
  return (
    <>
      <PageHero title={tx('Panchangam', 'பஞ்சாங்கம்')} subtitle={tx('Thithi, nakshatra and the good hours of any day, for Chennai.', 'எந்த நாளின் திதி, நட்சத்திரம், நல்ல நேரம் அனைத்தும், சென்னை நேரப்படி.')} crumbs={[[t('panchangam')]]} />
      <StickyBar anchor={top}>
        <div className="py-3 flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-3">
          <nav aria-label={tx('Panchangam', 'பஞ்சாங்கம்')} className="-mx-4 px-4 lg:mx-0 lg:px-0 flex gap-2 overflow-x-auto no-scrollbar">
            {Object.entries(TABS).map(([key, { label }]) => <button key={key} type="button" aria-pressed={key === tab} onClick={() => choose(key)} className={`shrink-0 h-11 px-4 md:px-5 rounded-full border font-semibold whitespace-nowrap transition ${key === tab ? 'bg-temple-700 text-white border-temple-700' : 'bg-white border-temple-200 text-temple-900 hover:border-gold-400'}`}>{tx(...label)}</button>)}
          </nav>
          {!allDays && (
            <div className="flex items-center gap-2">
              <button type="button" className={ARROW} aria-label={tx('Previous day', 'முந்தைய நாள்')} onClick={() => setPicked(addDays(day, -1))}>‹</button>
              <input type="date" value={day} onChange={e => { if (e.target.value) setPicked(e.target.value); }} className="field flex-1 lg:flex-none lg:!w-44 min-w-0 text-center font-semibold" aria-label={tx('Date', 'தேதி')} />
              <button type="button" className={ARROW} aria-label={tx('Next day', 'அடுத்த நாள்')} onClick={() => setPicked(addDays(day, 1))}>›</button>
              <button type="button" disabled={day === today} onClick={() => setPicked(null)} className="h-11 px-3 font-semibold text-temple-700 underline underline-offset-4 disabled:no-underline disabled:text-stone-500">{tx('Today', 'இன்று')}</button>
            </div>
          )}
        </div>
      </StickyBar>
      <section className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <View day={day} />
        <p className="mt-12 pt-5 border-t border-sandal text-[15px] text-stone-600 max-w-4xl">{tx('Thithi, nakshatra, sunrise and sunset are calculated for Chennai (Thirukanitham); a Vakya almanac can differ. Horai, Gowri, Rahu kalam, Yamagandam and Kuligai count from 6:00 AM. ', 'திதி, நட்சத்திரம், சூரிய உதயம், அஸ்தமனம் சென்னைக்குத் திருக்கணித முறையில் கணிக்கப்பட்டவை; வாக்கியப் பஞ்சாங்கத்தில் சற்று மாறலாம். ஓரை, கௌரி, ராகு காலம், எமகண்டம், குளிகை காலை 6:00 மணியிலிருந்து கணக்கிடப்படும். ')}<AppLink href="/contact" className="font-semibold text-temple-700 underline underline-offset-4">{tx('Questions? Contact the temple', 'சந்தேகமா? கோவிலைத் தொடர்பு கொள்ளுங்கள்')}</AppLink></p>
      </section>
    </>
  );
}
