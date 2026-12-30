'use client';
import { PageHero } from '@/components/shared';
import { AppLink, TempleImage } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

function TempleCard({ temple }) {
  const { openPoojas } = useCatalog(), { tx, name } = useLanguage(), count = openPoojas.filter(p => p.temple === temple.id).length;
  return (
    <article className="group relative card overflow-hidden flex flex-col hover:shadow-soft transition">
      <div className="aspect-video overflow-hidden bg-sandal"><TempleImage src={temple.img} alt="" loading="eager" className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-700" /></div>
      <div className="p-5 md:p-7 flex flex-col flex-1">
        <p className="text-base font-semibold text-gold-700">{name(temple, 'city', 'city_ta')}</p>
        <h2 className={`mt-1 font-bold text-temple-900 text-balance ${tx('text-2xl md:text-3xl leading-tight', 'text-xl md:text-2xl leading-snug')}`}><AppLink href={temple.path} className="after:absolute after:inset-0">{name(temple)}</AppLink></h2>
        <p className="mt-3 mb-5 text-lg leading-relaxed text-stone-700">{name(temple, 'history', 'history_ta')}</p>
        <p className="mt-auto pt-4 border-t border-sandal flex flex-wrap justify-between gap-x-6 gap-y-1 text-stone-700">
          <span>{count ? tx(`${count} ${count > 1 ? 'poojas' : 'pooja'} open for booking`, `${count} பூஜைகளுக்குப் பதிவு நடக்கிறது`) : tx('Next pooja dates soon', 'அடுத்த பூஜை தேதிகள் விரைவில்')}</span>
          <span aria-hidden="true" className="font-semibold text-temple-700 underline underline-offset-4">{tx('See the temple', 'கோயிலைப் பாருங்கள்')}</span>
        </p>
      </div>
    </article>
  );
}

export function TempleListPage() {
  const { temples } = useCatalog(), { tx } = useLanguage();
  return (
    <>
      <PageHero title={tx('Our Temples', 'எங்கள் கோயில்கள்')} subtitle={tx('The temples where the poojas are performed in your name.', 'உங்கள் பெயரில் பூஜைகள் நடைபெறும் கோயில்கள்.')} crumbs={[[tx('Temples', 'கோயில்கள்')]]} />
      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid md:grid-cols-2 gap-6 lg:gap-8">{temples.map(temple => <TempleCard key={temple.id} temple={temple} />)}</section>
    </>
  );
}
