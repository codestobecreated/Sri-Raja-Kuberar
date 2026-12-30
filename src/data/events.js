import { IMG } from './images';

export const EVENTS = [
  { id: 'brahmotsavam', name: 'Brahmotsavam 2027', ta: 'பிரம்மோற்சவம் 2027', date: '2027-01-14', seats: 500, left: 132, price: 0, img: '/images/events/brahmotsavam-ther.webp',
    desc: 'The great yearly festival of the temple, held for Lord Murugan. Come with your family.', desc_ta: 'முருகப்பெருமானுக்கு ஆண்டுதோறும் நடக்கும் பெருவிழா. குடும்பத்துடன் வாருங்கள்.' },
  { id: 'kumbabishekam', dakshinai: true, name: 'Maha Kumbabishekam', ta: 'மகா கும்பாபிஷேகம்', date: '2027-03-21', seats: 1000, left: 640, price: 0, img: '/images/events/kumbabishekam.webp',
    desc: 'The consecration of the temple. Holy water from the yagasala is poured over the kalasams of the gopuram.', desc_ta: 'கோவிலின் குடமுழுக்கு. யாகசாலையில் பூஜித்த புனித நீர் கோபுரக் கலசங்களுக்கு ஊற்றப்படும்.' },
  { id: 'lakshmi-homam', dakshinai: true, name: 'Sri Maha Lakshmi Kubera Homam (Seated)', ta: 'ஸ்ரீ மகாலட்சுமி குபேர ஹோமம்', date: '2026-12-25', seats: 108, left: 9, price: 2100, img: IMG.homam,
    desc: 'Sit at the homam yourself; the sankalpam is made in your name.', desc_ta: 'நீங்களே ஹோமத்தில் அமரலாம்; உங்கள் பெயரில் சங்கல்பம் செய்யப்படும்.' }
];

// Not used any more: staff enter the live streams in the admin panel (Live), see src/lib/streams.js
export const LIVE = [];
