// ---------- Panchangam extras: Horai, Gowri, Tharabalam, Naal Kaati ----------
// Needs app.js (panchang(), NAKSHATRAS, NAKSHATRAS_EN). Times use a 6:00 AM sunrise for Chennai, so they are
// approximate. Connect a panchangam API (or edit in Admin › Content Manager) for almanac-exact values.

const fmtT = mins => { mins = ((mins % 1440) + 1440) % 1440; let h = Math.floor(mins / 60), m = mins % 60; const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${String(m).padStart(2, '0')} ${ap}`; };
const SUNRISE_MIN = 6 * 60;

// --- Subha Horai: 24 planetary hours from sunrise, first hour ruled by the weekday's lord (Chaldean order) ---
const HORAI_ORDER = ['Surya', 'Sukra', 'Budha', 'Chandra', 'Sani', 'Guru', 'Sevvai'];
const HORAI_TA = { Surya: 'சூரிய ஓரை', Sukra: 'சுக்கிர ஓரை', Budha: 'புதன் ஓரை', Chandra: 'சந்திர ஓரை', Sani: 'சனி ஓரை', Guru: 'குரு ஓரை', Sevvai: 'செவ்வாய் ஓரை' };
const HORAI_LORD = ['Surya', 'Chandra', 'Sevvai', 'Budha', 'Guru', 'Sukra', 'Sani']; // Sun..Sat
const HORAI_QUALITY = { Guru: 'good', Sukra: 'good', Budha: 'good', Chandra: 'good', Surya: 'neutral', Sevvai: 'bad', Sani: 'bad' };
const HORAI_USE = { Guru: 'Best for poojas, marriage talks, education', Sukra: 'Good for buying jewels, vehicles, celebrations', Budha: 'Good for studies, writing, business deals', Chandra: 'Good for travel and new ventures', Surya: 'Good for meeting officials; avoid new starts', Sevvai: 'Avoid auspicious starts; good for land matters', Sani: 'Avoid auspicious starts' };
function horai(date = new Date()) {
  let i = HORAI_ORDER.indexOf(HORAI_LORD[new Date(date).getDay()]);
  return [...Array(24)].map((_, h) => { const lord = HORAI_ORDER[(i + h) % 7], s = SUNRISE_MIN + h * 60;
    return { lord, ta: HORAI_TA[lord], q: HORAI_QUALITY[lord], use: HORAI_USE[lord], from: fmtT(s), to: fmtT(s + 60), start: s }; });
}

// --- Gowri Panchangam: 8 slots of 1½ hours by day and 8 by night ---
// SAMPLE TABLE – verify against the temple's almanac before going live (editable in Admin › Content Manager).
const GOWRI_NAMES = { Uthi: 'உத்தி', Amirtham: 'அமிர்தம்', Rogam: 'ரோகம்', Laabam: 'லாபம்', Dhanam: 'தனம்', Sugam: 'சுகம்', Soram: 'சோரம்', Visham: 'விஷம்' };
const GOWRI_GOOD = { Uthi: 'good', Amirtham: 'good', Laabam: 'good', Dhanam: 'good', Sugam: 'good', Rogam: 'bad', Soram: 'bad', Visham: 'bad' };
const GOWRI_CYCLE = ['Uthi', 'Amirtham', 'Rogam', 'Laabam', 'Dhanam', 'Sugam', 'Soram', 'Visham'];
const GOWRI_DAY_START = [0, 1, 6, 3, 2, 4, 5]; // Sun..Sat starting slot in the cycle (sample)
function gowri(date = new Date()) {
  const w = new Date(date).getDay(), slot = (start, base) => [...Array(8)].map((_, k) => { const n = GOWRI_CYCLE[(start + k) % 8], s = base + k * 90;
    return { name: n, ta: GOWRI_NAMES[n], q: GOWRI_GOOD[n], from: fmtT(s), to: fmtT(s + 90) }; });
  return { day: slot(GOWRI_DAY_START[w], SUNRISE_MIN), night: slot((GOWRI_DAY_START[w] + 4) % 8, SUNRISE_MIN + 720) };
}

// --- Tharabalam: count from birth star to today's star, grouped in nines ---
const TARA = [['Janma', 'ஜன்ம', 'neutral'], ['Sampat', 'சம்பத்', 'good'], ['Vipat', 'விபத்', 'bad'], ['Kshema', 'க்ஷேம', 'good'], ['Pratyak', 'ப்ரத்யக்', 'bad'], ['Sadhana', 'சாதக', 'good'], ['Naidhana', 'நைதன', 'bad'], ['Mitra', 'மித்ர', 'good'], ['Parama Mitra', 'பரம மித்ர', 'good']];
function tharabalam(birthNak, date = new Date()) {
  const today = panchang(date).nkIndex, count = ((today - birthNak + 27) % 27) + 1, t = TARA[(count - 1) % 9];
  return { count, name: t[0], ta: t[1], q: t[2], todayNak: today };
}

// --- Naal Kaati: fasting days, holidays, Panchami specials ---
const VIRADHAM = { Ekadasi: ['ஏகாதசி விரதம்', 'Vishnu'], Thrayodasi: ['பிரதோஷ விரதம்', 'Shiva'], Sashti: ['சஷ்டி விரதம்', 'Murugan'], Amavasai: ['அமாவாசை விரதம்', 'Pitru tharpanam'], Pournami: ['பௌர்ணமி விரதம்', 'Girivalam / Satyanarayana'] };
// SAMPLE holiday list (Tamil Nadu) – confirm against the official government list each year.
const HOLIDAYS = { '2026-12-25': 'Christmas', '2027-01-01': 'New Year', '2027-01-15': 'Pongal (Thai Pongal)', '2027-01-16': 'Thiruvalluvar Day', '2027-01-17': 'Uzhavar Thirunal', '2027-01-26': 'Republic Day' };
// SAMPLE Subha Muhurtham dates – replace with the temple priest's list.
const MUHURTHAM = [
  { date: '2026-12-07', time: '6:00 – 7:30 AM', use: 'Marriage, Griha Pravesam' }, { date: '2026-12-11', time: '7:30 – 9:00 AM', use: 'Marriage, Upanayanam' },
  { date: '2026-12-14', time: '9:00 – 10:30 AM', use: 'Griha Pravesam, new business' }, { date: '2026-12-21', time: '6:00 – 7:30 AM', use: 'Marriage' },
  { date: '2027-01-20', time: '7:30 – 9:00 AM', use: 'Marriage, Seemantham' }, { date: '2027-01-27', time: '6:00 – 7:30 AM', use: 'Marriage, Griha Pravesam' },
  { date: '2027-02-03', time: '9:00 – 10:30 AM', use: 'Marriage, Kumbabishekam' }, { date: '2027-02-10', time: '7:30 – 9:00 AM', use: 'Griha Pravesam' }
];
function naalKaati(date = new Date()) {
  const d = new Date(date), p = panchang(d), iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fasting = [];
  if (VIRADHAM[p.thithi]) fasting.push({ en: p.thithi === 'Thrayodasi' ? 'Pradosham' : p.thithi, ta: VIRADHAM[p.thithi][0], note: VIRADHAM[p.thithi][1] });
  if (p.thithi === 'Chaturthi' && p.paksha === 'Krishna') fasting.push({ en: 'Sankatahara Chaturthi', ta: 'சங்கடஹர சதுர்த்தி', note: 'Vinayagar' });
  if (p.nakshatra === 'Krittika') fasting.push({ en: 'Kiruthigai', ta: 'கிருத்திகை விரதம்', note: 'Murugan' });
  const panchami = p.thithi === 'Panchami' ? { en: (p.paksha === 'Shukla' ? 'Valarpirai' : 'Theipirai') + ' Panchami', ta: (p.paksha === 'Shukla' ? 'வளர்பிறை' : 'தேய்பிறை') + ' பஞ்சமி', note: 'Varahi Amman worship – special abhishekam' } : null;
  return { iso, p, fasting, holiday: HOLIDAYS[iso] || (d.getDay() === 0 ? 'Sunday' : null), panchami, muhurtham: MUHURTHAM.find(m => m.date === iso) || null };
}
const Q_CLASS = { good: 'bg-emerald-50 border-emerald-200 text-emerald-800', bad: 'bg-red-50 border-red-200 text-red-700', neutral: 'bg-amber-50 border-amber-200 text-amber-800' };
const Q_LABEL = { good: 'Good · நல்லது', bad: 'Avoid · தவிர்க்கவும்', neutral: 'Neutral · சாதாரணம்' };
