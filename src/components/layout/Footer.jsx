'use client';
import { AppLink, Icon, Mandala, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';
import { useOnline } from '@/hooks/useStore';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { InstallAppButton } from './InstallAppButton';
import { NewsletterForm } from './NewsletterForm';
import { FOOTER_COLUMNS } from './navigation';

export function Footer() {
  const { site, today } = useCatalog(), { t, name } = useLanguage(), { pay } = useOnline();
  return (
    <footer className="relative night-bg text-stone-300 overflow-hidden pb-24 md:pb-0">
      <div className="absolute left-1/2 -translate-x-1/2 -top-40 w-[34rem] h-[34rem] opacity-15 pointer-events-none"><div className="w-full h-full animate-spin-slow"><Mandala /></div></div>
      <div className="relative max-w-7xl mx-auto px-4 pt-16">
        <div className="rounded-[2rem] border border-gold-400/25 bg-white/[.03] p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div><p className="eyebrow !text-gold-400">Newsletter</p><h3 className="font-display text-3xl md:text-4xl text-white mt-2">{t('newsletter')}</h3><p className="text-sm text-stone-400 mt-2">Special days and divine messages from the temple.</p></div>
          <NewsletterForm />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 py-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3"><TempleImage src={IMG.logo} alt="" className="h-16 w-16 shrink-0" /><b className="font-display text-2xl text-white leading-tight">{name(site)}</b></div>
            <p className="text-sm mt-5 text-stone-400 leading-relaxed max-w-sm">{site.address}</p>
            <div className="mt-5 space-y-2 text-sm">
              <AppLink href={`tel:${site.phoneRaw}`} className="flex items-center gap-2 hover:text-gold-300"><Icon name="phone" className="w-4 h-4 text-gold-400" /> {site.phone}</AppLink>
              {site.email && <AppLink href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-gold-300"><Icon name="mail" className="w-4 h-4 text-gold-400" /> {site.email}</AppLink>}
            </div>
            <InstallAppButton />
          </div>
          {FOOTER_COLUMNS.map(({ title, links }) => (
            <div key={title}><h4 className="font-display text-xl text-gold-200 mb-4">{title}</h4><ul className="space-y-2.5 text-sm">{links.map(l => <li key={l.label}><AppLink href={l.href} className="text-stone-400 hover:text-gold-300 transition">{l.label}</AppLink></li>)}</ul></div>
          ))}
        </div>
      </div>
      <div className="relative border-t border-white/10"><div className="max-w-7xl mx-auto px-4 py-5 text-xs flex flex-wrap justify-between gap-3 text-stone-500">
        <span>© {today.slice(0, 4)} {site.name}. All rights reserved.</span>
        <span>{pay ? `Pay only on this website or to the temple office, ${site.phone}` : `Payment details are shared only by the temple office, on ${site.phone}`}</span></div></div>
    </footer>
  );
}
