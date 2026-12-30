'use client';
import { AppLink, Icon, WhatsAppIcon } from '@/components/ui';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const ITEM = 'flex flex-col items-center justify-end gap-1 pb-2 font-semibold text-temple-800';

/** Phones: fixed bar at the bottom of the home page, in place of the two round buttons (see .mobile-bar in globals.css) */
export function MobileBar() {
  const { site } = useCatalog(), { lang } = useLanguage(), ta = lang === 'ta';
  return (
    <nav aria-label={ta ? 'விரைவு பட்டி' : 'Quick actions'} className={`mobile-bar no-print md:hidden fixed z-30 inset-x-0 bottom-0 grid grid-cols-5 h-16 ${ta ? 'text-[9.5px]' : 'text-[11px]'} bg-ivory border-t border-sandal shadow-[0_-8px_24px_-12px_rgba(94,23,18,.35)]`}>
      <AppLink href="/donate" className={ITEM}><Icon name="annadhanam" className="w-6 h-6" />{ta ? 'நன்கொடை' : 'Donate'}</AppLink>
      <AppLink href="/panchangam" className={ITEM}><Icon name="day" className="w-6 h-6" />{ta ? 'பஞ்சாங்கம்' : 'Panchangam'}</AppLink>
      <AppLink href="/poojas" className={ITEM}><span className="w-14 h-14 -mt-6 rounded-full btn-gold ring-4 ring-ivory grid place-items-center"><Icon name="aarti" className="w-7 h-7" /></span>{ta ? 'பதிவு' : 'Book'}</AppLink>
      <AppLink href={whatsAppLink(site, 'Vanakkam, I would like to book a pooja')} className={ITEM}><WhatsAppIcon className="w-6 h-6 text-green-600" />WhatsApp</AppLink>
      <AppLink href={`tel:+${site.phoneRaw}`} className={ITEM}><Icon name="phone" className="w-6 h-6" />{ta ? 'அழைக்க' : 'Call'}</AppLink>
    </nav>
  );
}
