import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui';
import { useLanguage } from '@/providers/LanguageProvider';
import { Practice } from './Practice';
import { ringBell } from './bell';

const LENGTHS = [5, 11, 21, 30], BREATH = 10; // seconds of one breath, as the .breathe animation
const clock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/** Keeps the phone's screen on while `on`; browsers without it just go on */
function useScreenOn(on) {
  useEffect(() => {
    if (!on || !navigator.wakeLock) return;
    let lock, stopped = false;
    const keep = async () => {
      if (document.visibilityState !== 'visible') return; // the browser lets go of it when the page is hidden
      try { lock = await navigator.wakeLock.request('screen'); if (stopped) lock.release(); } catch { /* low battery */ }
    };
    keep();
    document.addEventListener('visibilitychange', keep);
    return () => { stopped = true; document.removeEventListener('visibilitychange', keep); lock?.release().catch(() => {}); };
  }, [on]);
}

export function MeditationTimer({ minutes, onMinutes }) {
  const { tx } = useLanguage(), end = useRef(0); // the clock time at which it ends: stays right when the phone slows the page down
  const [state, setState] = useState('idle'), [rest, setRest] = useState(0), [total, setTotal] = useState(0); // idle | running | paused | done; seconds left, and at the start
  const running = state === 'running', open = running || state === 'paused', left = open ? rest : minutes * 60;
  useScreenOn(running);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      setRest(seconds);
      if (seconds) return;
      setState('done');
      ringBell();
      navigator.vibrate?.([200, 100, 200]);
    }, 250);
    return () => clearInterval(timer);
  }, [running]);

  function toggle() {
    if (running) return setState('paused');
    if (!open) setTotal(left);
    end.current = Date.now() + left * 1000;
    setRest(left);
    setState('running');
    ringBell();
  }
  const breathIn = (total - left) % BREATH < BREATH / 2;
  return (
    <Practice
      circle={(
        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto grid place-items-center text-center">
          <div className={`absolute inset-0 rounded-full bg-gradient-to-b from-gold-300/40 to-temple-600/40 border border-gold-300/40 ${open ? 'breathe' : ''}`} style={{ animationPlayState: running ? 'running' : 'paused' }} />
          <div className="relative"><b role="timer" className="block text-5xl md:text-6xl tabular-nums text-gold-100">{clock(left)}</b><p className="mt-1 text-lg text-stone-200">{running ? (breathIn ? tx('Breathe in', 'மூச்சை இழுங்கள்') : tx('Breathe out', 'மூச்சை விடுங்கள்')) : state === 'paused' ? tx('Paused', 'நிறுத்தப்பட்டது') : state === 'done' ? tx('Completed', 'நிறைவடைந்தது') : tx('minutes', 'நிமிடங்கள்')}</p></div>
        </div>
      )}
      title={tx('Sit quietly and breathe slowly', 'அமைதியாக அமர்ந்து மெதுவாக மூச்சு விடுங்கள்')}
      text={tx('A bell rings at the start and at the end. Say “Om Saravanabhava” in your mind with each breath.', 'தொடக்கத்திலும் முடிவிலும் மணி ஒலிக்கும். ஒவ்வொரு மூச்சிலும் மனதில் “ஓம் சரவணபவ” சொல்லுங்கள்.')}>
      <div role="group" aria-label={tx('Minutes', 'நிமிடங்கள்')} className="mt-6 grid grid-cols-4 gap-2 max-w-md">{LENGTHS.map(m => <button key={m} type="button" disabled={open} aria-pressed={(open ? total / 60 : minutes) === m} onClick={() => { onMinutes(m); setState('idle'); }} className={`rounded-xl border py-2 leading-tight transition disabled:opacity-60 ${(open ? total / 60 : minutes) === m ? 'bg-gold-400 text-night-950 border-gold-400' : 'border-white/30 text-white hover:border-gold-300'}`}><b className="block text-xl">{m}</b><span className="text-sm">{tx('min', 'நிமிடம்')}</span></button>)}</div>
      <div className="mt-5 flex flex-wrap gap-3"><Button className="!px-10 text-lg" onClick={toggle}>{running ? tx('Pause', 'நிறுத்து') : state === 'paused' ? tx('Continue', 'தொடர்க') : tx('Begin', 'தொடங்கு')}</Button>{open && <Button variant="ghost" onClick={() => setState('idle')}>{tx('End', 'முடி')}</Button>}</div>
    </Practice>
  );
}
