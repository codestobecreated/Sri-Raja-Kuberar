import { AppLink, Button, WhatsAppIcon, toast } from '@/components/ui';
import { whatsAppShare } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { TabHeading } from '../parts';

export function ReferralTab({ user }) {
  const { site } = useCatalog(), { tx, name } = useLanguage(), code = user.refCode, temple = name(site, 'short', 'short_ta');
  const link = `${window.location.origin}/poojas`;
  const message = tx(`I book poojas at ${temple} Temple. Use my code ${code} for 10% off your pooja: ${link}`, `${temple} கோயிலில் பூஜை பதிவு செய்கிறேன். என் குறியீடு ${code} கொடுத்தால் உங்கள் பூஜைக்கு 10% தள்ளுபடி: ${link}`);
  async function copy() {
    try { await navigator.clipboard.writeText(code); toast(tx('Code copied', 'குறியீடு நகலெடுக்கப்பட்டது')); } catch { toast(code, { ms: 8000 }); }
  }
  if (!code) return <TabHeading text={tx('Your account has no invitation code yet. Please ask the temple office.', 'உங்கள் கணக்கிற்கு இன்னும் அழைப்புக் குறியீடு இல்லை. கோயில் அலுவலகத்தில் கேளுங்கள்.')}>{tx('Invite friends', 'நண்பர்களை அழைக்க')}</TabHeading>;
  return (
    <>
      <TabHeading text={tx('Whoever books a pooja with your code pays 10% less.', 'உங்கள் குறியீட்டைக் கொடுத்துப் பூஜை பதிவு செய்பவருக்கு 10% தள்ளுபடி.')}>{tx('Invite friends', 'நண்பர்களை அழைக்க')}</TabHeading>
      <div className="card p-6 md:p-8">
        <p className="text-stone-700">{tx('Your code', 'உங்கள் குறியீடு')}</p>
        <p className="text-4xl font-bold tracking-wide text-temple-800 tabular-nums">{code}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <AppLink href={whatsAppShare(message)} className="btn bg-[#0b6b3a] text-white"><WhatsAppIcon /> {tx('Send on WhatsApp', 'WhatsApp-இல் அனுப்பு')}</AppLink>
          <Button variant="outline" onClick={copy}>{tx('Copy the code', 'குறியீட்டை நகலெடு')}</Button>
        </div>
        <p className="mt-6 border-t border-sandal pt-5 text-stone-700">{tx('Your friend types it as the coupon code in the last step of the booking.', 'பதிவின் கடைசிப் படியில் கூப்பன் குறியீடாக இதை எழுத வேண்டும்.')}</p>
      </div>
    </>
  );
}
