import { startsIn } from '@/lib/streams';
import { useLanguage } from '@/providers/LanguageProvider';

/** { title, when, countdown } of a stream in the chosen language */
export function useStreamText() {
  const { lang, tx, name, dayText } = useLanguage();
  return s => {
    const start = new Date(s.start), minutes = Math.max(1, Math.ceil(startsIn(s) / 60e3)), days = Math.floor(minutes / 1440), hours = Math.floor(minutes / 60) % 24;
    const part = (n, one, many, ta) => n > 0 && tx(`${n} ${n === 1 ? one : many}`, `${n} ${ta}`);
    const left = [part(days, 'day', 'days', 'நாள்'), part(hours, 'hour', 'hours', 'மணி நேரம்'), !days && part(minutes % 60, 'minute', 'minutes', 'நிமிடம்')].filter(Boolean).join(' ');
    return {
      title: name(s, 'title', 'title_ta'),
      when: `${dayText(start, { weekday: 'long', day: 'numeric', month: 'long' })}, ${start.toLocaleTimeString(lang === 'ta' ? 'ta-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit' })}`,
      countdown: tx(`Starts in ${left}`, `தொடங்க இன்னும் ${left}`),
    };
  };
}
