'use client';
import { PageHero, WhatsAppButton } from '@/components/shared';
import { AppLink } from '@/components/ui';
import { useHydrated } from '@/hooks/useBrowser';
import { useConnection, useRecords } from '@/hooks/useStore';
import { useLanguage } from '@/providers/LanguageProvider';
import { FindRequest } from './FindRequest';
import { KINDS } from './progress';
import { RequestList, newestFirst } from './RequestList';

const ID_STARTS = [['RK', 'Pooja', 'பூஜை'], ['OD', 'Shop or prasadam order', 'கடை, பிரசாத ஆர்டர்'], ['DS', 'Special Darshan', 'சிறப்பு தரிசனம்'], ['EV', 'Event', 'நிகழ்ச்சி']];

const WhereIsTheId = () => {
  const { tx } = useLanguage();
  return (
    <div>
      <h2 className="text-2xl font-bold leading-snug text-temple-900">{tx('Where is my request ID?', 'கோரிக்கை எண் எங்கே இருக்கும்?')}</h2>
      <p className="mt-2 text-lg leading-relaxed text-stone-800">{tx('It was shown when you finished booking, and it is in the WhatsApp message you sent us. Its first two letters say what it is for.', 'பதிவு முடிந்ததும் காட்டப்பட்டது; நீங்கள் எங்களுக்கு அனுப்பிய WhatsApp செய்தியிலும் இருக்கும். முதல் இரண்டு எழுத்துகள் எதற்கானது என்பதைச் சொல்லும்.')}</p>
      <dl className="mt-4 border-b border-sandal">{ID_STARTS.map(([code, en, ta]) => <div key={code} className="border-t border-sandal py-2.5 flex gap-5"><dt className="w-9 font-bold text-gold-700">{code}</dt><dd className="text-stone-800">{tx(en, ta)}</dd></div>)}</dl>
      <p className="mt-5 text-stone-800">{tx('Cannot find it? Send us your name and the pooja date.', 'கிடைக்கவில்லையா? உங்கள் பெயர், பூஜை தேதியை அனுப்புங்கள்.')}</p>
      <WhatsAppButton text="Vanakkam, I cannot find my request ID. My name and the pooja date:" className="mt-3">{tx('Ask on WhatsApp', 'WhatsApp-இல் கேட்க')}</WhatsAppButton>
    </div>
  );
};

export function TrackPage({ id = '' }) {
  const { t, tx } = useLanguage(), ready = useHydrated(), checking = useConnection() === 'checking', asked = id.trim().toUpperCase();
  const lists = { bookings: useRecords('bookings'), orders: useRecords('orders'), darshan: useRecords('darshan'), eventRegs: useRecords('eventRegs') };
  const own = Object.keys(KINDS).flatMap(kind => lists[kind].map(record => ({ kind, record }))).sort(newestFirst);
  const isOwn = own.some(x => x.record.id === asked);
  return (
    <>
      <PageHero title={tx('Track your booking', 'உங்கள் பதிவின் நிலை')} subtitle={tx('See where your pooja, order or darshan ticket stands.', 'உங்கள் பூஜை, ஆர்டர், தரிசன டிக்கெட் எந்த நிலையில் உள்ளது என்று பாருங்கள்.')} crumbs={[[t('track')]]} />
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 min-h-[24rem]">
        {!ready || (checking && !own.length) ? <p role="status" className="text-lg text-stone-700">{tx('Looking for your bookings…', 'உங்கள் பதிவுகளைத் தேடுகிறது…')}</p>
          : own.length > 0 && (isOwn || !asked) ? (
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <section className="lg:col-span-7 min-w-0">
                <h2 className="text-2xl font-bold leading-snug text-temple-900 mb-4">{tx('Booked on this device', 'இந்தச் சாதனத்தில் செய்த பதிவுகள்')}</h2>
                <RequestList list={own} first={isOwn ? asked : undefined} />
              </section>
              <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-24"><FindRequest title={tx('Booked on another phone?', 'வேறு மொபைலில் பதிவு செய்தீர்களா?')} /></div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
              <div className="min-w-0">
                <FindRequest id={asked} title={tx('Find your request', 'உங்கள் கோரிக்கையைப் பாருங்கள்')} />
                {own.length > 0 && <p className="mt-4"><AppLink href="/track" className="font-semibold text-temple-700 underline underline-offset-4">{tx('See the bookings made on this device', 'இந்தச் சாதனத்தில் செய்த பதிவுகளைப் பார்க்க')}</AppLink></p>}
              </div>
              <WhereIsTheId />
            </div>
          )}
      </div>
    </>
  );
}
