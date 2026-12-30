// Panchangam. Thithi, nakshatra, sunrise and sunset are calculated (sky.js) for the temple. Horai, Gowri, Rahu Kalam, Yamagandam and
// Kuligai count from 6:00 AM all year, as printed Tamil calendars do.
import { NAKSHATRAS, NAKSHATRAS_EN } from '@/data/astrology';
import { HOLIDAYS, HOLIDAYS_TA, MUHURTHAM } from '@/data/almanac';
import { skyAt, sunTimes } from './sky';
import { isoOf, templeTime } from './time';

const THITHIS = ['Prathamai', 'Dwitiyai', 'Tritiyai', 'Chaturthi', 'Panchami', 'Sashti', 'Saptami', 'Ashtami', 'Navami', 'Dasami', 'Ekadasi', 'Dwadasi', 'Thrayodasi', 'Chaturdasi'];
const THITHIS_TA = ['பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி', 'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி'];
// Sunday … Saturday
const RAHU = ['4:30 – 6:00 PM', '7:30 – 9:00 AM', '3:00 – 4:30 PM', '12:00 – 1:30 PM', '1:30 – 3:00 PM', '10:30 AM – 12:00 PM', '9:00 – 10:30 AM'];
const YAMA = ['12:00 – 1:30 PM', '10:30 AM – 12:00 PM', '9:00 – 10:30 AM', '7:30 – 9:00 AM', '6:00 – 7:30 AM', '3:00 – 4:30 PM', '1:30 – 3:00 PM'];
const GULI = ['3:00 – 4:30 PM', '1:30 – 3:00 PM', '12:00 – 1:30 PM', '10:30 AM – 12:00 PM', '9:00 – 10:30 AM', '7:30 – 9:00 AM', '6:00 – 7:30 AM'];
const NALLA = ['7:30 – 8:30 AM', '6:30 – 7:30 AM', '7:30 – 8:30 AM', '9:30 – 10:30 AM', '10:30 – 11:30 AM', '9:30 – 10:30 AM', '7:30 – 8:30 AM'];
const DAYS_TA = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];

const STAR = 360 / 27, HOUR = 36e5;
const thithiIndex = ms => Math.floor(skyAt(ms).elongation / 12);
const starIndex = ms => Math.floor(skyAt(ms).star / STAR);
const nameOfThithi = i => (i === 14 ? ['Pournami', 'பௌர்ணமி'] : i === 29 ? ['Amavasai', 'அமாவாசை'] : [THITHIS[i % 15], THITHIS_TA[i % 15]]);

/** Thithi, nakshatra and the day's good and bad hours, taken at sunrise. */
export function panchang(date) {
  const { rise, set } = sunTimes(date), ti = thithiIndex(rise), nkIndex = starIndex(rise), w = date.getDay();
  const [thithi, thithi_ta] = nameOfThithi(ti);
  return {
    thithi, thithi_ta, paksha: ti < 15 ? 'Shukla' : 'Krishna',
    nakshatra: NAKSHATRAS_EN[nkIndex], nakshatra_ta: NAKSHATRAS[nkIndex], nkIndex,
    rahu: RAHU[w], yama: YAMA[w], guli: GULI[w], nalla: NALLA[w],
    day_ta: DAYS_TA[w], sunrise: clockOf(rise), sunset: clockOf(set),
  };
}

/** Moment at which `index` (thithi or star) is no longer what it was at `from`, to the minute */
function endOf(index, from) {
  const now = index(from);
  let low = from, high = from;
  while (index(high) === now) { low = high; high += HOUR; }
  while (high - low > 3e4) { const mid = (low + high) / 2; if (index(mid) === now) low = mid; else high = mid; }
  return high;
}

/** Thithis and nakshatras of a day, sunrise to sunrise: [{ en, ta, until: '2:59 PM' or null when it lasts to the next sunrise, afterMidnight }] */
export function changesOfDay(date) {
  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  const from = sunTimes(date).rise, to = sunTimes(next).rise;
  const parts = (index, nameOf) => {
    const list = [];
    for (let at = from; at < to;) {
      const [en, ta] = nameOf(index(at)), end = endOf(index, at);
      list.push({ en, ta, until: end < to ? clockOf(end) : null, afterMidnight: isoOf(templeTime(end)) !== isoOf(date) });
      at = end;
    }
    return list;
  };
  return { thithi: parts(thithiIndex, nameOfThithi), nakshatra: parts(starIndex, i => [NAKSHATRAS_EN[i], NAKSHATRAS[i]]) };
}

const MONTHS = [['Chithirai', 'சித்திரை'], ['Vaikasi', 'வைகாசி'], ['Aani', 'ஆனி'], ['Aadi', 'ஆடி'], ['Aavani', 'ஆவணி'], ['Purattasi', 'புரட்டாசி'], ['Aippasi', 'ஐப்பசி'], ['Karthigai', 'கார்த்திகை'], ['Margazhi', 'மார்கழி'], ['Thai', 'தை'], ['Maasi', 'மாசி'], ['Panguni', 'பங்குனி']];
/** Tamil month and its day; the month starts on the day the sun enters the sign before sunset: { en, ta, day } */
export function tamilDate(date) {
  const signOn = d => Math.floor(skyAt(sunTimes(d).set).sign / 30), sign = signOn(date), d = new Date(date);
  let day = 0;
  while (signOn(d) === sign) { day++; d.setDate(d.getDate() - 1); }
  return { en: MONTHS[sign][0], ta: MONTHS[sign][1], day };
}

/** Birth star at a moment in Indian time, birthStar('1990-05-14', '06:00') → { star: 0 – 26, padam: 1 – 4, rasi: 0 – 11 } */
export function birthStar(iso, time) {
  const moon = skyAt(Date.parse(`${iso}T${time}:00+05:30`)).star;
  return { star: Math.floor(moon / STAR), padam: Math.floor((moon % STAR) / (STAR / 4)) + 1, rasi: Math.floor(moon / 30) };
}

/** The stars of a calendar day in India, for a birth whose time is not known: [{ star, until: '2:14 PM', or null at the end of the day }] */
export function starsOfDate(iso) {
  const from = Date.parse(`${iso}T00:00:00+05:30`), to = from + 24 * HOUR, list = [];
  for (let at = from; at < to;) {
    const end = endOf(starIndex, at);
    list.push({ star: starIndex(at), until: end < to ? clockOf(end) : null });
    at = end;
  }
  return list;
}

/** The rasis a nakshatra lies in, with their padams: [{ rasi: 0, padams: '1' }, { rasi: 1, padams: '2 – 4' }] */
export function rasisOfStar(star) {
  const first = Math.floor((star * 4) / 9), last = Math.floor((star * 4 + 3) / 9);
  if (first === last) return [{ rasi: first, padams: '1 – 4' }];
  const inFirst = last * 9 - star * 4;
  return [{ rasi: first, padams: inFirst === 1 ? '1' : `1 – ${inFirst}` }, { rasi: last, padams: inFirst === 3 ? '4' : `${inFirst + 1} – 4` }];
}

/** The next `count` times the moon is in a nakshatra: [{ from: Date, to: Date }] in Chennai time; one that is running now is the first */
export function starTimes(star, count, now = Date.now()) {
  const list = [];
  for (let at = now; list.length < count;) {
    const running = starIndex(at) === star;
    let from = at;
    if (running && !list.length) while (starIndex(from - HOUR) === star) from -= HOUR; // began before now
    while (!running && starIndex(from) !== star) from = endOf(starIndex, from);
    if (running) from = startOf(from, star);
    const to = endOf(starIndex, from + 6e4);
    list.push({ from: templeTime(from), to: templeTime(to) });
    at = to + 20 * 24 * HOUR; // the moon needs about 27 days to come back
  }
  return list;
}
/** `at` lies less than an hour after the star began: the moment it began, to the minute */
function startOf(at, star) {
  let low = at - HOUR, high = at;
  while (high - low > 3e4) { const mid = (low + high) / 2; if (starIndex(mid) === star) high = mid; else low = mid; }
  return high;
}

/**
 * Special days of the temple on a date, in the names used on the site. Pradosham and Sashti go by the thithi at sunset,
 * the others by the one at sunrise.
 */
export function specialTypes(date) {
  const { set } = sunTimes(date), p = panchang(date), evening = nameOfThithi(thithiIndex(set))[0], types = [];
  if (evening === 'Thrayodasi') types.push('Pradosham');
  if (evening === 'Sashti') types.push('Sashti');
  if (['Ekadasi', 'Pournami', 'Amavasai'].includes(p.thithi)) types.push(p.thithi);
  if (p.nakshatra === 'Krittika') types.push('Kiruthigai');
  return types;
}

export const SUNRISE_MINUTES = 6 * 60;
function clock(minutes) {
  const m = ((minutes % 1440) + 1440) % 1440, h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}

/** A moment → '6:27 AM' in Chennai */
function clockOf(ms) { const t = templeTime(Math.round(ms / 6e4) * 6e4); return clock(t.getHours() * 60 + t.getMinutes()); }

// ---------- Subha Horai: 24 planetary hours from sunrise; the first is ruled by the weekday's lord ----------
const HORAI_ORDER = ['Surya', 'Sukra', 'Budha', 'Chandra', 'Sani', 'Guru', 'Sevvai'];
const HORAI_LORD = ['Surya', 'Chandra', 'Sevvai', 'Budha', 'Guru', 'Sukra', 'Sani']; // Sunday … Saturday
const HORAI = {
  Guru: { ta: 'குரு ஓரை', quality: 'good', use: 'Best for poojas, marriage talks, education', use_ta: 'பூஜை, திருமணப் பேச்சு, கல்விக்கு மிகச் சிறந்தது' },
  Sukra: { ta: 'சுக்கிர ஓரை', quality: 'good', use: 'Good for buying jewels, vehicles, celebrations', use_ta: 'நகை, வாகனம் வாங்க, விசேஷங்களுக்கு நல்லது' },
  Budha: { ta: 'புதன் ஓரை', quality: 'good', use: 'Good for studies, writing, business deals', use_ta: 'படிப்பு, எழுத்து, வியாபாரத்திற்கு நல்லது' },
  Chandra: { ta: 'சந்திர ஓரை', quality: 'good', use: 'Good for travel and new ventures', use_ta: 'பயணம், புதிய முயற்சிகளுக்கு நல்லது' },
  Surya: { ta: 'சூரிய ஓரை', quality: 'neutral', use: 'Good for meeting officials; avoid new starts', use_ta: 'அதிகாரிகளைச் சந்திக்க நல்லது; புதிய தொடக்கம் தவிர்க்கவும்' },
  Sevvai: { ta: 'செவ்வாய் ஓரை', quality: 'bad', use: 'Avoid auspicious starts; good for land matters', use_ta: 'சுப தொடக்கம் தவிர்க்கவும்; நில விஷயங்களுக்கு நல்லது' },
  Sani: { ta: 'சனி ஓரை', quality: 'bad', use: 'Avoid auspicious starts', use_ta: 'சுப தொடக்கம் தவிர்க்கவும்' },
};
export function horai(date) {
  const first = HORAI_ORDER.indexOf(HORAI_LORD[date.getDay()]);
  return Array.from({ length: 24 }, (_, h) => {
    const lord = HORAI_ORDER[(first + h) % 7], start = SUNRISE_MINUTES + h * 60;
    return { lord, ...HORAI[lord], start, minutes: 60, from: clock(start), to: clock(start + 60) };
  });
}

// ---------- Gowri Panchangam: 8 slots of 1½ hours by day and 8 by night ----------
// Compared with five published tables, which agree (one of them prints Soram for the last part of Saturday night).
const GOWRI = {
  U: ['Uthi', 'உத்தி', 'good'], A: ['Amirtham', 'அமிர்தம்', 'good'], R: ['Rogam', 'ரோகம்', 'bad'], L: ['Laabam', 'லாபம்', 'good'],
  D: ['Dhanam', 'தனம்', 'good'], S: ['Sugam', 'சுகம்', 'good'], O: ['Soram', 'சோரம்', 'bad'], V: ['Visham', 'விஷம்', 'bad'],
};
// Sunday … Saturday
const GOWRI_DAY = ['UARLDSOV', 'AVRLDSOU', 'RLDSOUVA', 'LDSOVUAR', 'DSOUAVRL', 'SOUVARLD', 'OUVARLDS'];
const GOWRI_NIGHT = ['DSOVUARL', 'SOUAVRLD', 'OUVARLDS', 'UARLDSOV', 'AVRLDSOU', 'RLDSOUVA', 'LDSOUVAR'];
export function gowri(date) {
  const slots = (week, base) => [...week[date.getDay()]].map((letter, k) => {
    const [name, ta, quality] = GOWRI[letter], from = base + k * 90;
    return { name, ta, quality, start: from, minutes: 90, from: clock(from), to: clock(from + 90) };
  });
  return { day: slots(GOWRI_DAY, SUNRISE_MINUTES), night: slots(GOWRI_NIGHT, SUNRISE_MINUTES + 720) };
}

// ---------- Tharabalam: count from the birth star to the day's star, in nines ----------
const TARA = [['Janma', 'ஜன்ம', 'neutral'], ['Sampat', 'சம்பத்', 'good'], ['Vipat', 'விபத்', 'bad'], ['Kshema', 'க்ஷேம', 'good'], ['Pratyak', 'ப்ரத்யக்', 'bad'], ['Sadhana', 'சாதக', 'good'], ['Naidhana', 'நைதன', 'bad'], ['Mitra', 'மித்ர', 'good'], ['Parama Mitra', 'பரம மித்ர', 'good']];
export function tharabalam(birthNak, date) {
  const todayNak = panchang(date).nkIndex, count = ((todayNak - birthNak + 27) % 27) + 1;
  const [name, ta, quality] = TARA[(count - 1) % 9];
  return { count, name, ta, quality, todayNak };
}

// ---------- Naal Kaati: fasting days, holidays, Panchami, Muhurtham ----------
const VIRADHAM = {
  Ekadasi: ['ஏகாதசி விரதம்', 'Vishnu', 'பெருமாள்'], Pradosham: ['பிரதோஷ விரதம்', 'Shiva', 'சிவன்'], Sashti: ['சஷ்டி விரதம்', 'Murugan', 'முருகன்'],
  Amavasai: ['அமாவாசை விரதம்', 'Pitru tharpanam', 'பித்ரு தர்ப்பணம்'], Pournami: ['பௌர்ணமி விரதம்', 'Girivalam / Satyanarayana', 'கிரிவலம், சத்யநாராயண பூஜை'],
  Kiruthigai: ['கிருத்திகை விரதம்', 'Murugan', 'முருகன்'],
};
export function naalKaati(date) {
  const p = panchang(date), iso = isoOf(date);
  const fasting = specialTypes(date).map(type => ({ en: type, ta: VIRADHAM[type][0], note: VIRADHAM[type][1], note_ta: VIRADHAM[type][2] }));
  if (p.thithi === 'Chaturthi' && p.paksha === 'Krishna') fasting.push({ en: 'Sankatahara Chaturthi', ta: 'சங்கடஹர சதுர்த்தி', note: 'Vinayagar', note_ta: 'விநாயகர்' });
  const waxing = p.paksha === 'Shukla';
  return {
    p, fasting,
    holiday: HOLIDAYS[iso] || (date.getDay() === 0 ? 'Sunday' : null),
    panchami: p.thithi === 'Panchami' ? { en: `${waxing ? 'Valarpirai' : 'Theipirai'} Panchami`, ta: `${waxing ? 'வளர்பிறை' : 'தேய்பிறை'} பஞ்சமி`, note: 'Varahi Amman worship, special abhishekam', note_ta: 'வாராஹி அம்மன் வழிபாடு, சிறப்பு அபிஷேகம்' } : null,
    muhurtham: MUHURTHAM.find(m => m.date === iso) || null,
  };
}

/** What is special about a day, as a list: { kind: 'fasting' | 'panchami' | 'holiday' | 'muhurtham', en, ta, note, note_ta } */
export const dayItems = ({ fasting, holiday, panchami, muhurtham }) => [
  ...fasting.map(f => ({ kind: 'fasting', ...f })),
  panchami && { kind: 'panchami', ...panchami },
  holiday && holiday !== 'Sunday' && { kind: 'holiday', en: holiday, ta: HOLIDAYS_TA[holiday], note: 'Holiday', note_ta: 'விடுமுறை' },
  muhurtham && { kind: 'muhurtham', en: 'Subha muhurtham', ta: 'சுப முகூர்த்தம்', note: `${muhurtham.time} · ${muhurtham.use}`, note_ta: `${muhurtham.time} · ${muhurtham.use_ta || muhurtham.use}` },
].filter(Boolean);

export const QUALITY_CLASS = { good: 'bg-emerald-50 border-emerald-200 text-emerald-800', bad: 'bg-red-50 border-red-200 text-red-700', neutral: 'bg-amber-50 border-amber-200 text-amber-800' };
export const QUALITY_LABEL = { good: ['Good', 'நல்லது'], bad: ['Avoid', 'தவிர்க்கவும்'], neutral: ['Neutral', 'சாதாரணம்'] };
