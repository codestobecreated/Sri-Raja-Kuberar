'use client';
import { SectionHeading } from '@/components/shared';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { rupee } from '@/lib/format';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';

const Name = ({ cause, large }) => {
  const ta = useLanguage().lang === 'ta';
  return <b className={`block font-display font-bold text-temple-900 ${ta ? 'leading-snug' : 'leading-tight'} ${large ? 'text-2xl md:text-[1.75rem]' : ta ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'}`}>{ta ? cause.ta : cause.name}</b>;
};

const FeaturedCause = ({ cause }) => {
  const { tx, name } = useLanguage();
  return (
  <article className="flex flex-col rounded-card bg-white border border-sandal overflow-hidden">
    <TempleImage src={cause.img} alt="" className="w-full aspect-video object-cover" />
    <div className="p-5 md:p-6 flex flex-col flex-1">
      <Name cause={cause} large />
      <p className="text-stone-600 mt-1.5 mb-5">{name(cause, 'desc', 'desc_ta')} {tx('₹501 feeds 10 devotees.', '₹501-இல் 10 பக்தர்களுக்கு உணவு.')}</p>
      <div className="grid grid-cols-3 gap-3 mt-auto">{[501, 1001, 2501].map(a => <AppLink key={a} href={`/donate?cause=${cause.id}&amount=${a}`} className="rounded-xl border border-temple-700/30 py-2.5 text-center font-bold text-temple-800 hover:bg-temple-700 hover:text-white transition">{rupee(a)}</AppLink>)}</div>
      <Button href={`/donate?cause=${cause.id}`} className="w-full mt-3 !py-3">{tx('Donate', 'நன்கொடை அளிக்க')}</Button>
    </div>
  </article>
  );
};

const CauseRow = ({ cause }) => {
  const { tx, name } = useLanguage();
  return (
  <AppLink href={`/donate?cause=${cause.id}`} className="group flex rounded-card bg-white border border-sandal overflow-hidden hover:shadow-soft transition">
    <span className="relative w-32 sm:w-60 shrink-0 min-h-28 sm:min-h-[8.4rem] overflow-hidden bg-sandal"><TempleImage src={cause.img} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition duration-700" /></span>
    <span className="flex-1 min-w-0 self-center p-4 sm:px-6"><Name cause={cause} /><span className="hidden sm:block text-[15px] text-stone-600 mt-1">{name(cause, 'desc', 'desc_ta')}</span><span className="block text-sm font-bold text-temple-700 mt-2 group-hover:underline underline-offset-4">{tx('Donate', 'நன்கொடை அளிக்க')}</span></span>
  </AppLink>
  );
};

export function AnnadhanamSection() {
  const [featured, ...others] = useCatalog().donations;
  return (
    <section className="band py-11 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading title={['Give to the peedam', 'பீடத்திற்கு நன்கொடை']} link={['/donate', 'Sponsor a date', 'ஒரு நாளை ஏற்க']}
          text={['Support annadhanam, the goshala, education and the temple works, or sponsor annadhanam on a birthday or remembrance day.', 'அன்னதானம், கோசாலை, கல்வி, கோயில் திருப்பணிக்கு உதவுங்கள். பிறந்த நாள், நினைவு நாளில் அன்னதானம் செய்யலாம்.']} />
        <div className="grid lg:grid-cols-[5fr_7fr] gap-4 md:gap-6 mt-6">
          {featured && <FeaturedCause cause={featured} />}
          <div className="grid gap-4 md:gap-6">{others.map(c => <CauseRow key={c.id} cause={c} />)}</div>
        </div>
      </div>
    </section>
  );
}
