import { IMG } from './images';

// Shown for a temple when given: address, mapUrl, hours (like TEMPLE_HOURS). The first temple has them from data/site.js and below.
export const TEMPLES = [
  { id: 'poonamallee', name: 'Sri Navapasana Raja Murugan Temple', name_ta: 'ஸ்ரீ நவபாஷாண ராஜ முருகன் கோயில்', city: 'Poonamallee, Chennai', city_ta: 'பூந்தமல்லி, சென்னை', img: IMG.temple, deity: 'Murugan', deity_ta: 'முருகப்பெருமான்',
    // SAMPLE TEXT – replace with the temple's own history
    history: 'Sri Navapasana Raja Murugan Temple is a Siddhar Peedam on Murugan Kovil Street, North Poonamallee, Chennai. Lord Murugan is worshipped here in the Navapashanam tradition of the Siddhars – a sacred compound of nine minerals. Daily abhishekam, Sashti and Kiruthigai poojas and Annadhanam are performed for devotees.',
    history_ta: 'சென்னை வடக்கு பூந்தமல்லி, முருகன் கோவில் தெருவில் உள்ள சித்தர் பீடம் ஸ்ரீ நவபாஷாண ராஜ முருகன் கோயில். ஒன்பது கனிமங்களின் புனிதச் சேர்க்கையான நவபாஷாணத்தின் சித்தர் மரபில் இங்கு முருகப்பெருமான் வழிபடப்படுகிறார். தினசரி அபிஷேகம், சஷ்டி, கிருத்திகை பூஜைகள், அன்னதானம் ஆகியவை பக்தர்களுக்காக நடைபெறுகின்றன.' },
  { id: 'varahi-salem', name: 'Sri Aadhi Varahi Temple', name_ta: 'ஸ்ரீ ஆதி வாராஹி கோயில்', city: 'Salem', city_ta: 'சேலம்', img: IMG.slider[0], deity: 'Varahi', deity_ta: 'வாராஹி அம்மன்',
    history: 'A powerful shrine of Goddess Varahi near Vazhapadi, Salem, known for continuous yagnas and Chandi homams performed by experienced Vedic priests.',
    history_ta: 'சேலம் வாழப்பாடி அருகில் உள்ள சக்தி வாய்ந்த வாராஹி அம்மன் சன்னதி. அனுபவமுள்ள வேத அர்ச்சகர்கள் நடத்தும் தொடர் யாகங்களுக்கும் சண்டி ஹோமங்களுக்கும் பெயர் பெற்றது.' }
];

// TODO confirm with the temple
export const TEMPLE_HOURS = [
  { en: 'Morning', ta: 'காலை', time: '6:00 AM – 12:30 PM', time_ta: '6:00 – 12:30' },
  { en: 'Evening', ta: 'மாலை', time: '4:00 PM – 9:00 PM', time_ta: '4:00 – 9:00' },
];

export const PRIESTS = [
  { name: 'Sivasri Ramanatha Sivachariyar', exp: 22, spec: 'Homam, Chandi Yagna', img: IMG.team[0] },
  { name: 'Sri Venkatesa Gurukkal', exp: 15, spec: 'Kubera Lakshmi Pooja', img: IMG.team[1] },
  { name: 'Sri Bala Subramania Sastrigal', exp: 18, spec: 'Navagraha Shanti', img: IMG.team[2] }
];
