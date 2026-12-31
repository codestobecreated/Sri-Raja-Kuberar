import { PayNow, RefundNote } from '@/components/shared';
import { Button } from '@/components/ui';
import { useRecords } from '@/hooks/useStore';
import { rupee } from '@/lib/format';
import { subscriptionDue } from '@/lib/plans';
import { saveData } from '@/lib/store/sync';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const STATES = {
  cancelled: ['Cancelled', 'ரத்து', 'bg-gray-100 text-gray-700'],
  unpaid: ['Not paid yet', 'இன்னும் செலுத்தவில்லை', 'bg-gold-100 text-gold-700'],
  paused: ['Paused', 'நிறுத்தப்பட்டுள்ளது', 'bg-gray-100 text-gray-700'],
  ended: ['Payment due', 'கட்டணம் செலுத்த வேண்டும்', 'bg-gold-100 text-gold-700'],
  active: ['Active', 'நடப்பில் உள்ளது', 'bg-green-100 text-green-700'],
};
const stateOf = (s, today) => (s.cancelled ? 'cancelled' : !s.paid ? 'unpaid' : !s.active ? 'paused' : s.paidUntil < today ? 'ended' : 'active');

/** One of the devotee's own subscriptions: until when it is paid, the next payment, pause */
export function SubscriptionCard({ sub: s }) {
  const { subPlans, today } = useCatalog(), { tx, name, dayText } = useLanguage(), subs = useRecords('subs');
  const plan = subPlans.find(p => p.name === s.plan), [en, ta, color] = STATES[stateOf(s, today)];
  const toggle = () => saveData('subs', subs.map(x => (x.id === s.id ? { ...x, active: !x.active } : x)));
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-bold leading-snug text-temple-900">{plan ? name(plan, 'name', 'ta') : s.plan}</h3><span className={`chip shrink-0 ${color}`}>{tx(en, ta)}</span></div>
      <p className="text-stone-700">{s.name}, {tx(`${rupee(s.price)} a month`, `மாதம் ${rupee(s.price)}`)}</p>
      {s.paid && !s.cancelled && s.paidUntil && <p className="text-stone-700">{tx('Paid until', 'செலுத்தியது:')} <b>{dayText(s.paidUntil, { day: 'numeric', month: 'long', year: 'numeric' })}</b>{tx('', ' வரை')}</p>}
      <RefundNote record={s} className="text-stone-700" />
      <PayNow kind="subs" record={s}>{subscriptionDue(s, today) && <p className="mt-3 text-[15px] text-stone-600">{tx('The temple office shares the payment details on WhatsApp.', 'கோவில் அலுவலகம் கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்.')}</p>}</PayNow>
      {s.paid && !s.cancelled && <Button variant="outline" className="!py-2 mt-4 text-[15px]" onClick={toggle}>{s.active ? tx('Pause', 'நிறுத்தி வை') : tx('Resume', 'மீண்டும் தொடங்கு')}</Button>}
    </div>
  );
}
