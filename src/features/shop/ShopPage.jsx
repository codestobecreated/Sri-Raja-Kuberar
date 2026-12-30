'use client';
import { useRef, useState } from 'react';
import { FilterChips, PageHero, ProductCard, StickyBar, showListTop } from '@/components/shared';
import { AppLink, PictureIcon } from '@/components/ui';
import { BRAND, CATEGORIES_TA } from '@/data/shop';
import { useHash } from '@/hooks/useBrowser';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const LINK = 'whitespace-nowrap font-semibold text-temple-700 underline underline-offset-4';

const GROUP_PICTURES = { siddha: 'hospital', spiritual: 'dhyana' }; // a group added in the admin panel gets the shop's bag

function GroupTab({ group, count, selected, onClick }) {
  const { tx, name } = useLanguage();
  return (
    <button type="button" aria-pressed={selected} onClick={onClick}
      className={`flex items-center gap-2.5 sm:gap-4 rounded-card border-2 p-2 sm:p-2.5 text-left transition ${selected ? 'border-gold-400 bg-temple-700 text-white shadow-soft' : 'border-sandal bg-white text-temple-900 hover:border-gold-300 hover:bg-gold-50'}`}>
      <span className={`shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-xl grid place-items-center ${selected ? 'bg-ivory' : 'bg-gold-50'}`}><PictureIcon name={GROUP_PICTURES[group.id] || 'shop'} className="w-9 h-9 sm:w-12 sm:h-12" /></span>
      <span className="min-w-0"><b className={`block leading-tight ${tx('text-[15px] sm:text-xl', 'text-[13px] sm:text-lg')}`}>{name(group, 'name', 'ta')}</b>
        <span className={`hidden sm:block text-sm ${selected ? 'text-gold-200' : 'text-stone-600'}`}>{tx(`${count} products`, `${count} பொருட்கள்`)}</span></span>
    </button>
  );
}

/** What to know before buying from a group */
function GroupNote({ group }) {
  const { tx } = useLanguage();
  if (group === 'siddha') return <>{tx(`Made by ${BRAND.name}. Take Siddha medicines as directed by a qualified Siddha physician. `, 'விரல்லி ஹெர்பல்ஸ் பார்மா தயாரிப்பு. சித்த மருந்துகளைத் தகுதி பெற்ற சித்த மருத்துவரின் ஆலோசனைப்படி எடுத்துக்கொள்ளவும். ')}<AppLink href="/hospital" className={LINK}>{tx('Ask our doctors', 'எங்கள் மருத்துவர்களைக் கேளுங்கள்')}</AppLink></>;
  if (group === 'spiritual') return <>{tx('Booked a yagam? The rudraksha mala and thiruneer are sent to you free, you need not order them here. ', 'யாகம் பதிவு செய்திருந்தால் ருத்ராட்ச மாலை, திருநீறு இலவசமாக அனுப்பப்படும்; இங்கு வாங்கத் தேவையில்லை. ')}<AppLink href="/poojas?cat=pooja" className={LINK}>{tx('See yagams', 'யாகங்களைப் பார்க்க')}</AppLink></>;
  return null;
}

export function ShopPage() {
  const { products, productGroups } = useCatalog(), { t, tx } = useLanguage(), hash = useHash(), top = useRef(null);
  const group = productGroups.some(g => g.id === hash) ? hash : productGroups[0]?.id;
  const [category, setCategory] = useState({ group: null, name: '' });
  const inGroup = products.filter(p => p.group === group);
  const chosen = category.group === group ? category.name : ''; // another group starts with "All"
  function chooseGroup(id) {
    window.history.replaceState(null, '', `#${id}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    showListTop(top);
  }
  return (
    <>
      <PageHero title={tx('Creations', 'படைப்புகள்')} crumbs={[[t('shop')]]} subtitle={tx(
        `Siddha and herbal products from ${BRAND.name}, and spiritual items blessed at the temple.`,
        'விரல்லி ஹெர்பல்ஸ் பார்மாவின் சித்த மூலிகை தயாரிப்புகள், கோவிலில் பூஜித்த ஆன்மீகப் பொருட்கள்.')} />
      <StickyBar anchor={top}>
        <div className="pt-3 grid grid-cols-2 gap-2.5 sm:gap-4 lg:max-w-3xl">
          {productGroups.map(g => <GroupTab key={g.id} group={g} selected={g.id === group} count={products.filter(p => p.group === g.id).length} onClick={() => chooseGroup(g.id)} />)}
        </div>
        <FilterChips className="py-3" options={[['', tx('All', 'அனைத்தும்')], ...[...new Set(inGroup.map(p => p.cat))].map(c => [c, tx(c, CATEGORIES_TA[c] || c)])]} value={chosen} onChange={c => { setCategory({ group, name: c }); showListTop(top); }} />
      </StickyBar>
      <section className="max-w-7xl mx-auto px-4 pt-6 pb-16">
        <p className="mb-6 max-w-3xl text-stone-700"><GroupNote group={group} /></p>
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">{inGroup.filter(p => !chosen || p.cat === chosen).map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </>
  );
}
