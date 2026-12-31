import { PayNow, RefundNote } from '@/components/shared';
import { AppLink, Button } from '@/components/ui';
import { MembershipCards, useMemberships } from '@/features/membership/YourMemberships';
import { SubscriptionCard } from '@/features/subscriptions/SubscriptionCard';
import { useRecords } from '@/hooks/useStore';
import { rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { LINK, Nothing, TabHeading } from '../parts';

const DAY = { day: 'numeric', month: 'long', year: 'numeric' };

function Donation({ donation: d }) {
  const { donations } = useCatalog(), { tx, name, dayText } = useLanguage(), cause = donations.find(c => c.name === d.cause || c.id === d.cause);
  return (
    <li className="border-t border-sandal py-4 first:border-0">
      <div className="flex items-baseline justify-between gap-4"><b className="min-w-0 text-lg leading-snug text-temple-900">{cause ? name(cause, 'name', 'ta') : d.cause}</b><b className="text-lg text-temple-800">{rupee(d.amount)}</b></div>
      <p className="text-stone-700">{dayText(new Date(d.created), DAY)}, {d.cancelled ? tx('cancelled', 'ரத்து') : d.paid ? tx('received, thank you', 'கிடைத்தது, நன்றி') : tx('not paid yet', 'இன்னும் செலுத்தவில்லை')}</p>
      <RefundNote record={d} className="text-stone-700" />
      {d.paid ? <AppLink href={`/receipt?id=${d.id}&type=donation`} className={`mt-1 inline-block ${LINK}`}>{tx('Receipt', 'ரசீது')}</AppLink> : !d.cancelled && <div className="max-w-md"><PayNow kind="donations" record={d} /></div>}
    </li>
  );
}

export function SubscriptionsTab() {
  const { tx } = useLanguage(), subs = useRecords('subs'), donations = useRecords('donations'), members = useMemberships();
  return (
    <div className="grid gap-12">
      <section>
        <TabHeading>{tx('Monthly pooja subscriptions', 'மாதாந்திர பூஜை சந்தா')}</TabHeading>
        {subs.length ? <div className="grid md:grid-cols-2 gap-4 items-start">{subs.map(s => <SubscriptionCard key={s.id} sub={s} />)}</div>
          : <Nothing text={tx('No subscription yet. A pooja is done in your name every month.', 'சந்தா எதுவும் இல்லை. சந்தாவில் ஒவ்வொரு மாதமும் உங்கள் பெயரில் பூஜை நடக்கும்.')}><Button variant="outline" href="/subscriptions">{tx('See the subscriptions', 'சந்தாக்களைப் பார்க்க')}</Button></Nothing>}
      </section>
      <section>
        <TabHeading>{tx('Membership', 'உறுப்பினர்')}</TabHeading>
        {members.length ? <MembershipCards list={members} className="md:grid-cols-2" />
          : <Nothing text={tx('You are not a member yet. Members get a discount on every pooja.', 'நீங்கள் இன்னும் உறுப்பினர் இல்லை. உறுப்பினர்களுக்கு ஒவ்வொரு பூஜையிலும் தள்ளுபடி உண்டு.')}><Button variant="outline" href="/membership">{tx('See the memberships', 'உறுப்பினர் திட்டங்களைப் பார்க்க')}</Button></Nothing>}
      </section>
      <section>
        <TabHeading>{tx('Donations', 'நன்கொடைகள்')}</TabHeading>
        {donations.length ? <ul className="card px-5 md:px-7">{donations.map(d => <Donation key={d.id} donation={d} />)}</ul>
          : <Nothing text={tx('No donation yet.', 'நன்கொடை எதுவும் இல்லை.')}><Button variant="outline" href="/donate">{tx('Donate', 'நன்கொடை அளிக்க')}</Button></Nothing>}
      </section>
    </div>
  );
}
