'use client';
import { useCallback, useState } from 'react';
import { AppLink, Button, Icon, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { LoginLink } from '@/features/login/LoginLink';
import { useCart, useWishlist } from '@/hooks/useShop';
import { useAccount } from '@/hooks/useStore';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { AnnouncementBar } from './AnnouncementBar';
import { DesktopNav } from './DesktopNav';
import { MobileMenu } from './MobileMenu';

function IconLink({ href, icon, label, count = 0, className }) {
  const Tag = href ? AppLink : LoginLink;
  return (
    <Tag href={href} aria-label={count ? `${label} (${count})` : label} title={label} className={`relative w-10 h-10 place-items-center rounded-full hover:bg-temple-50 ${className}`}>
      <Icon name={icon} />
      {count > 0 && <span className="absolute top-0.5 right-0.5 grid min-w-[18px] h-[18px] px-1 rounded-full bg-temple-600 text-white text-[10px] place-items-center">{count}</span>}
    </Tag>
  );
}

export function Header() {
  const { site } = useCatalog(), { t, name, lang } = useLanguage();
  const user = useAccount(), cart = useCart(), wishlist = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 bg-ivory/90 backdrop-blur-md border-b border-sandal">
        <div className="relative max-w-7xl mx-auto px-4 h-[72px] flex items-center gap-4">
          <AppLink href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 xl:shrink-0">
            <TempleImage src={IMG.logo} alt="" className="h-11 w-11 sm:h-14 sm:w-14 shrink-0" />
            <span className="leading-none min-w-0"><b className={`block font-display text-[1.05rem] leading-tight font-semibold text-temple-800 ${lang === 'ta' ? 'max-w-[11rem]' : 'sm:text-[1.45rem] sm:leading-none'}`}>{name(site, 'short', 'short_ta')}</b><span className="text-[8.5px] sm:text-[9.5px] tracking-[.28em] sm:tracking-[.32em] text-gold-700 font-bold">SIDDHAR PEEDAM</span></span>
          </AppLink>
          <DesktopNav />
          <div className="flex items-center gap-0.5 ml-auto xl:ml-0 text-temple-800 shrink-0">
            <IconLink href="/track" icon="pin" label={t('track')} className="hidden 2xl:grid" />
            <IconLink href="/account#wishlist" icon="heart" label="Wishlist" count={wishlist.count} className="hidden sm:grid" />
            <IconLink href="/cart" icon="cart" label="Cart" count={cart.count} className="grid" />
            <IconLink href={user && '/account'} icon="user" label={t(user ? 'account' : 'login')} className="hidden sm:grid" />
            <span className="hidden sm:block ml-2"><Button href="/poojas" className="text-sm !py-2.5 whitespace-nowrap"><Icon name="aarti" className="w-5 h-5" /> {t('book')}</Button></span>
            <button type="button" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen} className="xl:hidden w-10 h-10 rounded-full border border-sandal grid place-items-center ml-1" aria-label="Menu"><Icon name="menu" /></button>
          </div>
        </div>
      </header>
      {menuOpen && <MobileMenu onClose={closeMenu} />}
    </>
  );
}
