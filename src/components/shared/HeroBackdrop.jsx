import { Mandala, TempleImage } from '@/components/ui';

/** Turning gold mandala. Position it with className; the inner element does the turning. */
export const TurningMandala = ({ className = '' }) => (
  <div className={`absolute pointer-events-none ${className}`}><div className="w-full h-full animate-spin-slow"><Mandala /></div></div>
);

// Backgrounds of the top section. Put one first in a "relative overflow-hidden night-bg text-white" section and give the content `relative`.

// The mandala shows only where the photo has sky, so it turns behind the tower. The mask has the photo's shape and position.
const SKY = { maskImage: 'url(/images/temple/hero-sky-mask.webp)', maskSize: 'cover', maskPosition: '100% 0%', maskRepeat: 'no-repeat' };

/** Home page: temple tower at dusk on the right, the mandala turning behind it. On phones the photo is above the text. */
export const HomeBackdrop = () => (
  <div className="absolute inset-x-0 top-0 h-80 sm:h-[26rem] xl:h-full overflow-hidden [mask-image:linear-gradient(#000_60%,transparent)]">
    <TempleImage src="/images/temple/hero-gopuram.webp" alt="" loading="eager" fetchPriority="high" className="w-full h-full object-cover object-[100%_0%]" />
    <div className="absolute inset-0 overflow-hidden" style={SKY}><TurningMandala className="right-[-3%] top-[-16%] h-[88%] aspect-square opacity-40" /></div>
  </div>
);

/** Every other page: plain dark band, mandala in the right corner and a gold line below */
export const PageBackdrop = () => (
  <>
    <TurningMandala className="-right-28 -top-28 w-64 h-64 md:-right-24 md:-top-24 md:w-[26rem] md:h-[26rem] opacity-30" />
    <div className="gold-line absolute bottom-0 inset-x-0" />
  </>
);
