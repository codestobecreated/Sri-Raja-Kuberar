import { useEffect, useRef, useState } from 'react';

/** The device's voice for a mantra: a Hindi one reads the Sanskrit letters, a Tamil one the Tamil letters. null: it has neither */
function speechOf(mantra) {
  const voices = window.speechSynthesis?.getVoices() || [], voiceFor = lang => voices.find(v => v.lang.toLowerCase().startsWith(lang));
  const hindi = voiceFor('hi'), tamil = voiceFor('ta');
  if (hindi) return { voice: hindi, text: mantra.text };
  return tamil && mantra.text_ta ? { voice: tamil, text: mantra.text_ta } : null;
}

/** Plays one mantra at a time, as often as asked: its recording, or else the device's voice. playing: { name, round, times } or null */
export function useMantraPlayer() {
  const [playing, setPlaying] = useState(null), stopSound = useRef(() => {});
  useEffect(() => {
    window.speechSynthesis?.getVoices(); // some browsers load their voices only after the first call
    return () => stopSound.current();
  }, []);

  function stop() {
    stopSound.current();
    stopSound.current = () => {};
    setPlaying(null);
  }
  /** → false when this device can't read it out */
  function play(mantra, times) {
    stop();
    const speech = mantra.audio ? null : speechOf(mantra);
    if (!mantra.audio && !speech) return false;
    let round = 1;
    const next = start => () => {
      if (round >= times) return stop();
      round++;
      setPlaying({ name: mantra.name, round, times });
      start();
    };
    setPlaying({ name: mantra.name, round, times });
    if (speech) {
      const say = () => {
        const words = new SpeechSynthesisUtterance(speech.text.replaceAll('\n', ', '));
        words.voice = speech.voice;
        words.lang = speech.voice.lang;
        words.rate = 0.75;
        words.onend = next(say);
        words.onerror = stop;
        stopSound.current = () => { words.onend = words.onerror = null; speechSynthesis.cancel(); };
        speechSynthesis.speak(words);
      };
      say();
    } else {
      const sound = new Audio(mantra.audio), start = () => { sound.currentTime = 0; sound.play().catch(stop); };
      sound.onended = next(start);
      sound.onerror = stop;
      stopSound.current = () => { sound.onended = sound.onerror = null; sound.pause(); };
      sound.play().catch(stop);
    }
    return true;
  }
  return { playing, play, stop };
}
