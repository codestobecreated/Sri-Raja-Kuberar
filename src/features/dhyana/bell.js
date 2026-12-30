let audio;

/** Rings a temple bell with WebAudio – no sound file needed. */
export function ringBell() {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const start = audio.currentTime;
    for (const [frequency, volume] of [[523, 0.5], [1046, 0.25], [1568, 0.12]]) {
      const tone = audio.createOscillator(), gain = audio.createGain();
      tone.frequency.value = frequency;
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 4);
      tone.connect(gain).connect(audio.destination);
      tone.start(start);
      tone.stop(start + 4);
    }
  } catch { /* no sound on this device */ }
}
