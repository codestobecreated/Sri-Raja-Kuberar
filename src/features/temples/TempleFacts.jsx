import { AppLink, Button } from '@/components/ui';
import { TEMPLE_HOURS } from '@/data/temples';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** Deity, place, hours and how to come. Only what is known of this temple: never the address or hours of another one. */
export function TempleFacts({ temple, isMain }) {
  const { site } = useCatalog(), { tx, name } = useLanguage();
  const address = temple.address || (isMain && site.address);
  const mapUrl = temple.mapUrl || (isMain && site.mapUrl), hours = temple.hours || (isMain ? TEMPLE_HOURS : []);
  const facts = [
    [tx('Deity', 'மூலவர்'), name(temple, 'deity', 'deity_ta')],
    address ? [tx('Address', 'முகவரி'), address] : [tx('Place', 'ஊர்'), name(temple, 'city', 'city_ta')],
    ...hours.map(h => [name(h, 'en', 'ta'), name(h, 'time', 'time_ta')]),
    [tx('Phone', 'தொலைபேசி'), <AppLink key="phone" href={`tel:${site.phoneRaw}`} className="font-semibold text-temple-700 underline underline-offset-4">{site.phone}</AppLink>],
  ];
  return (
    <aside className="card p-5 md:p-6">
      <h2 className="text-2xl font-bold leading-snug text-temple-900">{tx('Coming to the temple', 'கோயிலுக்கு வர')}</h2>
      <dl className="mt-3">{facts.map(([label, value]) => <div key={label} className="border-t border-sandal py-3 grid grid-cols-[7rem_1fr] gap-3 items-baseline"><dt className="text-stone-600">{label}</dt><dd className="text-lg leading-snug text-temple-900">{value}</dd></div>)}</dl>
      {!hours.length && <p className="border-t border-sandal pt-3 text-stone-700">{tx('Please ask us for the timings and the way before you come.', 'வருவதற்கு முன் நேரத்தையும் வழியையும் எங்களிடம் கேளுங்கள்.')}</p>}
      <div className="mt-4 grid gap-3">
        {isMain && <Button href="/darshan">{tx('Book Special Darshan', 'சிறப்பு தரிசனப் பதிவு')}</Button>}
        {mapUrl && <Button variant="outline" href={mapUrl}>{tx('Open in Google Maps', 'Google Maps-இல் திற')}</Button>}
        {!hours.length && <Button variant="green" href={whatsAppLink(site, `Vanakkam, please tell me the timings and the way to ${temple.name}, ${temple.city}`)}>{tx('Ask on WhatsApp', 'WhatsApp-இல் கேளுங்கள்')}</Button>}
      </div>
    </aside>
  );
}
