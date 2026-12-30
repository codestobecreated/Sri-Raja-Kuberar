'use client';
import { useRef, useState } from 'react';
import { EmptyState, FilterChips, PageHero, PoojaCard, StickyBar, showListTop } from '@/components/shared';
import { AppLink, Button, Input, Select } from '@/components/ui';
import { lowestPrice } from '@/lib/catalog';
import { rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const CATEGORIES = [
  ['', 'All poojas', 'அனைத்தும்'], ['pooja', 'Pooja & Homam', 'பூஜை & ஹோமம்'], ['aarti', 'Aarti', 'ஆரத்தி'],
  ['virtual', 'Virtual Seva', 'ஆன்லைன் சேவை'],
];
const DEITIES_TA = { Murugan: 'முருகன்', Durga: 'துர்கை', Kuberar: 'குபேரர்', Lakshmi: 'லட்சுமி', Navagraha: 'நவகிரகம்', Shiva: 'சிவன்' };
const PRICES = [500, 1000, 2000];
const NO_FILTERS = { category: '', text: '', temple: '', deity: '', from: '', maxPrice: '', sort: 'date' };
const SORT = { date: (a, b) => a.date.localeCompare(b.date), price: (a, b) => lowestPrice(a) - lowestPrice(b) };

const matches = (p, f) =>
  (!f.category || p.category === f.category) && (!f.temple || p.temple === f.temple) && (!f.deity || p.deity === f.deity)
  && (!f.from || (!p.closed && (p.daily || p.date >= f.from))) && (!f.maxPrice || lowestPrice(p) <= +f.maxPrice)
  && `${p.name}${p.name_ta}`.toLowerCase().includes(f.text.trim().toLowerCase());

export function PoojaListPage({ category = '', temple = '' }) {
  const { poojas, temples } = useCatalog(), { t, tx, name } = useLanguage();
  const [filters, setFilters] = useState({ ...NO_FILTERS, category, temple }), [more, setMore] = useState(false), top = useRef(null);
  // the bar stays on screen while the poojas scroll: a new choice shows its poojas from the first one
  const change = patch => { setFilters({ ...filters, ...patch }); showListTop(top); };
  const set = key => e => change({ [key]: e.target.value });
  const found = poojas.filter(p => matches(p, filters)).sort(SORT[filters.sort]);
  const open = found.filter(p => !p.closed), list = [...open, ...found.filter(p => p.closed)]; // no next date yet: last
  const hidden = ['temple', 'deity', 'from', 'maxPrice'].filter(key => filters[key]).length; // set in the part that is folded on phones
  const changed = hidden > 0 || filters.text || filters.category;
  const reset = () => change({ ...NO_FILTERS, sort: filters.sort });
  return (
    <>
      <PageHero title={t('poojas')} crumbs={[[t('poojas')]]} subtitle={tx(
        'Performed at the temple in your name and gothram. The video comes on WhatsApp, and prasadam to your home.',
        'உங்கள் பெயர், கோத்திரத்தில் கோவிலில் செய்யப்படும் பூஜைகள். வீடியோ WhatsApp-இல், பிரசாதம் உங்கள் வீட்டிற்கு.')} />
      <StickyBar anchor={top}>
        <div className="pt-5 pb-4">
          <div className="flex items-center justify-between gap-4">
            <FilterChips className="min-w-0" options={CATEGORIES.map(([v, en, ta]) => [v, tx(en, ta)])} value={filters.category} onChange={c => change({ category: c })} />
            {changed && <button type="button" onClick={reset} className="hidden lg:block shrink-0 py-2 text-sm font-semibold text-temple-700 underline underline-offset-4">{tx('Clear filters', 'வடிகட்டலை நீக்கு')}</button>}
          </div>
        <div className="mt-3.5 grid grid-cols-[1fr_auto] lg:grid-cols-[1.5fr_1.5fr_1fr_1fr_1fr_1fr] gap-3 items-end">
          <Input type="search" label={tx('Search', 'தேடுங்கள்')} placeholder={tx('Pooja name', 'பூஜை பெயர்')} value={filters.text} onChange={set('text')} />
          <Button variant="outline" className="lg:hidden text-sm !px-5" aria-expanded={more} aria-controls="pooja-filters" onClick={() => setMore(!more)}>{tx('Filter', 'வடிகட்டு')}{hidden > 0 && ` (${hidden})`}</Button>
          <div id="pooja-filters" className={`${more ? 'grid' : 'hidden'} lg:contents col-span-2 grid-cols-2 gap-3`}>
            <Select label={tx('Temple', 'கோவில்')} wrapClassName="col-span-2 lg:col-span-1 min-w-0" value={filters.temple} onChange={set('temple')}><option value="">{tx('All temples', 'அனைத்து கோவில்கள்')}</option>{temples.map(x => <option key={x.id} value={x.id}>{name(x)}</option>)}</Select>
            <Select label={tx('Deity', 'தெய்வம்')} wrapClassName="min-w-0" value={filters.deity} onChange={set('deity')}><option value="">{tx('All deities', 'அனைத்தும்')}</option>{[...new Set(poojas.map(p => p.deity))].map(d => <option key={d} value={d}>{tx(d, DEITIES_TA[d] || d)}</option>)}</Select>
            <Input label={tx('Date from', 'தேதி முதல்')} wrapClassName="min-w-0" type="date" value={filters.from} onChange={set('from')} />
            <Select label={tx('Price', 'விலை')} wrapClassName="min-w-0" value={filters.maxPrice} onChange={set('maxPrice')}><option value="">{tx('Any price', 'எந்த விலையும்')}</option>{PRICES.map(n => <option key={n} value={n}>{tx(`Up to ${rupee(n)}`, `${rupee(n)} வரை`)}</option>)}</Select>
            <Select label={tx('Sort by', 'வரிசை')} wrapClassName="min-w-0" value={filters.sort} onChange={set('sort')}><option value="date">{tx('Nearest date', 'அருகில் உள்ள தேதி')}</option><option value="price">{tx('Lowest price', 'குறைந்த விலை')}</option></Select>
            <div className="lg:hidden col-span-2 flex gap-3 pt-1">
              {changed && <Button variant="outline" className="flex-1 text-sm" onClick={reset}>{tx('Clear filters', 'நீக்கு')}</Button>}
              <Button className="flex-1 text-sm" onClick={() => setMore(false)}>{tx(`Show ${list.length} ${list.length === 1 ? 'pooja' : 'poojas'}`, `${list.length} பூஜைகளைக் காட்டு`)}</Button>
            </div>
          </div>
        </div>
        </div>
      </StickyBar>
      <section className="max-w-7xl mx-auto px-4 pt-2 pb-16">
        <div className="py-3 mb-2 flex flex-wrap justify-between gap-x-6 gap-y-1 text-base text-stone-700">
          <p aria-live="polite">{tx(`${open.length} ${open.length === 1 ? 'pooja' : 'poojas'} open for booking`, `${open.length} பூஜைகளுக்கு பதிவு நடக்கிறது`)}</p>
          <p>{tx('Coming to the temple?', 'கோவிலுக்கு வருகிறீர்களா?')} <AppLink href="/darshan" className="font-semibold text-temple-700 underline underline-offset-4">{tx('Book Special Darshan', 'சிறப்பு தரிசனம் பதிவு')}</AppLink></p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map(p => <PoojaCard key={p.id} pooja={p} />)}
          {!list.length && <EmptyState className="col-span-full px-6 py-14" title={tx('No pooja matches these filters', 'இதற்கு ஏற்ற பூஜை இல்லை')} text={tx('Try another date or price, or see every pooja.', 'வேறு தேதி அல்லது விலையைப் பாருங்கள்.')}><Button variant="outline" onClick={reset}>{tx('Show all poojas', 'அனைத்து பூஜைகளும்')}</Button></EmptyState>}
        </div>
      </section>
    </>
  );
}
