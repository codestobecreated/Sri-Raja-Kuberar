import { SectionHeading } from '@/components/shared';
import { AppLink, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useOnline } from '@/hooks/useStore';
import { useLanguage } from '@/providers/LanguageProvider';

const PAY_ONLINE = ['Pay once', 'ஒருமுறை செலுத்துங்கள்', 'Pay online by UPI, card or net banking. Your membership starts the same day.', 'UPI, கார்டு அல்லது நெட் பேங்கிங் மூலம் ஆன்லைனில் செலுத்துங்கள். அன்றே உறுப்பினர் ஆவீர்கள்.'];
const STEPS = [
  ['Send your request', 'கோரிக்கையை அனுப்புங்கள்', 'The temple office confirms it and shares the payment details on WhatsApp.', 'கோயில் அலுவலகம் உறுதி செய்து கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்.'],
  ['The temple office writes to you', 'கோயில் அலுவலகம் தொடர்பு கொள்ளும்', 'On WhatsApp, to ask for anything still needed, such as family names or the address for prasadam.', 'குடும்பத்தினர் பெயர், பிரசாதம் அனுப்ப முகவரி போன்ற தேவையான விவரங்களை WhatsApp-இல் கேட்கும்.'],
  ['Your discount is taken by itself', 'தள்ளுபடி தானாகவே கழியும்', 'Book a pooja on this same phone or computer, or after logging in, and the price is already reduced. With a coupon, the larger discount counts.', 'இதே மொபைல் அல்லது கணினியில், அல்லது உள்நுழைந்த பிறகு பூஜை பதிவு செய்தால் விலை குறைந்தே இருக்கும். கூப்பன் இருந்தால், எது அதிகமோ அது கழியும்.'],
  ['It ends by itself', 'தானாகவே முடியும்', 'A yearly membership runs for 12 months. To continue, join again on this page. A lifetime membership has no end date.', 'ஆண்டு உறுப்பினர் திட்டம் 12 மாதங்கள் செல்லும். தொடர விரும்பினால் இந்தப் பக்கத்தில் மீண்டும் சேரலாம். வாழ்நாள் திட்டத்திற்கு முடிவு தேதி இல்லை.'],
];

export function AfterJoining() {
  const { tx } = useLanguage(), { pay } = useOnline(), steps = pay ? [PAY_ONLINE, ...STEPS.slice(1)] : STEPS;
  return (
    <section className="bg-[#f8ecd6]">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <TempleImage src={IMG.aarti} alt={tx('Lord Murugan at the peedam with flower garlands', 'பீடத்தில் மலர் மாலைகளுடன் முருகப்பெருமான்')} className="w-full aspect-[4/3] object-cover object-[50%_47%] rounded-card" />
        <div className="min-w-0">
          <SectionHeading title={['After you join', 'சேர்ந்த பிறகு']} />
          <ol className="mt-5 border-b border-[#e6d3b0]">
            {steps.map(([en, ta, text, text_ta], i) => (
              <li key={en} className="border-t border-[#e6d3b0] py-4 grid grid-cols-[2rem_1fr] items-baseline">
                <b className="text-2xl leading-none text-gold-700">{i + 1}</b>
                <div><h3 className="text-xl font-bold leading-snug text-temple-900">{tx(en, ta)}</h3><p className="mt-0.5 text-stone-700">{tx(text, text_ta)}</p></div>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-stone-700">{tx('Want an archana every month instead?', 'மாதந்தோறும் அர்ச்சனை மட்டும் வேண்டுமா?')} <AppLink href="/subscriptions" className="font-semibold text-temple-700 underline underline-offset-4">{tx('See the pooja subscriptions', 'மாத பூஜைகளைப் பாருங்கள்')}</AppLink></p>
        </div>
      </div>
    </section>
  );
}
