import { AppLink, Button } from '@/components/ui';
import { useMemberships } from '@/features/membership/YourMemberships';
import { newestFirst } from '@/features/track/RequestList';
import { progressOf } from '@/features/track/progress';
import { useRequestText } from '@/features/track/useRequestText';
import { useMemberOffer, useRecords } from '@/hooks/useStore';
import { rupee } from '@/lib/format';
import { subscriptionDue } from '@/lib/plans';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { LINK, TabHeading } from '../parts';

const tabOf = kind => (kind === 'orders' ? '#orders' : '#bookings');

function NextPooja({ booking: b }) {
  const { tx } = useLanguage(), { title, when } = useRequestText()('bookings', b), { waiting, status } = progressOf('bookings', b);
  return (
    <section className="night-bg rounded-card p-6 md:p-8 text-white">
      <h2 className="font-semibold text-gold-200">{tx('Your next pooja', 'உங்கள் அடுத்த பூஜை')}</h2>
      <p className="mt-1 text-2xl md:text-3xl font-bold leading-snug">{title}</p>
      <p className="mt-1 text-lg text-gold-100">{when}</p>
      <p className="mt-1 text-gold-100">{tx(...status)}</p>
      <Button href="#bookings" className="mt-5">{waiting ? tx('See and pay', 'பார்த்துச் செலுத்த') : tx('See the details', 'விவரம் பார்க்க')}</Button>
    </section>
  );
}

/** What is waiting for the devotee, with a link to where it is done */
function useToDo(user) {
  const { today } = useCatalog(), { tx } = useLanguage(), textOf = useRequestText();
  const lists = { bookings: useRecords('bookings'), orders: useRecords('orders'), darshan: useRecords('darshan'), eventRegs: useRecords('eventRegs') };
  const requests = Object.entries(lists).flatMap(([kind, records]) => records.map(record => ({ kind, record }))).sort(newestFirst);
  const upcoming = lists.bookings.filter(b => b.date >= today && !b.cancelled).sort((a, b) => a.date.localeCompare(b.date))[0];
  const late = ({ kind, record: r }) => kind !== 'orders' && r.date && r.date < today; // its day is over: nothing to pay any more
  const family = useRecords('family'), subs = useRecords('subs').filter(s => subscriptionDue(s, today)), members = useMemberships().filter(m => !m.paid);
  const toDo = [
    ...requests.filter(x => x.record !== upcoming && x.record.amount > 0 && progressOf(x.kind, x.record).waiting && !late(x)).map(({ kind, record: r }) => [r.id, `${textOf(kind, r).title}, ${rupee(r.amount)}`, tx('Pay', 'செலுத்த'), tabOf(kind)]),
    ...subs.map(s => [s.id, tx(`Monthly subscription, ${rupee(s.price)}`, `மாதச் சந்தா, ${rupee(s.price)}`), tx('Pay', 'செலுத்த'), '#subs']),
    ...members.map(m => [m.id, tx(`Membership, ${rupee(m.amount)}`, `உறுப்பினர் கட்டணம், ${rupee(m.amount)}`), tx('Pay', 'செலுத்த'), '#subs']),
    ...(family.length ? [] : [['family', tx('Save the names and birth stars of your family', 'குடும்பத்தினரின் பெயர், நட்சத்திரத்தைச் சேமிக்க'), tx('Add', 'சேர்க்க'), '#family']]),
    ...(user.email ? [] : [['email', tx('Add an email address, in case you forget your password', 'கடவுச்சொல் மறந்தால் உதவ, மின்னஞ்சலைச் சேர்க்க'), tx('Add', 'சேர்க்க'), '#profile']]),
  ];
  return { upcoming, toDo, recent: requests.filter(x => x.record !== upcoming).slice(0, 3) };
}

export function DashboardTab({ user }) {
  const { tx } = useLanguage(), offer = useMemberOffer(), textOf = useRequestText(), { upcoming, toDo, recent } = useToDo(user);
  return (
    <div className="grid gap-10">
      {upcoming ? <NextPooja booking={upcoming} /> : (
        <section className="night-bg rounded-card p-6 md:p-8 text-white">
          <h2 className="text-2xl md:text-3xl font-bold leading-snug">{tx('No pooja is booked for the coming days', 'வரும் நாட்களுக்குப் பூஜை பதிவு இல்லை')}</h2>
          <Button href="/poojas" className="mt-5">{tx('Book a pooja', 'பூஜை பதிவு செய்ய')}</Button>
        </section>
      )}
      {toDo.length > 0 && (
        <section><TabHeading>{tx('For you to do', 'நீங்கள் செய்ய வேண்டியவை')}</TabHeading>
          <ul className="card px-5 md:px-7">{toDo.map(([key, text, label, href]) => <li key={key} className="flex items-center justify-between gap-5 border-t border-sandal py-4 first:border-0"><span className="min-w-0 text-lg leading-snug text-stone-800">{text}</span><AppLink href={href} aria-label={`${label}: ${text}`} className={`shrink-0 ${LINK}`}>{label}</AppLink></li>)}</ul></section>
      )}
      {recent.length > 0 && (
        <section><TabHeading>{tx('Your latest requests', 'உங்கள் அண்மைப் பதிவுகள்')}</TabHeading>
          <ul className="card px-5 md:px-7">{recent.map(({ kind, record: r }) => { const { title, when } = textOf(kind, r); return <li key={r.id} className="border-t border-sandal py-4 first:border-0"><AppLink href={tabOf(kind)} className="text-lg font-bold leading-snug text-temple-900 hover:underline underline-offset-4">{title}</AppLink><p className="text-stone-700">{when}</p><p className="font-semibold text-stone-800">{tx(...progressOf(kind, r).status)}</p></li>; })}</ul></section>
      )}
      {offer && <p className="rounded-card border border-gold-200 bg-gold-50 p-5 text-lg text-stone-800">{tx(`As a member you pay ${offer.off}% less for every pooja. It is taken off while you book.`, `உறுப்பினர் என்பதால் ஒவ்வொரு பூஜைக்கும் ${offer.off}% தள்ளுபடி. பதிவு செய்யும்போதே கழிக்கப்படும்.`)}</p>}
    </div>
  );
}
