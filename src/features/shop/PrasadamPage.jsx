'use client';
import { CartButton, PageHero } from '@/components/shared';
import { AppLink, Button } from '@/components/ui';
import { useCart } from '@/hooks/useShop';
import { rupee } from '@/lib/format';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { ItemPicture } from './ItemPicture';

const LINK = 'font-semibold text-temple-700 underline underline-offset-4';

function PrasadamCard({ item }) {
  const { tx, name } = useLanguage(), contents = name(item, 'items', 'items_ta').split(',').map(x => x.trim());
  return (
    <article className="flex flex-col rounded-card bg-white border border-sandal overflow-hidden">
      <ItemPicture item={item} className="aspect-video" icon="w-32 h-32" />
      <div className="flex flex-col flex-1 p-5 md:p-6 border-t border-sandal">
        <h2 className={`font-bold text-temple-900 leading-tight ${tx('text-2xl', 'text-xl')}`}>{name(item, 'name', 'ta')}</h2>
        {contents.length > 1
          ? <ul className="mt-3 mb-5 list-disc marker:text-gold-500 pl-5 space-y-1 text-stone-700">{contents.map(x => <li key={x} className="first-letter:uppercase">{x}</li>)}</ul>
          : <p className="mt-3 mb-5 text-stone-700">{contents[0]}</p>}
        <div className="mt-auto flex items-center justify-between gap-4"><b className="text-2xl text-temple-800">{rupee(item.price)}</b><div className="w-44"><CartButton product={item} /></div></div>
      </div>
    </article>
  );
}

const Note = ({ title, children }) => <div className="py-5 md:py-0 md:px-8 md:first:pl-0 md:last:pr-0"><h2 className="text-lg font-bold text-temple-900">{title}</h2><p className="mt-1 text-stone-700 leading-relaxed">{children}</p></div>;

export function PrasadamPage() {
  const { site, prasadam } = useCatalog(), { t, tx } = useLanguage(), cart = useCart();
  const chosen = cart.items.some(i => prasadam.some(p => p.id === i.id));
  return (
    <>
      <PageHero title={tx('Order prasadam', 'பிரசாதம் ஆர்டர்')} crumbs={[[t('services')], [tx('Prasadam', 'பிரசாதம்')]]} subtitle={tx('Blessed prasadam from the temple, sent to your home. You need not book a pooja.', 'கோவில் பிரசாதம் உங்கள் வீட்டிற்கே. பூஜை பதிவு செய்யத் தேவையில்லை.')} />
      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{prasadam.map(p => <PrasadamCard key={p.id} item={p} />)}</div>
        <p className="mt-5 text-stone-600">{tx('Photos are for illustration. You receive the items listed on the card.', 'படங்கள் விளக்கத்திற்காக மட்டுமே. அட்டையில் எழுதியுள்ள பொருட்கள் உங்களுக்கு வரும்.')}</p>
        {chosen && <div className="mt-8 flex justify-center"><Button href="/cart" className="w-full sm:w-auto !px-10 text-lg">{tx('Go to cart', 'கூடைக்குச் செல்க')}</Button></div>}
        <div className="mt-12 pt-5 md:pt-8 border-t border-sandal grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-sandal">
          <Note title={tx('Delivery', 'டெலிவரி')}>{tx('Sent within 2 days with a tracking number. ₹79, free from ₹999.', '2 நாட்களுக்குள் டிராக்கிங் எண்ணுடன் அனுப்பப்படும். ₹79; ₹999 முதல் இலவசம்.')}</Note>
          <Note title={tx('Outside India', 'வெளிநாட்டிற்கு')}>{tx('Tell us your country and we will share the courier charge. ', 'உங்கள் நாட்டைச் சொல்லுங்கள், கூரியர் கட்டணத்தை அனுப்புகிறோம். ')}<AppLink href={whatsAppLink(site, 'Vanakkam, I would like prasadam sent outside India.')} className={LINK}>{tx('Ask on WhatsApp', 'WhatsApp-இல் கேளுங்கள்')}</AppLink></Note>
          <Note title={tx('Booking a pooja?', 'பூஜை பதிவு செய்கிறீர்களா?')}>{tx('Add its prasadam while booking for ₹99, you need not order it here. ', 'பதிவு செய்யும்போதே ₹99-க்கு பிரசாதம் சேர்க்கலாம், இங்கு தேவையில்லை. ')}<AppLink href="/poojas" className={LINK}>{tx('See poojas', 'பூஜைகளைப் பார்க்க')}</AppLink></Note>
        </div>
      </section>
    </>
  );
}
