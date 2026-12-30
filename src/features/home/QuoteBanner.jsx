import { Button, Icon, Mandala, Reveal, TempleImage } from '@/components/ui';
import { IMG } from '@/data/images';

export const QuoteBanner = () => (
  <section className="relative overflow-hidden text-white">
    <div className="absolute inset-0"><TempleImage src={IMG.marigold} alt="Lord Murugan with flower garlands" className="w-full h-full object-cover" /></div>
    <div className="absolute inset-0 bg-gradient-to-r from-temple-900/95 via-temple-900/85 to-temple-800/70" />
    <Reveal className="relative max-w-4xl mx-auto px-4 py-24 md:py-32 text-center">
      <div className="w-24 h-24 mx-auto"><Mandala /></div>
      <p className="font-tamil text-3xl md:text-5xl leading-relaxed text-gold-100 mt-8">“யாமிருக்க பயமேன்”</p>
      <p className="font-display text-xl md:text-2xl text-stone-200 mt-5">“Why fear, when I am here?” – Lord Murugan's assurance to every devotee</p>
      <div className="gold-line max-w-xs mx-auto mt-8" />
      <p className="mt-5 font-display text-2xl text-gold-200">Sri Navapasana Raja Murugan · Siddhar Peedam</p>
      <Button variant="ghost" href="/about" className="mt-8">About the temple <Icon name="arrow" className="w-4 h-4" /></Button>
    </Reveal>
  </section>
);
