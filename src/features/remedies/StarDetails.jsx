import { PoojaCard, SectionHeading, WhatsAppButton } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { NAKSHATRAS, NAKSHATRAS_EN, RASIS, RASIS_EN } from '@/data/astrology';
import { STAR_DEITIES, lordOf } from '@/data/remedies';
import { byId } from '@/lib/catalog';
import { formatDate } from '@/lib/format';
import { rasisOfStar, starTimes } from '@/lib/panchang';
import { isoOf } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const DAY = { weekday: 'short', day: 'numeric', month: 'short' }, LINK = 'font-semibold text-temple-700 underline underline-offset-4';
const clock = d => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase();

/** birth: { star } or, when the time of birth is known, { star, padam, rasi }. onChange: asks for the star again, on phones */
export function StarDetails({ birth: { star, padam, rasi }, onChange }) {
  const { tx, dayText } = useLanguage(), lord = lordOf(star), times = starTimes(star, 3);
  const rasiName = i => tx(RASIS_EN, RASIS)[i].split(' (')[0], own = tx(NAKSHATRAS_EN, NAKSHATRAS)[star];
  const facts = [
    [tx('Rasi', 'ராசி'), padam ? `${rasiName(rasi)}, ${tx(`padam ${padam}`, `${padam}-ஆம் பாதம்`)}` : rasisOfStar(star).map((r, _, all) => rasiName(r.rasi) + (all.length > 1 ? tx(` (padam ${r.padams})`, ` (பாதம் ${r.padams})`) : '')).join(', ')],
    [tx('Presiding deity', 'அதிதேவதை'), tx(...STAR_DEITIES[star])],
    [tx('Ruling planet', 'நட்சத்திர அதிபதி'), tx(lord.en, lord.ta)],
    [tx('Worship', 'வழிபட வேண்டிய தெய்வம்'), tx(lord.deity, lord.deity_ta)],
    [tx('Good day for worship', 'வழிபாட்டுக்கு உகந்த நாள்'), tx(lord.day, lord.day_ta)],
  ];
  return (
    <div className="grid gap-5">
      <div className="card overflow-clip">
        {/* the name stays in sight while a star further down the list is chosen */}
        <div className="lg:sticky lg:top-[4.5rem] z-10 bg-temple-700 px-5 md:px-7 py-4 flex items-center justify-between gap-4"><div className="min-w-0"><p className="text-gold-100">{tx('Your birth star', 'உங்கள் ஜன்ம நட்சத்திரம்')}</p><h2 className={`font-bold text-white leading-tight ${tx('text-3xl md:text-4xl', 'text-2xl md:text-[2rem]')}`}>{own}</h2></div><button type="button" onClick={onChange} className="lg:hidden shrink-0 h-11 px-5 rounded-full bg-white font-semibold text-temple-700">{tx('Change', 'மாற்று')}</button></div>
        <dl className="px-5 md:px-7 py-2 divide-y divide-sandal">{facts.map(([label, value]) => <div key={label} className="py-3 grid sm:grid-cols-[13rem_1fr] gap-x-4"><dt className="text-stone-700">{label}</dt><dd className="text-lg font-bold leading-snug text-temple-900">{value}</dd></div>)}</dl>
      </div>
      <div className="card p-5 md:p-7 min-w-0">
        <h3 className="text-2xl font-bold leading-snug text-temple-900">{tx(`When ${own} comes next`, `அடுத்து ${own} வரும் நாட்கள்`)}</h3>
        <p className="mt-1 text-stone-700">{tx('An archana on your own star is considered very good.', 'ஜன்ம நட்சத்திரத்தன்று அர்ச்சனை செய்வது மிகவும் நல்லது.')}</p>
        <ul className="mt-4 divide-y divide-sandal border-y border-sandal">{times.map(({ from, to }) => (
          <li key={+from} className="py-3"><AppLink href={`/panchangam?date=${isoOf(from)}`} className="text-lg font-bold text-gold-700 underline-offset-4 hover:underline">{dayText(from, DAY)}, {clock(from)}</AppLink><span className="block text-stone-700">{tx(`until ${dayText(to, DAY)}, ${clock(to)}`, `${dayText(to, DAY)}, ${clock(to)} வரை`)}</span></li>))}</ul>
        <div className="mt-5"><WhatsAppButton text={`Vanakkam, I would like an archana on my birth star ${NAKSHATRAS_EN[star]}, from ${formatDate(times[0].from)}, ${clock(times[0].from)} to ${formatDate(times[0].to)}, ${clock(times[0].to)}.`}>{tx('Ask for an archana', 'அர்ச்சனைக்குக் கேளுங்கள்')}</WhatsAppButton></div>
        <p className="mt-4 text-stone-700">{tx('Planning something else?', 'வேறு காரியம் தொடங்குகிறீர்களா?')} <AppLink href="/panchangam#thara" className={LINK}>{tx('Good days for your star', 'உங்கள் நட்சத்திரத்திற்கு நல்ல நாட்கள்')}</AppLink></p>
      </div>
    </div>
  );
}

/** The temple's poojas for a birth star */
export function StarPoojas({ star }) {
  const { poojas } = useCatalog(), { tx } = useLanguage(), lord = lordOf(star);
  return (
    <section className="bg-[#f8ecd6]"><div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      <SectionHeading title={[`Poojas for ${NAKSHATRAS_EN[star]}`, `${NAKSHATRAS[star]} நட்சத்திரத்திற்கான பூஜைகள்`]} text={[`Chosen for ${lord.deity} and ${lord.en}, by tradition.`, `${lord.deity_ta} வழிபாடு, ${lord.ta} கிரகம் இரண்டையும் வைத்துத் தேர்ந்தெடுத்தவை.`]} link={['/poojas', 'See all poojas', 'அனைத்து பூஜைகள்']} />
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{lord.poojas.map(id => byId(poojas, id)).filter(Boolean).map(p => <PoojaCard key={p.id} pooja={p} />)}</div>
      <p className="mt-10 pt-5 border-t border-[#e6d3b0] text-[15px] text-stone-700 max-w-4xl">{tx('Calculated by the Thirukanitham method. Your horoscope or a Vakya almanac can differ when the birth was close to a change of star. ', 'திருக்கணித முறையில் கணிக்கப்பட்டது. நட்சத்திரம் மாறும் நேரத்தில் பிறந்திருந்தால் ஜாதகத்திலோ வாக்கியப் பஞ்சாங்கத்திலோ மாறலாம். ')}<AppLink href="/contact" className={LINK}>{tx('Ask the temple', 'கோவிலில் கேளுங்கள்')}</AppLink></p>
    </div></section>
  );
}
