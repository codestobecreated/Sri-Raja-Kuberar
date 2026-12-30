// Live streams, as staff save them in the admin panel: { id, title, title_ta, start: '2026-12-31T06:30' (Chennai time), hours, url, ended }
import { templeTime } from './time';

const HOUR = 3600e3;
export const DEFAULT_HOURS = 2;

/** The id in any kind of YouTube link (watch, live, share, embed), or '' */
export const youtubeId = url => (String(url || '').match(/^https:\/\/(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|live\/|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})(?![\w-])/) || [])[1] || '';
export const webLink = url => (/^https:\/\//.test(url || '') ? url : '');

/** ms until the start; negative once it has started */
export const startsIn = (s, now = templeTime()) => new Date(s.start) - now;
/** 'ahead' | 'live' | 'over' */
export function stageOf(s, now = templeTime()) {
  const left = startsIn(s, now);
  if (s.ended) return 'over';
  return left > 0 ? 'ahead' : -left < (+s.hours || DEFAULT_HOURS) * HOUR ? 'live' : 'over';
}

/** → { live, ahead: [next first], past: [recordings on YouTube, newest first] } */
export function sortStreams(list, now = templeTime()) {
  const known = list.filter(s => s?.start && !isNaN(new Date(s.start))).sort((a, b) => a.start.localeCompare(b.start)), at = stage => known.filter(s => stageOf(s, now) === stage);
  return { live: at('live').at(-1) || null, ahead: at('ahead'), past: at('over').filter(s => youtubeId(s.url)).reverse() };
}

/** Google Calendar with the stream filled in */
export function calendarLink(title, s, pageUrl) {
  const utc = ms => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, ''), start = Date.parse(`${s.start.slice(0, 16)}:00+05:30`);
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${utc(start)}/${utc(start + (+s.hours || DEFAULT_HOURS) * HOUR)}`, details: pageUrl })}`;
}
