import { useState } from 'react';
import { Icon, TempleImage } from '@/components/ui';
import { webLink, youtubeId } from '@/lib/streams';
import { useLanguage } from '@/providers/LanguageProvider';

const POSTER = '/images/temple/murugan-darshan.jpg';
const Poster = ({ dim }) => <TempleImage src={POSTER} alt="" loading="eager" className={`h-full w-full object-cover object-[50%_35%] ${dim ? 'opacity-60' : ''}`} />;
const PLAY = <span className="grid h-20 w-20 place-items-center rounded-full bg-gold-400 text-temple-900 shadow-xl transition group-hover:scale-105"><Icon name="play" className="ml-1 h-9 w-9" /></span>;

/** The video, loaded from YouTube only after a click. Without a link it is the temple's photo. */
export function Player({ url, title }) {
  const { tx } = useLanguage(), [playing, setPlaying] = useState(false), id = youtubeId(url), label = tx(`Watch: ${title}`, `பார்க்க: ${title}`), other = !id && webLink(url);
  return (
    <div className="relative aspect-video overflow-hidden rounded-card border border-gold-400/40 bg-black">
      {id && playing ? <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : id ? <button type="button" onClick={() => setPlaying(true)} aria-label={label} className="group absolute inset-0 h-full w-full"><Poster dim /><span className="absolute inset-0 grid place-items-center">{PLAY}</span></button>
          : other ? <a href={other} target="_blank" rel="noopener" aria-label={label} className="group absolute inset-0 block"><Poster dim /><span className="absolute inset-0 grid place-items-center">{PLAY}</span></a>
            : <Poster />}
    </div>
  );
}
