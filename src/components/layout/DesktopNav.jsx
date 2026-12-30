'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AppLink, Button, Icon, PictureIcon, TempleImage, WhatsAppIcon } from '@/components/ui';
import { formatDate } from '@/lib/format';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { MAIN_NAV, visibleLinks } from './navigation';

const Chevron = () => <svg className="w-3 h-3 opacity-60 group-hover:rotate-180 transition" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" stroke="currentColor" fill="none" strokeWidth="1.6" /></svg>;
const HERE = 'text-temple-700 after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:bg-gold-400 after:rounded';

/** Menu that opens on hover or keyboard focus, and closes with Escape or once a link in it is used */
function NavMenu({ label, here, className, panelClassName, children }) {
  const [used, setUsed] = useState(false);
  const close = () => { setUsed(true); document.activeElement?.blur(); };
  return (
    <div className={`group ${className}`} onMouseLeave={() => setUsed(false)} onKeyDown={e => { if (e.key === 'Escape') close(); }}>
      <button type="button" aria-haspopup="true" onFocus={() => setUsed(false)} onClick={() => setUsed(false)} className={`relative px-2.5 py-2 font-semibold hover:text-temple-600 flex items-center gap-1 whitespace-nowrap ${here ? HERE : ''}`}>{label} <Chevron /></button>
      <div className={`absolute z-50 hidden ${used ? '' : 'group-hover:block group-focus-within:block'} ${panelClassName}`}
        onClick={e => { if (e.target.closest('a')) close(); }}><div className="menu-in">{children}</div></div>
    </div>
  );
}

/** One page of the site: icon, name and what it is for */
function MenuLink({ link }) {
  const { lang } = useLanguage(), here = usePathname() === link.href;
  return (
    <AppLink href={link.href} aria-current={here ? 'page' : undefined} className={`group/l flex items-center gap-3 rounded-xl px-2 py-2 transition ${here ? 'bg-gold-50 ring-1 ring-gold-200' : 'hover:bg-gold-50'}`}>
      <PictureIcon name={link.picture} className="w-11 h-11 transition duration-300 group-hover/l:scale-110" />
      <span className="min-w-0 flex-1 leading-snug"><b className="block text-[15px] font-bold text-temple-800">{lang === 'ta' ? link.ta : link.label}</b><span className="block text-xs text-stone-600">{lang === 'ta' ? link.label : link.text}</span></span>
      <Icon name="chevron" className="w-4 h-4 text-temple-900 transition group-hover/l:translate-x-0.5" />
    </AppLink>
  );
}

/** Strip that leads to the shop, with a small drawing of a mortar and tulsi leaves */
function ShopPromo() {
  const { lang } = useLanguage(), ta = lang === 'ta';
  return (
    <AppLink href="/shop" className="mt-auto flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#fdf1e3] to-[#fbe3cb] px-3 py-2.5 hover:brightness-[.98]">
      <Icon name="leaf" className="w-6 h-6 text-green-700" />
      <span className="flex-1 min-w-0 leading-snug"><b className="block font-display text-[15px] leading-tight font-bold text-temple-800">{ta ? 'சித்த & மூலிகை தயாரிப்புகள்' : 'Authentic Siddha & Herbal Products'}</b><span className="block text-[11px] text-stone-700 mt-0.5">{ta ? 'நம்பகம் • இயற்கை • பாரம்பரியம்' : 'Temple trusted • Natural • Traditional'}</span></span>
      <svg viewBox="0 0 64 52" className="w-14 h-12 shrink-0" aria-hidden="true">
        <path d="M38 22 54 5" stroke="#d9a066" strokeWidth="6" strokeLinecap="round" />
        <path d="M22 23C12 19 10 11 13 4c8 2 13 9 9 19ZM27 22c-3-9 1-16 9-19 4 8 1 15-9 19Z" fill="#4f8a2f" /><path d="M22 23 14 6M27 22l8-17" stroke="#2f6320" />
        <path d="M10 22h40c0 13-7 21-13 22H23C17 43 10 35 10 22Z" fill="#8a4a1f" /><ellipse cx="30" cy="22" rx="20" ry="4" fill="#5d2e12" /><path d="M20 44h20l3 5H17Z" fill="#6f3916" />
        <path d="M2 46c5-7 12-7 17-2-5 6-12 7-17 2ZM45 45c4-7 11-8 17-4-4 7-11 8-17 4Z" fill="#5f9e38" />
      </svg>
    </AppLink>
  );
}

/** Right side of the services menu: the next pooja, and help */
function NextPooja() {
  const { site, openPoojas } = useCatalog(), { t, name, lang } = useLanguage(), ta = lang === 'ta';
  const pooja = openPoojas.find(p => !p.daily) || openPoojas[0];
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-temple-900 via-[#4a0f10] to-temple-900 text-white m-1.5 p-5 flex flex-col text-center">
      {['left-0.5', 'left-6', 'right-6', 'right-0.5'].map((side, i) => <Icon key={side} name="lamp" className={`absolute ${side} ${i % 3 ? '-top-2' : 'top-0'} w-7 h-10 text-gold-400`} />)}
      {pooja && <>
        <p className="flex items-center justify-center gap-2 font-display text-lg leading-7 font-semibold text-gold-50"><Icon name="day" className="w-5 h-5 text-gold-300" /> {ta ? 'அடுத்த பூஜை' : 'Next Pooja'}</p>
        <TempleImage src={pooja.img} alt="" className="mt-4 w-full flex-1 basis-0 min-h-32 rounded-2xl object-cover object-[center_30%] ring-2 ring-gold-400" />
        <b className="font-display text-[1.35rem] leading-tight mt-3">{name(pooja)}</b>
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-stone-100 mt-3">
          <span className="flex items-center gap-1.5"><Icon name="day" className="w-4 h-4 text-gold-300" /> {formatDate(pooja.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
          <span className="flex items-center gap-1.5"><Icon name="clock" className="w-4 h-4 text-gold-300" /> {pooja.time}</span>
        </p>
        <Button href={pooja.path} className="mt-4 !py-2.5">{t('bookNow')} <Icon name="chevron" className="w-4 h-4" /></Button>
      </>}
      <AppLink href={whatsAppLink(site, 'Vanakkam, I need help to choose a pooja')} className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-gold-400/60 px-2 py-2.5 text-[13px] text-gold-50 hover:bg-white/10"><WhatsAppIcon className="w-5 h-5 shrink-0 text-gold-300" /> {ta ? 'சந்தேகமா? வாட்ஸ்அப்பில் கேளுங்கள்' : 'Not sure? Ask us on WhatsApp'}</AppLink>
    </div>
  );
}

function ServicesPanel({ services }) {
  const ta = useLanguage().lang === 'ta';
  return (
    <div className="bg-ivory rounded-3xl shadow-soft border border-sandal overflow-hidden grid grid-cols-[repeat(3,minmax(0,1fr))_18rem]">
      {services.map((s, i) => (
        <div key={s.title} className={`flex flex-col px-4 pt-5 pb-4 ${i ? 'border-l border-sandal' : ''}`}>
          <div className="mx-2 pb-3 mb-1.5 border-b border-gold-400 flex items-center gap-3">
            <Icon name={s.icon} className="w-9 h-9 text-gold-600" />
            <p className="flex-1 min-w-0 leading-tight"><b className={`block font-display leading-none font-bold text-temple-800 whitespace-nowrap ${ta ? 'text-[15px]' : 'text-2xl'}`}>{ta ? s.tamil : s.title}</b><span className="block font-tamil text-[11px] font-medium text-temple-800 mt-1.5 whitespace-nowrap">{ta ? s.title : s.tamil}</span></p>
            {!ta && <Icon name={s.art} className="w-8 h-8 -ml-4 self-end text-gold-300" />}
          </div>
          <ul className="divide-y divide-sandal">{s.links.map(l => <li key={l.href} className="py-0.5"><MenuLink link={l} /></li>)}</ul>
          {s.promo && <ShopPromo />}
        </div>
      ))}
      <NextPooja />
    </div>
  );
}

export function DesktopNav() {
  const { t } = useLanguage(), { reviews } = useCatalog(), pathname = usePathname();
  const has = links => links.some(l => l.href === pathname);
  return (
    <nav aria-label="Main" className="hidden xl:flex items-center text-[14px] text-stone-800 mx-auto">
      {MAIN_NAV.map(({ key, href, services, links }) => {
        // E-Poojas has its own place in the bar, so it does not mark "Services" as well
        if (services) return <NavMenu key={key} label={t(key)} here={pathname !== '/poojas' && services.some(s => has(s.links))} className="" panelClassName="left-4 right-4 top-[52px] pt-5"><ServicesPanel services={services} /></NavMenu>;
        if (links) {
          return (
            <NavMenu key={key} label={t(key)} here={has(links)} className="relative" panelClassName="right-0 translate-x-1/4 top-full pt-3">
              <div className="bg-ivory rounded-3xl shadow-soft border border-sandal p-4 w-[36rem] grid grid-cols-2 gap-1">{visibleLinks(links, reviews).map(l => <MenuLink key={l.href} link={l} />)}</div>
            </NavMenu>
          );
        }
        const here = pathname === href;
        return <AppLink key={key} href={href} aria-current={here ? 'page' : undefined} className={`relative px-2.5 py-2 whitespace-nowrap font-semibold hover:text-temple-600 ${here ? HERE : ''}`}>{t(key)}</AppLink>;
      })}
    </nav>
  );
}
