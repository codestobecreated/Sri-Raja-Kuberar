'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { Modal, TempleImage } from '@/components/ui';
import { useAccount } from '@/hooks/useStore';
import { hideLogin, loginView, onLoginView } from '@/lib/loginPopup';
import { useLanguage } from '@/providers/LanguageProvider';
import { LoginForm } from './LoginForm';
import { SignUpForm } from './SignUpForm';

const PHOTO = '/images/temple/murugan-alangaram.jpg';

/** Login, sign-up and forgotten password in a window over the page. After the login the devotee is still on the same page. */
export function LoginPopup() {
  const view = useSyncExternalStore(onLoginView, loginView, () => null), user = useAccount(), { tx } = useLanguage(), scroll = useRef(null);
  useEffect(() => { if (view && user) hideLogin(); }, [view, user]);
  useEffect(() => { // from login to sign-up and back
    scroll.current?.scrollTo(0, 0);
    scroll.current?.querySelector('input')?.focus({ preventScroll: true });
  }, [view]);
  if (!view || user) return null;
  const leave = e => { const link = e.target.closest('a'); if (link && link.target !== '_blank') hideLogin(); };
  return (
    <Modal onClose={hideLogin} keepOpen label={view === 'signup' ? tx('Create an account', 'புதிய கணக்கு') : tx('Log in', 'உள்நுழை')} className="flex max-w-4xl flex-col overflow-hidden md:flex-row">
      <div className="relative h-28 shrink-0 bg-temple-900 sm:h-40 md:h-auto md:w-[40%]">
        <TempleImage src={PHOTO} alt={tx('Lord Murugan at the temple', 'கோயிலில் முருகப் பெருமான்')} loading="eager" className="absolute inset-0 h-full w-full object-cover object-[50%_30%] md:object-[42%_50%]" />
      </div>
      <div ref={scroll} onClick={leave} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8">
        {view === 'signup' ? <SignUpForm /> : <LoginForm />}
      </div>
    </Modal>
  );
}
