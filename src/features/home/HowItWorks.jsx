'use client';
import { SectionHeading } from '@/components/shared';
import { useOnline } from '@/hooks/useStore';
import { useLanguage } from '@/providers/LanguageProvider';

const PAY_ONLINE = { title: ['Pay online', 'ஆன்லைனில் செலுத்துங்கள்'], text: ['By UPI, card or net banking. The temple office confirms your date on WhatsApp.', 'UPI, கார்டு அல்லது நெட் பேங்கிங். கோவில் அலுவலகம் தேதியை WhatsApp-இல் உறுதி செய்யும்.'] };
const STEPS = [
  { title: ['Choose your pooja', 'பூஜையைத் தேர்ந்தெடுங்கள்'], text: ['Family, Pair or Single package, with the price shown clearly.', 'குடும்பம், தம்பதி அல்லது தனிநபர்; விலை தெளிவாக இருக்கும்.'] },
  { title: ['Share sankalpam details', 'சங்கல்ப விவரம் கொடுங்கள்'], text: ['Name, nakshatra, rasi and gothram of each family member.', 'ஒவ்வொருவரின் பெயர், நட்சத்திரம், ராசி, கோத்திரம்.'] },
  { title: ['Send on WhatsApp', 'வாட்ஸ்அப்பில் அனுப்புங்கள்'], text: ['The temple office confirms your date and shares the payment details.', 'கோயில் அலுவலகம் தேதியை உறுதி செய்து கட்டண விவரம் அனுப்பும்.'] },
  { title: ['Receive video & prasadam', 'வீடியோ & பிரசாதம் பெறுங்கள்'], text: ['The video comes on WhatsApp and the prasadam by courier, with tracking.', 'வீடியோ வாட்ஸ்அப்பிலும், பிரசாதம் கூரியரிலும் வரும்.'] },
];

export function HowItWorks() {
  const i = useLanguage().lang === 'ta' ? 1 : 0, { pay } = useOnline();
  return (
    <section className="night-bg text-white pt-11 md:pt-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading light title={['How to book a pooja', 'பூஜை பதிவு செய்வது எப்படி']} text={['No account needed, just your name and mobile number.', 'கணக்கு தேவையில்லை; பெயரும் மொபைல் எண்ணும் போதும்.']} link={['/poojas', 'Choose a pooja', 'பூஜையைத் தேர்ந்தெடு']} />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 mt-8 md:mt-10">
          {STEPS.map((step, n) => (pay && n === 2 ? PAY_ONLINE : step)).map((s, n) => (
            <li key={n} className="border-t-2 border-gold-400 pt-4 flex sm:block gap-4">
              <span className="font-sans font-bold text-3xl md:text-4xl leading-none text-gold-300 w-8 shrink-0">{n + 1}</span>
              <div><b className={`block font-display font-bold text-white sm:mt-3 ${i ? 'text-lg leading-snug' : 'text-2xl leading-tight'}`}>{s.title[i]}</b><p className="text-[15px] leading-relaxed text-stone-300 mt-1.5">{s.text[i]}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden="true" className="gopuram-row mt-8 md:mt-10 opacity-40" />
    </section>
  );
}
