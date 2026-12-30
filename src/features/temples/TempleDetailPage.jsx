'use client';
import { PageHero, PoojaCard, SectionHeading } from '@/components/shared';
import { AppLink, TempleImage } from '@/components/ui';
import { isPlaceholder } from '@/data/images';
import { TemplePhotos } from '@/features/about/TemplePhotos';
import { byId } from '@/lib/catalog';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { TempleFacts } from './TempleFacts';

/** Once their real photos are in the backend */
function Priests({ priests }) {
  const { tx } = useLanguage();
  if (!priests.length) return null;
  return (
    <section className="bg-[#f8ecd6]"><div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      <SectionHeading title={['Our priests', 'எங்கள் அர்ச்சகர்கள்']} />
      <ul className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">{priests.map(p => (
        <li key={p.name} className="flex items-center gap-5"><TempleImage src={p.img} alt="" className="w-24 h-24 shrink-0 rounded-card object-cover bg-sandal" />
          <div><b className="text-xl leading-snug text-temple-900">{p.name}</b><p className="text-stone-700">{p.spec}</p><p className="text-stone-700">{tx(`${p.exp} years of experience`, `${p.exp} ஆண்டு அனுபவம்`)}</p></div></li>))}</ul>
    </div></section>
  );
}

export function TempleDetailPage({ id }) {
  const { temples, priests, poojas, openPoojas, articles } = useCatalog(), { tx, name } = useLanguage();
  const temple = byId(temples, id) || temples[0], isMain = temple.id === temples[0].id, article = isMain && byId(articles, 'sthala-puranam');
  const here = [...openPoojas, ...poojas.filter(p => p.closed)].filter(p => p.temple === temple.id);
  return (
    <>
      <PageHero title={name(temple)} subtitle={name(temple, 'city', 'city_ta')} crumbs={[[tx('Temples', 'கோயில்கள்'), '/temples'], [name(temple)]]} />
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-14 grid lg:grid-cols-[minmax(0,1fr)_25rem] gap-8 lg:gap-12 items-start">
        <div className="min-w-0">
          <TempleImage src={temple.img} alt={name(temple)} loading="eager" className="w-full aspect-video object-cover rounded-card bg-sandal" />
          <h2 className={`mt-8 font-bold text-temple-900 ${tx('text-2xl md:text-3xl leading-tight', 'text-xl md:text-2xl leading-snug')}`}>{tx('About this temple', 'இந்தக் கோயில் பற்றி')}</h2>
          <p className="mt-3 text-lg md:text-xl leading-relaxed text-stone-800">{name(temple, 'history', 'history_ta')}</p>
          {article && <p className="mt-4"><AppLink href={article.path} className="text-lg font-semibold text-temple-700 underline underline-offset-4">{tx('What is Navapashanam?', 'நவபாஷாணம் என்றால் என்ன?')}</AppLink></p>}
        </div>
        <TempleFacts temple={temple} isMain={isMain} />
      </div>
      {here.length > 0 && (
        <section className="bg-[#f8ecd6]"><div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <SectionHeading title={['Poojas at this temple', 'இந்தக் கோயிலில் நடைபெறும் பூஜைகள்']} link={['/poojas', 'See all poojas', 'அனைத்து பூஜைகள்']} />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{here.map(p => <PoojaCard key={p.id} pooja={p} />)}</div>
        </div></section>
      )}
      {isMain && <TemplePhotos />}
      {isMain && <Priests priests={priests.filter(p => !isPlaceholder(p.img))} />}
    </>
  );
}
