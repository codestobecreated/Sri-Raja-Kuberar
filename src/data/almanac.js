// Holidays and Muhurtham dates shown in the panchangam and calendar
// SAMPLE holiday list (Tamil Nadu) – confirm against the official government list each year.
export const HOLIDAYS = { '2026-12-25': 'Christmas', '2027-01-01': 'New Year', '2027-01-15': 'Pongal (Thai Pongal)', '2027-01-16': 'Thiruvalluvar Day', '2027-01-17': 'Uzhavar Thirunal', '2027-01-26': 'Republic Day' };
export const HOLIDAYS_TA = { Christmas: 'கிறிஸ்துமஸ்', 'New Year': 'புத்தாண்டு', 'Pongal (Thai Pongal)': 'தைப்பொங்கல்', 'Thiruvalluvar Day': 'திருவள்ளுவர் தினம்', 'Uzhavar Thirunal': 'உழவர் திருநாள்', 'Republic Day': 'குடியரசு தினம்' };
// SAMPLE Subha Muhurtham dates – replace with the temple priest's list.
export const MUHURTHAM = [
  { date: '2026-12-07', time: '6:00 – 7:30 AM', use: 'Marriage, Griha Pravesam', use_ta: 'திருமணம், கிரகப்பிரவேசம்' }, { date: '2026-12-11', time: '7:30 – 9:00 AM', use: 'Marriage, Upanayanam', use_ta: 'திருமணம், உபநயனம்' },
  { date: '2026-12-14', time: '9:00 – 10:30 AM', use: 'Griha Pravesam, new business', use_ta: 'கிரகப்பிரவேசம், புதிய தொழில்' },
  { date: '2027-01-20', time: '7:30 – 9:00 AM', use: 'Marriage, Seemantham', use_ta: 'திருமணம், சீமந்தம்' }, { date: '2027-01-27', time: '6:00 – 7:30 AM', use: 'Marriage, Griha Pravesam', use_ta: 'திருமணம், கிரகப்பிரவேசம்' },
  { date: '2027-02-03', time: '9:00 – 10:30 AM', use: 'Marriage, Kumbabishekam', use_ta: 'திருமணம், கும்பாபிஷேகம்' }, { date: '2027-02-10', time: '7:30 – 9:00 AM', use: 'Griha Pravesam', use_ta: 'கிரகப்பிரவேசம்' }
];

// Murugan festivals, from the site's own panchangam (star or thithi at sunrise). Confirm with the priest; add each new year.
export const FESTIVALS = [
  { date: '2027-01-22', en: 'Thai Poosam', ta: 'தைப்பூசம்', note: 'The day Goddess Parvati gave the Vel to Murugan', note_ta: 'அன்னை பார்வதி முருகனுக்கு வேல் அளித்த நாள்' },
  { date: '2027-03-22', en: 'Panguni Uthiram', ta: 'பங்குனி உத்திரம்', note: 'The wedding day of Murugan and Deivanai', note_ta: 'முருகன் தெய்வானை திருக்கல்யாண நாள்' },
  { date: '2027-05-20', en: 'Vaikasi Visakam', ta: 'வைகாசி விசாகம்', note: 'The birth star of Murugan', note_ta: 'முருகன் அவதரித்த நட்சத்திர நாள்' },
  { date: '2027-11-04', en: 'Kanda Sashti (Soorasamharam)', ta: 'கந்த சஷ்டி (சூரசம்ஹாரம்)', note: 'The victory of Murugan over Soorapadman', note_ta: 'முருகன் சூரபத்மனை வென்ற நாள்' },
];
