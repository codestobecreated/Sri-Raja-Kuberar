'use client';
import { HomeBackdrop } from '@/components/shared';
import { Button, TempleImage } from '@/components/ui';
import { lowestPrice } from '@/lib/catalog';
import { formatDate, rupee } from '@/lib/format';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useStreams } from '@/hooks/useStreams';
import { useLanguage } from '@/providers/LanguageProvider';
import { Countdown } from './Countdown';

/** The peedam's Murugan, cut out of the temple's own photo, standing in front of the tower with a soft glow behind */
const Deity = ({ className = '', photo = '' }) => (
  <div className={`pointer-events-none ${className}`}>
    <div aria-hidden="true" className="absolute -inset-[18%] bg-[radial-gradient(closest-side,rgba(246,196,83,.5),rgba(94,23,18,.35)_55%,transparent)]" />
    <TempleImage src="/images/temple/murugan-cutout.webp" alt="Sri Navapashana Murugan" loading="eager" className={`relative h-full w-auto max-w-none ${photo} drop-shadow-[0_10px_24px_rgba(0,0,0,.6)]`} />
  </div>
);

const Label = ({ children }) => <span className="block text-sm text-stone-300">{children}</span>;

/** The next pooja: what, when, how long until then, and the price */
function NextPooja({ pooja }) {
  const { t, name, lang } = useLanguage(), ta = lang === 'ta';
  return (
    <article className="relative rounded-card bg-night-900 border border-gold-400/50 shadow-2xl p-5 md:px-8 md:py-6 grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr_auto_auto_auto] xl:gap-0 xl:items-center xl:divide-x xl:divide-white/15">
      <div className="xl:pr-7">
        <span className="block text-sm font-bold text-gold-300">{ta ? 'அடுத்த மகா பூஜை' : 'Next maha pooja'}</span>
        <h2 className={`font-display font-bold text-white mt-1 text-balance ${ta ? 'text-xl leading-snug' : 'text-2xl leading-tight'}`}>{name(pooja)}</h2>
      </div>
      <div className="xl:px-7">
        <Label>{ta ? 'பூஜை நேரம்' : 'Pooja time'}</Label>
        <b className="block text-xl text-white mt-1 whitespace-nowrap">{formatDate(pooja.date, { weekday: 'short', day: 'numeric', month: 'short' })}</b>
        <b className="block text-gold-300 whitespace-nowrap">{pooja.time}</b>
      </div>
      <div className="xl:px-7"><Label>{ta ? 'தொடங்க இன்னும்' : 'Starts in'}</Label><Countdown date={pooja.date} time={pooja.time} /></div>
      <div className="flex items-end xl:items-center justify-between gap-6 xl:pl-7">
        <p><Label>{ta ? 'ஆரம்ப விலை' : 'Starts from'}</Label><b className="block text-2xl leading-tight text-gold-200">{rupee(lowestPrice(pooja))}</b></p>
        <Button href={pooja.path} className="!px-7">{t('bookNow')}</Button>
      </div>
    </article>
  );
}

export function Hero() {
  const { site, poojas, openPoojas, hasStream } = useCatalog(), { live } = useStreams(), { lang, t } = useLanguage();
  const upcoming = openPoojas.filter(p => !p.daily);
  const next = upcoming.find(p => p.featured) || upcoming.find(p => p.live) || upcoming[0] || poojas[0];
  return (
    <section className="relative overflow-hidden night-bg text-white">
      <HomeBackdrop />
      <div className="relative max-w-7xl mx-auto px-4 pt-72 sm:pt-[21rem] pb-24 xl:pt-20 xl:pb-28">
        <Deity className="xl:hidden absolute left-3 sm:left-auto sm:right-[34%] top-5 h-64 sm:h-80" photo="[mask-image:linear-gradient(#000_82%,transparent)]" />
        <div className="relative">
          {/* from the first line of text down to behind the strip, whatever the height of the text */}
          <Deity className="hidden xl:block absolute right-[19%] top-1 -bottom-[4.5rem] aspect-[900/1230]" />
          <div className="max-w-2xl xl:max-w-[36rem] fade-up">
            <p className="font-tamil text-gold-300 text-lg md:text-xl tracking-wide">ஓம் சரவணபவ</p>
            <h1 className={`font-display font-bold mt-3 text-gold-200 text-balance ${lang === 'ta' ? 'text-[1.75rem] sm:text-4xl lg:text-5xl !leading-[1.35]' : 'text-4xl sm:text-5xl lg:text-6xl leading-[1.08]'}`}>{t('heroTitle')}</h1>
            <p className="mt-6 text-lg text-stone-300 max-w-xl leading-relaxed">{t('heroSub')}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/poojas" className="text-base !px-7 !py-3.5">{t('book')}</Button>
              {hasStream || live
                ? <Button variant="ghost" href="/live" className="!px-6 !py-3.5">{live && <span className="w-2 h-2 rounded-full bg-red-500 pulse-dot" />} {t('live')}</Button>
                : <Button variant="ghost" href={whatsAppLink(site, 'Vanakkam, I would like to book a pooja')} className="!px-6 !py-3.5">WhatsApp</Button>}
            </div>
          </div>
        </div>
        <div className="relative mt-10 xl:mt-14">
          <NextPooja pooja={next} />
        </div>
      </div>
    </section>
  );
}
