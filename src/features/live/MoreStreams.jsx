import { useState } from 'react';
import { SectionHeading } from '@/components/shared';
import { Button, Icon } from '@/components/ui';
import { youtubeId } from '@/lib/streams';
import { useLanguage } from '@/providers/LanguageProvider';
import { useStreamText } from './useStreamText';

const FIRST = 6;

export function ComingStreams({ list }) {
  const textOf = useStreamText();
  return (
    <section>
      <SectionHeading title={['Coming streams', 'அடுத்து வரும் நேரலைகள்']} />
      <ul className="card mt-6 px-5 md:px-7">{list.map(s => { const { title, when } = textOf(s); return <li key={s.id} className="border-t border-sandal py-4 first:border-0 sm:flex sm:items-baseline sm:justify-between sm:gap-6"><b className="block text-lg leading-snug text-temple-900">{title}</b><span className="text-stone-700 sm:text-right">{when}</span></li>; })}</ul>
    </section>
  );
}

/** Earlier streams that can still be seen on YouTube. A click opens the video in its own card. */
export function Recordings({ list }) {
  const { tx, name, dayText } = useLanguage(), [playing, setPlaying] = useState(''), [all, setAll] = useState(false);
  return (
    <section>
      <SectionHeading title={['Watch again', 'மீண்டும் பார்க்க']} text={['Earlier poojas streamed from the temple.', 'கோயிலிலிருந்து முன்பு நேரலையில் வந்த பூஜைகள்.']} />
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(all ? list : list.slice(0, FIRST)).map(s => {
          const id = youtubeId(s.url), title = name(s, 'title', 'title_ta');
          return (
            <li key={s.id} className="card overflow-hidden">
              <div className="relative aspect-video bg-temple-900">
                {playing === s.id ? <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
                  : <button type="button" onClick={() => setPlaying(s.id)} aria-label={tx(`Watch: ${title}`, `பார்க்க: ${title}`)} className="group absolute inset-0 h-full w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own picture of the video */}
                    <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-gold-400 text-temple-900 transition group-hover:scale-105"><Icon name="play" className="ml-0.5 h-6 w-6" /></span></span></button>}
              </div>
              <div className="p-5"><h3 className="text-lg font-bold leading-snug text-temple-900">{title}</h3><p className="text-stone-700">{dayText(new Date(s.start), { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
            </li>
          );
        })}
      </ul>
      {!all && list.length > FIRST && <Button variant="outline" className="mt-6" onClick={() => setAll(true)}>{tx('Show all', 'அனைத்தும் காட்டு')}</Button>}
    </section>
  );
}
