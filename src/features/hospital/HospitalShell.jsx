'use client';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { BRAND } from '@/data/shop';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { SECTIONS } from './sections';

export const HOSPITAL_MESSAGE = 'Vanakkam, I would like to consult at Viralli Herbal Hospital';

function HospitalHeader() {
  const { site, hospital } = useCatalog(), { tx, name } = useLanguage();
  const links = SECTIONS.map(([id, en, ta]) => <AppLink key={id} href={`#${id}`} className="whitespace-nowrap py-2.5 font-semibold text-emerald-950 hover:text-emerald-700">{tx(en, ta)}</AppLink>);
  return (
    <>
      <div className="no-print bg-emerald-950 text-emerald-100/80 text-xs">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center gap-5">
          <AppLink href="/" className="mr-auto min-w-0 truncate hover:text-white">‹ {name(site, 'short', 'short_ta')}</AppLink>
          <span className="hidden md:block">{name(hospital, 'timings', 'timings_ta')}</span>
          <AppLink href={`tel:${site.phoneRaw}`} className="hidden sm:block hover:text-white">{site.phone}</AppLink>
          <LanguageSwitch />
        </div>
      </div>
      <header className="sticky top-0 z-40 bg-white border-b border-emerald-900/15">
        <div className="max-w-7xl mx-auto px-4 h-[72px] flex items-center gap-6">
          <AppLink href="#top" className="flex items-center gap-3 min-w-0 mr-auto">
            <TempleImage src={BRAND.logo} alt="" loading="eager" className="h-12 w-auto shrink-0" />
            <b className={`font-display text-emerald-950 leading-tight ${tx('text-xl sm:text-2xl', 'text-base sm:text-xl')}`}>{name(hospital, 'name', 'ta')}</b>
          </AppLink>
          <nav aria-label={tx('Hospital', 'மருத்துவமனை')} className={`hidden lg:flex ${tx('gap-6 text-[15px]', 'gap-4 text-[13px]')}`}>{links}</nav>
          <Button href="#appointment" className="hidden sm:inline-flex text-sm !py-2.5 whitespace-nowrap">{tx('Book appointment', 'முன்பதிவு')}</Button>
        </div>
        <nav aria-label={tx('Hospital', 'மருத்துவமனை')} className="lg:hidden border-t border-emerald-900/10 px-4 h-11 flex items-center gap-6 overflow-x-auto no-scrollbar text-sm">{links}</nav>
      </header>
    </>
  );
}

function HospitalFooter() {
  const { site, hospital, today } = useCatalog(), { tx, name } = useLanguage(), title = 'text-lg font-bold text-gold-200 mb-3';
  return (
    <footer className="bg-emerald-950 text-emerald-50/80">
      <div className="max-w-7xl mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-2 max-w-md">
          <b className="text-2xl text-white">{name(hospital, 'name', 'ta')}</b>
          <p className="mt-3 leading-relaxed">{site.address}</p>
          <p className="mt-3">{tx('A service of ', 'வழங்குவது: ')}<AppLink href="/" className="font-semibold text-gold-200 underline underline-offset-4">{name(site, 'short', 'short_ta')}</AppLink></p>
        </div>
        <div><h2 className={title}>{tx('Treatments', 'சிகிச்சைகள்')}</h2><ul className="space-y-2">{SECTIONS.map(([id, en, ta]) => <li key={id}><AppLink href={`#${id}`} className="hover:text-white">{tx(en, ta)}</AppLink></li>)}</ul></div>
        <div><h2 className={title}>{tx('Contact', 'தொடர்பு')}</h2>
          <ul className="space-y-2">
            <li><AppLink href={`tel:${site.phoneRaw}`} className="hover:text-white">{site.phone}</AppLink></li>
            <li><AppLink href={whatsAppLink(site, HOSPITAL_MESSAGE)} className="hover:text-white">WhatsApp</AppLink></li>
            <li>{name(hospital, 'timings', 'timings_ta')}</li>
          </ul></div>
      </div>
      <div className="border-t border-white/10"><p className="max-w-7xl mx-auto px-4 py-5 text-sm">© {today.slice(0, 4)} {hospital.name}</p></div>
    </footer>
  );
}

/** Header, page and footer of the hospital's own site (hospital.<domain>) */
export const HospitalShell = ({ children }) => (
  <>
    <div id="top" />
    <HospitalHeader />
    <main>{children}</main>
    <HospitalFooter />
    <FloatingActions message={HOSPITAL_MESSAGE} />
  </>
);
