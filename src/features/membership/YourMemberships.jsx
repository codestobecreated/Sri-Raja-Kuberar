import { PayNow } from '@/components/shared';
import { useRecords } from '@/hooks/useStore';
import { rupee } from '@/lib/format';
import { membershipRuns } from '@/lib/plans';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { perText } from './plan';

/** The devotee's own memberships: running ones, and requests still to be paid */
export function useMemberships() {
  const { today } = useCatalog();
  return useRecords('members').filter(m => !m.cancelled && (!m.paid || membershipRuns(m, today)));
}

export function MembershipCards({ list, className }) {
  const { membership } = useCatalog(), { tx, name, dayText } = useLanguage();
  const until = m => (m.per === 'year' ? tx(`paid until ${dayText(m.paidUntil, { day: 'numeric', month: 'long', year: 'numeric' })}`, `${dayText(m.paidUntil, { day: 'numeric', month: 'long', year: 'numeric' })} வரை`) : tx('member for life', 'வாழ்நாள் உறுப்பினர்'));
  return (
    <div className={`grid gap-4 items-start ${className}`}>{list.map(m => (
        <div key={m.id} className="card p-5">
          <h3 className="text-lg font-bold leading-snug text-temple-900">{name(membership.find(p => p.name === m.plan) || { name: m.plan }, 'name', 'ta')}</h3>
          <p className="text-stone-700">{m.name}, {m.paid ? until(m) : `${rupee(m.amount)} ${perText(m.per, tx)}`}</p>
          {!m.paid && <PayNow kind="members" record={m}><p className="mt-3 text-[15px] text-stone-600">{tx('The temple office shares the payment details on WhatsApp.', 'கோயில் அலுவலகம் கட்டண விவரத்தை WhatsApp-இல் அனுப்பும்.')}</p></PayNow>}
        </div>))}</div>
  );
}

/** On the membership page */
export function YourMemberships() {
  const { tx } = useLanguage(), list = useMemberships();
  if (!list.length) return null;
  return (
    <section className="max-w-7xl mx-auto px-4 pt-10 md:pt-12">
      <h2 className="text-2xl font-bold text-temple-900 mb-4">{tx('Your membership', 'உங்கள் உறுப்பினர் விவரம்')}</h2>
      <MembershipCards list={list} className="md:grid-cols-2 lg:grid-cols-3" />
    </section>
  );
}
