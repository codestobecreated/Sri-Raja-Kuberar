'use client';
import { PageHero, WhatsAppButton } from '@/components/shared';
import { Button } from '@/components/ui';
import { useInterval } from '@/hooks/useBrowser';
import { useConnection } from '@/hooks/useStore';
import { useStreams } from '@/hooks/useStreams';
import { formatDate } from '@/lib/format';
import { refreshState } from '@/lib/store/sync';
import { calendarLink, webLink } from '@/lib/streams';
import { useLanguage } from '@/providers/LanguageProvider';
import { FromHome } from './FromHome';
import { ComingStreams, Recordings } from './MoreStreams';
import { Player } from './Player';
import { useStreamText } from './useStreamText';

const TITLE = 'mt-2 text-2xl md:text-[2rem] font-bold leading-snug text-white text-balance';

/** Beside the player: what is on now, what comes next, or that nothing is announced */
function About({ live, next }) {
  const { tx } = useLanguage(), textOf = useStreamText(), s = live || next;
  if (!s) return (
    <>
      <h2 className={TITLE.replace('mt-2 ', '')}>{tx('There is no live stream right now', 'இப்போது நேரலை இல்லை')}</h2>
      <p className="mt-3 text-lg leading-relaxed text-stone-200">{tx('When the temple streams a pooja, you can watch it here. Ask us when the next one is.', 'கோயிலில் பூஜை நேரலையாகும்போது இங்கே பார்க்கலாம். அடுத்த நேரலை எப்போது என்று எங்களிடம் கேளுங்கள்.')}</p>
      <WhatsAppButton text="Vanakkam, when is the next live darshan?" className="mt-6">{tx('Ask on WhatsApp', 'WhatsApp-இல் கேட்க')}</WhatsAppButton>
    </>
  );
  const { title, when, countdown } = textOf(s);
  return live ? (
    <>
      <p className="inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-1.5 font-bold text-white"><span className="pulse-dot h-2.5 w-2.5 rounded-full bg-white" /> {tx('Live now', 'நேரலையில்')}</p>
      <h2 className={TITLE.replace('mt-2', 'mt-4')}>{title}</h2>
      <p className="mt-3 text-lg leading-relaxed text-stone-200">{webLink(s.url) ? tx('Touch the picture to watch.', 'பார்க்க படத்தைத் தொடவும்.') : tx('The video will be here in a moment.', 'வீடியோ சிறிது நேரத்தில் இங்கே வரும்.')}</p>
      <Button href="/poojas" className="mt-6">{tx('Book a pooja in your name', 'உங்கள் பெயரில் பூஜை பதிவு செய்ய')}</Button>
    </>
  ) : (
    <>
      <p className="text-lg font-semibold text-gold-300">{tx('Next live stream', 'அடுத்த நேரலை')}</p>
      <h2 className={TITLE}>{title}</h2>
      <p className="mt-3 text-lg leading-relaxed text-stone-200">{when}<b className="block text-gold-200">{countdown}</b></p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={calendarLink(title, s, `${window.location.origin}/live`)}>{tx('Add to my calendar', 'என் நாள்காட்டியில் சேர்க்க')}</Button>
        <WhatsAppButton text={`Vanakkam, please remind me before the live stream: ${s.title}, ${formatDate(new Date(s.start))}.`} className="">{tx('Ask for a reminder', 'நினைவூட்டச் சொல்ல')}</WhatsAppButton>
      </div>
    </>
  );
}

export function LivePage() {
  const { t, tx } = useLanguage(), { live, ahead, past } = useStreams(), checking = useConnection() === 'checking', textOf = useStreamText(), s = live || ahead[0], coming = live ? ahead : ahead.slice(1);
  useInterval(() => { if (!document.hidden) refreshState(); }, 60e3); // a link that staff add late, or a stream that starts early
  return (
    <>
      <PageHero title={t('live')} subtitle={tx('See the poojas of the temple as they happen, from wherever you are.', 'கோயில் பூஜைகளை நீங்கள் இருக்கும் இடத்திலிருந்தே நேரலையில் பாருங்கள்.')} crumbs={[[t('live')]]}>
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8"><Player key={s?.id || 'none'} url={live?.url} title={s ? textOf(s).title : ''} /></div>
          <div role="status" className="min-w-0 lg:col-span-4">{!s && checking ? <p className="text-lg text-stone-200">{tx('Looking for the live stream…', 'நேரலையைத் தேடுகிறது…')}</p> : <About live={live} next={ahead[0]} />}</div>
        </div>
      </PageHero>
      {(coming.length > 0 || past.length > 0) && (
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid gap-12 md:gap-16">
          {coming.length > 0 && <ComingStreams list={coming} />}
          {past.length > 0 && <Recordings list={past} />}
        </div>
      )}
      <FromHome />
    </>
  );
}
