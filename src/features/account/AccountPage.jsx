'use client';
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { PageHero, StickyBar, showListTop } from '@/components/shared';
import { Button, toast } from '@/components/ui';
import { useHash, useHydrated } from '@/hooks/useBrowser';
import { useAccount } from '@/hooks/useStore';
import { showLogin } from '@/lib/loginPopup';
import { signOut } from '@/lib/store/sync';
import { useLanguage } from '@/providers/LanguageProvider';
import { AddressesTab } from './tabs/AddressesTab';
import { BookingsTab } from './tabs/BookingsTab';
import { DashboardTab } from './tabs/DashboardTab';
import { FamilyTab } from './tabs/FamilyTab';
import { OrdersTab } from './tabs/OrdersTab';
import { ProfileTab } from './tabs/ProfileTab';
import { ReferralTab } from './tabs/ReferralTab';
import { SubscriptionsTab } from './tabs/SubscriptionsTab';
import { WishlistTab } from './tabs/WishlistTab';

// the part of the address after "#" → [English, Tamil, component]
const TABS = {
  dashboard: ['Overview', 'முகப்பு', DashboardTab],
  bookings: ['Bookings', 'பதிவுகள்', BookingsTab],
  orders: ['Orders', 'ஆர்டர்கள்', OrdersTab],
  subs: ['Subscriptions and donations', 'சந்தா, நன்கொடை', SubscriptionsTab],
  family: ['Family', 'குடும்பம்', FamilyTab],
  addresses: ['Addresses', 'முகவரிகள்', AddressesTab],
  wishlist: ['Wishlist', 'விருப்பப் பட்டியல்', WishlistTab],
  referral: ['Invite friends', 'நண்பர்களை அழைக்க', ReferralTab],
  profile: ['Profile and password', 'சுயவிவரம், கடவுச்சொல்', ProfileTab],
};

/** The nine parts: a list beside the page, or a row on small screens that stays below the header */
function Tabs({ id, onChange, row }) {
  const { tx } = useLanguage(), box = useRef(null);
  useEffect(() => { // the chosen one is always in sight in the row
    const on = box.current.querySelector('[aria-current]');
    if (row && on) box.current.scrollLeft = on.offsetLeft - (box.current.clientWidth - on.clientWidth) / 2;
  }, [id, row]);
  return (
    <nav ref={box} aria-label={tx('My account', 'என் கணக்கு')} className={row ? 'relative flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 py-3' : 'grid'}>
      {Object.entries(TABS).map(([key, [en, ta]]) => (
        <a key={key} href={`#${key}`} onClick={onChange} aria-current={key === id ? 'page' : undefined}
          className={`${row ? 'shrink-0 rounded-full border px-4 py-2' : 'border-b border-sandal px-5 py-3 last:border-0'} text-[17px] font-semibold leading-snug transition ${key === id ? 'border-temple-700 bg-temple-700 text-white' : 'border-sandal bg-white text-temple-900 hover:bg-gold-50'}`}>{tx(en, ta)}</a>))}
    </nav>
  );
}

export function AccountPage() {
  const router = useRouter(), ready = useHydrated(), user = useAccount(), hash = useHash(), { t, tx } = useLanguage(), top = useRef(null), leaving = useRef(false);
  const id = Object.hasOwn(TABS, hash) ? hash : 'dashboard', [, , Tab] = TABS[id];
  const open = !!user || id === 'wishlist'; // the wishlist is kept in this browser, it needs no account
  useEffect(() => {
    if (ready && !open && !leaving.current) showLogin(hash === 'signup' ? 'signup' : 'login');
  }, [ready, open, hash]);
  if (!ready || (!open && leaving.current)) return <div className="min-h-[60vh]" />;
  if (!open) return (
    <>
      <PageHero title={t('account')} subtitle={tx('Your poojas, orders and family details in one place.', 'உங்கள் பூஜைகள், ஆர்டர்கள், குடும்ப விவரங்கள் ஒரே இடத்தில்.')} crumbs={[[t('account')]]} />
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 min-h-[24rem]">
        <p className="text-lg text-stone-800">{tx('Log in to see your account.', 'உங்கள் கணக்கைப் பார்க்க உள்நுழையுங்கள்.')}</p>
        <div className="mt-5 flex flex-wrap gap-3"><Button onClick={() => showLogin()}>{tx('Log in', 'உள்நுழை')}</Button><Button variant="outline" onClick={() => showLogin('signup')}>{tx('Create an account', 'புதிய கணக்கு')}</Button></div>
      </div>
    </>
  );

  async function logOut() {
    leaving.current = true;
    if (await signOut()) {
      toast(tx('You are logged out', 'வெளியேறிவிட்டீர்கள்'));
      return router.push('/');
    }
    leaving.current = false;
    toast(tx('Could not log out just now. Please try again.', 'இப்போது வெளியேற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'));
  }
  const toTop = () => showListTop(top);
  if (!user) return (
    <>
      <PageHero title={tx('Wishlist', 'விருப்பப் பட்டியல்')} subtitle={tx('What you have saved on this device.', 'இந்தச் சாதனத்தில் நீங்கள் சேமித்தவை.')} crumbs={[[tx('Wishlist', 'விருப்பப் பட்டியல்')]]} />
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 min-h-[24rem]"><WishlistTab wide /></div>
    </>
  );
  return (
    <>
      <PageHero title={tx(`Vanakkam, ${user.name}`, `வணக்கம், ${user.name}`)} subtitle={tx('Your poojas, orders and family details in one place.', 'உங்கள் பூஜைகள், ஆர்டர்கள், குடும்ப விவரங்கள் ஒரே இடத்தில்.')} crumbs={[[t('account')]]} />
      <div className="contents lg:hidden"><StickyBar><Tabs id={id} onChange={toTop} row /></StickyBar></div>
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 grid lg:grid-cols-[17rem_1fr] gap-10 items-start">
        <aside className="hidden lg:block sticky top-24">
          <div className="card overflow-hidden"><Tabs id={id} onChange={toTop} /></div>
          <button type="button" onClick={logOut} className="mt-4 px-5 font-semibold text-temple-700 underline underline-offset-4">{tx('Log out', 'வெளியேறு')}</button>
        </aside>
        <div ref={top} className="min-w-0 min-h-[24rem] scroll-mt-36 lg:scroll-mt-24">
          <Tab key={id} user={user} />
          <button type="button" onClick={logOut} className="lg:hidden mt-10 font-semibold text-temple-700 underline underline-offset-4">{tx('Log out', 'வெளியேறு')}</button>
        </div>
      </div>
    </>
  );
}
