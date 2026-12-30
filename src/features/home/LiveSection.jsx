'use client';
import { AppLink, Button, Icon, Reveal, TempleImage } from '@/components/ui';
import { useStreamText } from '@/features/live/useStreamText';
import { useStreams } from '@/hooks/useStreams';
import { youtubeId } from '@/lib/streams';
import { useLanguage } from '@/providers/LanguageProvider';
import { LiveVideo } from './LiveVideo';

/** The stream that is running, the next one, or how live darshan works while none is announced */
export function LiveSection() {
  const { tx } = useLanguage(), { live, ahead } = useStreams(), textOf = useStreamText(), s = live || ahead[0];
  const { title, when, countdown } = s ? textOf(s) : { title: tx('Watch the poojas of the temple live', 'கோயில் பூஜைகளை நேரலையில் பாருங்கள்') };
  return (
    <section className="band py-11 md:py-16">
      <Reveal className="max-w-7xl mx-auto px-4">
        <div className="night-bg grid overflow-hidden rounded-card text-white lg:grid-cols-2">
          {live && youtubeId(live.url) ? <LiveVideo key={live.id} id={youtubeId(live.url)} title={title} /> : (
            <AppLink href="/live" aria-label={title} className="group relative block aspect-video lg:aspect-auto lg:min-h-[22rem]">
              <TempleImage src="/images/temple/murugan-darshan.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
              {live && <span className="absolute inset-0 grid place-items-center"><span className="grid h-20 w-20 place-items-center rounded-full bg-gold-400 text-temple-900 shadow-xl transition group-hover:scale-105"><Icon name="play" className="ml-1 h-9 w-9" /></span></span>}
            </AppLink>
          )}
          <div className="self-center p-6 md:p-10">
            <p className="flex items-center gap-2 text-lg font-semibold text-gold-300">{live && <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-red-500" />}{live ? tx('Live from the temple now', 'கோயிலிலிருந்து இப்போது நேரலையில்') : s ? tx('Next live stream', 'அடுத்த நேரலை') : tx('Live Darshan', 'நேரலை தரிசனம்')}</p>
            <h2 className="mt-2 text-2xl md:text-3xl font-bold leading-snug">{title}</h2>
            {!s && <p className="mt-2 text-lg leading-relaxed text-stone-200">{tx('When a pooja is streamed, you can watch it on this website from wherever you are.', 'பூஜை நேரலையாகும்போது, நீங்கள் எங்கிருந்தாலும் இந்த இணையதளத்தில் பார்க்கலாம்.')}</p>}
            {s && !live && <p className="mt-2 text-lg text-stone-200">{when}<b className="block text-gold-200">{countdown}</b></p>}
            <Button href="/live" className="mt-6">{live ? tx('Open the Live Darshan page', 'நேரலை பக்கத்தைத் திறக்க') : tx('See live darshan', 'நேரலை தரிசனம்')}</Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
