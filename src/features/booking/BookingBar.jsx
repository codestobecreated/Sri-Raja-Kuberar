'use client';
import { ActionBar } from '@/components/shared';
import { Button } from '@/components/ui';
import { lowestPrice } from '@/lib/catalog';
import { rupee } from '@/lib/format';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** Leads to the booking form on phones and tablets */
export function BookingBar({ pooja }) {
  const { site } = useCatalog(), { tx } = useLanguage();
  return (
    <ActionBar until="book" label={tx('Starts from', 'ஆரம்ப விலை')} price={rupee(lowestPrice(pooja))}>
      {pooja.closed
        ? <Button href={whatsAppLink(site, `Vanakkam, when is the next ${pooja.name}?`)} className="!py-2.5 !px-7">{tx('Ask for a date', 'தேதி கேளுங்கள்')}</Button>
        : <Button href="#book" className="!py-2.5 !px-7">{tx('Book this pooja', 'பதிவு செய்க')}</Button>}
    </ActionBar>
  );
}
