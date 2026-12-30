'use client';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { lowestPrice } from '@/lib/catalog';
import { formatDate, rupee } from '@/lib/format';
import { whatsAppLink } from '@/lib/whatsapp';
import { WishButton } from './WishButton';

const DAY = { weekday: 'short', day: 'numeric', month: 'short' };

/** Card of a pooja, the same on every page. Its photo is shown 16:9. */
export function PoojaCard({ pooja }) {
  const { site, hasStream } = useCatalog(), { t, name, lang } = useLanguage(), ta = lang === 'ta';
  const href = pooja.path, price = lowestPrice(pooja);
  const mrp = Math.max(...pooja.pkgs.filter(k => k.price === price).map(k => k.mrp));
  const when = pooja.closed ? (ta ? 'அடுத்த தேதி விரைவில்' : 'Next date soon') : pooja.daily ? (ta ? 'தினமும்' : 'Every day') : `${formatDate(pooja.date, DAY)}, ${pooja.time}`;
  return (
    <article className="group relative w-full flex flex-col rounded-card bg-white border border-sandal overflow-hidden hover:shadow-soft transition duration-300">
      <AppLink href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-video overflow-hidden bg-sandal">
        <TempleImage src={pooja.img} alt="" className="w-full h-full object-cover object-[center_30%] group-hover:scale-[1.03] transition duration-700" />
        {pooja.live && hasStream && <span className="chip absolute bottom-3 left-3 bg-red-600 text-white">Live stream</span>}
      </AppLink>
      <WishButton id={pooja.id} className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-ivory text-temple-700 shadow grid place-items-center text-lg" />
      <div className="p-5 flex flex-col flex-1">
        <p className="text-sm font-bold text-gold-700">{when}</p>
        <h3 className={`font-display font-bold text-temple-900 mt-1 ${ta ? 'text-lg leading-snug' : 'text-2xl leading-tight'}`}><AppLink href={href} className="hover:text-temple-600">{name(pooja)}</AppLink></h3>
        <p className="text-[15px] leading-relaxed text-stone-600 mt-1.5 mb-5 line-clamp-2">{pooja.tagline}</p>
        <div className="mt-auto flex items-end justify-between gap-3">
          <p className="leading-tight"><span className="block text-xs text-stone-600">{ta ? 'ஆரம்ப விலை' : 'Starts from'}</span><b className="text-xl text-temple-800">{rupee(price)}</b> {mrp > price && <s className="text-sm text-stone-500">{rupee(mrp)}</s>}</p>
          {pooja.closed
            ? <Button variant="outline" href={whatsAppLink(site, `Vanakkam, when is the next ${pooja.name}?`)} className="text-sm !py-2.5 !px-5">{ta ? 'தேதி கேளுங்கள்' : 'Ask date'}</Button>
            : <Button href={href} className="text-sm !py-2.5 !px-5 whitespace-nowrap">{t('bookNow')}</Button>}
        </div>
      </div>
    </article>
  );
}
