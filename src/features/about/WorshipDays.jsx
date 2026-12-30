import { SectionHeading } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { FESTIVALS } from '@/data/almanac';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

/** What is worshipped when, with the next date of each day and the page that belongs to it */
export function WorshipDays() {
  const { today, specialDays } = useCatalog(), { tx, name, dayText } = useLanguage();
  const next = day => day && tx(`Next: ${dayText(day.date, { day: 'numeric', month: 'long' })}`, `அடுத்தது: ${dayText(day.date, { day: 'numeric', month: 'long' })}`);
  const special = type => next(specialDays.find(d => d.type === type && d.date >= today)), festival = FESTIVALS.find(f => f.date >= today);
  const rows = [
    [tx('Every day', 'தினமும்'), tx('Morning and evening', 'காலை, மாலை'), tx('Abhishekam and aarti', 'அபிஷேகமும் ஆரத்தியும்'), tx('You can have a pooja done in your name from home.', 'வீட்டிலிருந்தே உங்கள் பெயரில் பூஜை செய்யலாம்.'), '/poojas', tx('See the poojas', 'பூஜைகளைப் பாருங்கள்')],
    [tx('Sashti', 'சஷ்டி'), special('Sashti'), tx('Abhishekam for Lord Murugan', 'முருகப்பெருமானுக்கு அபிஷேகம்'), tx('The sixth thithi, the fasting day of Murugan devotees.', 'ஆறாம் திதி; முருக பக்தர்களின் விரத நாள்.'), '/calendar', tx('See the calendar', 'காலண்டர் பாருங்கள்')],
    [tx('Kiruthigai', 'கிருத்திகை'), special('Kiruthigai'), tx('The star of Lord Murugan', 'முருகப்பெருமானின் நட்சத்திரம்'), tx('The six Karthigai maidens brought Him up, so this star is His.', 'ஆறு கார்த்திகைப் பெண்கள் அவரை வளர்த்ததால் இது அவருடைய நட்சத்திரம்.'), '/darshan', tx('Book darshan', 'தரிசனப் பதிவு')],
    [tx('Festivals', 'திருவிழாக்கள்'), next(festival), festival ? name(festival, 'en', 'ta') : tx('Festivals of Lord Murugan', 'முருகப்பெருமான் திருவிழாக்கள்'), tx('Thaipoosam, Panguni Uthiram, Vaikasi Visakam and Kanda Sashti are the great days of the year.', 'தைப்பூசம், பங்குனி உத்திரம், வைகாசி விசாகம், கந்த சஷ்டி ஆகியவை ஆண்டின் பெருவிழாக்கள்.'), '/events', tx('See the events', 'விழாக்களைப் பாருங்கள்')],
    [tx('Annadhanam', 'அன்னதானம்'), '', tx('Food for every devotee', 'பக்தர்கள் அனைவருக்கும் உணவு'), tx('You can give it in the name of your family.', 'உங்கள் குடும்பத்தின் பெயரில் வழங்கலாம்.'), '/donate', tx('Give annadhanam', 'அன்னதானம் வழங்குங்கள்')],
  ];
  return (
    <section className="bg-[#f8ecd6]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <SectionHeading title={['Worship at the peedam', 'பீடத்தில் வழிபாடு']} />
        <ul className="mt-7 border-b border-[#e6d3b0]">
          {rows.map(([when, date, title, text, href, link]) => (
            <li key={href} className="border-t border-[#e6d3b0] py-5 grid md:grid-cols-[14rem_1fr_auto] gap-x-8 gap-y-1.5 items-baseline">
              <p className="text-xl font-bold text-gold-700">{when}{date && <span className="block text-base font-normal text-stone-700">{date}</span>}</p>
              <div><h3 className={`font-bold text-temple-900 ${tx('text-xl md:text-2xl leading-tight', 'text-lg md:text-xl leading-snug')}`}>{title}</h3><p className="mt-1 text-lg leading-snug text-stone-700">{text}</p></div>
              <AppLink href={href} className="font-semibold text-temple-700 underline underline-offset-4">{link}</AppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
