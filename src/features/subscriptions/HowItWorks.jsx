import { SectionHeading } from '@/components/shared';
import { AppLink, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useOnline } from '@/hooks/useStore';
import { useLanguage } from '@/providers/LanguageProvider';

const PAY_ONLINE = ['Pay month by month', 'மாதம் ஒருமுறை செலுத்துங்கள்', 'Pay for the first month online. Nothing is taken automatically: you pay for each next month on this page.', 'முதல் மாதக் கட்டணத்தை ஆன்லைனில் செலுத்துங்கள். பணம் தானாக எடுக்கப்படாது; அடுத்தடுத்த மாதத்தை இந்தப் பக்கத்தில் செலுத்தலாம்.'];
const STEPS = [
  ['You choose once', 'ஒருமுறை தேர்ந்தெடுங்கள்', 'Send your request. The temple office confirms it and shares the payment details on WhatsApp.', 'கோரிக்கையை அனுப்புங்கள். கோவில் அலுவலகம் உறுதி செய்து கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்.'],
  ['We remember every day', 'நாட்களை நாங்கள் நினைவில் வைப்போம்', 'The archana is performed in your name on each day of your plan, with a WhatsApp reminder one day before.', 'உங்கள் திட்டத்தின் ஒவ்வொரு நாளிலும் உங்கள் பெயரில் அர்ச்சனை; முந்தைய நாள் WhatsApp-இல் நினைவூட்டல் வரும்.'],
  ['Pause or stop at any time', 'எப்போது வேண்டுமானாலும் நிறுத்தலாம்', 'Pause it under "Your subscriptions" on this page, or tell the temple office.', 'இந்தப் பக்கத்தில் "உங்கள் மாத பூஜைகள்" பகுதியில் நிறுத்தி வைக்கலாம், அல்லது கோவில் அலுவலகத்திடம் சொல்லலாம்.'],
];

export function HowItWorks() {
  const { tx } = useLanguage(), { pay } = useOnline(), steps = pay ? [PAY_ONLINE, ...STEPS.slice(1)] : STEPS;
  return (
    <section className="bg-[#f8ecd6]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <TempleImage src={IMG.pradosham} alt={tx('Abhishekam on a Pradosham evening', 'பிரதோஷ மாலை அபிஷேகம்')} className="w-full aspect-video object-cover rounded-card" />
        <div>
          <SectionHeading title={['How it works', 'எப்படி நடக்கும்?']} />
          <ol className="mt-5 border-b border-[#e6d3b0]">
            {steps.map(([en, ta, text, text_ta], i) => (
              <li key={en} className="border-t border-[#e6d3b0] py-4 grid grid-cols-[2rem_1fr] items-baseline">
                <b className="text-2xl leading-none text-gold-700">{i + 1}</b>
                <div><h3 className="text-xl font-bold leading-snug text-temple-900">{tx(en, ta)}</h3><p className="mt-0.5 text-stone-700">{tx(text, text_ta)}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-stone-700">{tx('Only for one day?', 'ஒரு நாளுக்கு மட்டும் வேண்டுமா?')} <AppLink href="/poojas" className="font-semibold text-temple-700 underline underline-offset-4">{tx('See the poojas', 'பூஜைகளைப் பாருங்கள்')}</AppLink></p>
        </div>
      </div>
    </section>
  );
}
