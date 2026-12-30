import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/providers/LanguageProvider';

const YOUTUBE = 'https://www.youtube-nocookie.com', PAUSED = 2;
const touched = () => !!navigator.userActivation?.hasBeenActive;

/**
 * The running stream on the home page. It plays by itself while it is on screen and stops when the visitor scrolls on.
 * Browsers allow sound only after the first tap, click or key on the page: until then it plays without sound and offers a button.
 */
export function LiveVideo({ id, title }) {
  const { tx } = useLanguage(), box = useRef(null), frame = useRef(null), triedAt = useRef(0);
  const [seen, setSeen] = useState(false), [inView, setInView] = useState(false), [ready, setReady] = useState(false); // seen: loaded only when the visitor gets there
  const [allowed, setAllowed] = useState(false), [wanted, setWanted] = useState(true), sound = allowed && wanted;
  const tell = message => frame.current?.contentWindow?.postMessage(JSON.stringify({ id: 'live', channel: 'widget', ...message }), YOUTUBE);
  const call = func => tell({ event: 'command', func, args: [] });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.5 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => { // the first tap anywhere on the page
    const check = () => { if (touched()) { setAllowed(true); stop(); } }, events = ['pointerup', 'click', 'keyup'];
    const stop = () => events.forEach(name => window.removeEventListener(name, check, true));
    events.forEach(name => window.addEventListener(name, check, true));
    check();
    return stop;
  }, []);

  useEffect(() => { // YouTube answers once its player listens
    if (!seen) return undefined;
    const greet = setInterval(() => tell({ event: 'listening' }), 400);
    function onMessage(e) {
      if (e.origin !== YOUTUBE || e.source !== frame.current?.contentWindow) return;
      let data;
      try { data = JSON.parse(e.data); } catch { return; }
      clearInterval(greet);
      if (data.event === 'onReady' || data.event === 'initialDelivery' || data.event === 'infoDelivery') setReady(true);
      // the browser stopped it because of the sound (some iPhones): go on without, the button stays
      if (data.info?.playerState === PAUSED && Date.now() - triedAt.current < 1500) { triedAt.current = 0; setWanted(false); call('mute'); call('playVideo'); }
    }
    window.addEventListener('message', onMessage);
    return () => { clearInterval(greet); window.removeEventListener('message', onMessage); };
  }, [seen]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!ready) return;
    if (!inView) { triedAt.current = 0; call('mute'); call('pauseVideo'); return; }
    call('playVideo');
    if (sound) { triedAt.current = Date.now(); call('unMute'); } else call('mute');
  }, [ready, inView, sound]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={box} className="relative aspect-video self-center bg-black">
      {seen && <iframe ref={frame} className="absolute inset-0 h-full w-full" title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
        src={`${YOUTUBE}/embed/${id}?${new URLSearchParams({ autoplay: 1, mute: 1, enablejsapi: 1, playsinline: 1, rel: 0, origin: window.location.origin })}`} />}
      {ready && <button type="button" onClick={() => { setAllowed(true); setWanted(!sound); }} className={`absolute left-3 top-3 rounded-full px-4 py-2 font-bold shadow-xl ${sound ? 'bg-black/70 text-white' : 'bg-gold-400 text-temple-900'}`}>{sound ? tx('Sound off', 'ஒலியை நிறுத்து') : tx('Turn on the sound', 'ஒலியுடன் கேட்க')}</button>}
    </div>
  );
}
