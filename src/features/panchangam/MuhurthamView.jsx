'use client';
import { AppLink } from '@/components/ui';
import { MUHURTHAM } from '@/data/almanac';
import { panchang } from '@/lib/panchang';
import { dateOf } from '@/lib/time';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { ViewHeading } from './parts';

export function MuhurthamView() {
  const { today, site } = useCatalog(), { tx, name, dayText } = useLanguage(), upcoming = MUHURTHAM.filter(m => m.date >= today);
  const ask = date => whatsAppLink(site, `Vanakkam, please confirm the muhurtham time${date ? ` for ${date}` : ''}`);
  return (
    <>
      <ViewHeading title={tx('Subha muhurtham days', 'சுப முகூர்த்த நாட்கள்')}>{tx('For marriage, griha pravesam and new ventures. Ask our priest to confirm the date and time for your star before you plan.', 'திருமணம், கிரகப்பிரவேசம், புதிய தொடக்கங்களுக்கு. உங்கள் நட்சத்திரத்திற்கான நாளையும் நேரத்தையும் எங்கள் குருக்களிடம் உறுதி செய்த பிறகே திட்டமிடுங்கள்.')}</ViewHeading>
      {!upcoming.length && <p className="text-lg text-stone-700">{tx('No dates have been added yet. ', 'நாட்கள் இன்னும் சேர்க்கப்படவில்லை. ')}<AppLink href={ask()} className="font-semibold text-temple-700 underline underline-offset-4">{tx('Ask our priest', 'குருக்களிடம் கேளுங்கள்')}</AppLink></p>}
      <ul className="grid lg:grid-cols-2 gap-x-10 border-b border-sandal">
        {upcoming.map(m => {
          const p = panchang(dateOf(m.date));
          return (
            <li key={m.date} className="border-t border-sandal py-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex-1 min-w-[14rem]"><b className="block text-xl leading-snug text-temple-900">{dayText(m.date, { weekday: 'long', day: 'numeric', month: 'long' })}</b><b className="text-emerald-700">{m.time}</b><p className="text-stone-600">{name(m, 'use', 'use_ta')} · {name(p, 'thithi', 'thithi_ta')}, {name(p, 'nakshatra', 'nakshatra_ta')}</p></div>
              <AppLink href={ask(m.date)} className="font-semibold text-temple-700 underline underline-offset-4">{tx('Ask our priest', 'குருக்களிடம் கேளுங்கள்')}</AppLink>
            </li>
          );
        })}
      </ul>
    </>
  );
}
