'use client';
import { AppLink, Icon, WhatsAppIcon } from '@/components/ui';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';

const ROUND = 'w-14 h-14 rounded-full grid place-items-center shadow-lg hover:scale-105 transition';

/** WhatsApp and call buttons at the bottom right of every page */
export function FloatingActions({ message = 'Vanakkam, I would like to book a pooja' }) {
  const { site } = useCatalog();
  return (
    <div className="floating-actions no-print fixed z-50 right-4 bottom-4 flex flex-col gap-3">
      <AppLink href={whatsAppLink(site, message)} className={`${ROUND} bg-[#25D366] text-white`} aria-label="WhatsApp"><WhatsAppIcon /></AppLink>
      <AppLink href={`tel:${site.phoneRaw}`} className={`${ROUND} bg-temple-700 text-gold-200 ring-2 ring-gold-400/40`} aria-label="Call"><Icon name="phone" className="w-6 h-6" /></AppLink>
    </div>
  );
}
