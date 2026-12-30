// What the Nakshatra Remedies page says about a birth star. Traditions differ: have the temple's priest check both lists.

// Presiding deity (adhi devata) of each nakshatra, Ashwini … Revati, from the Vedic list: [English, Tamil]
export const STAR_DEITIES = [
  ['Ashwini Devas', 'அசுவினி தேவர்கள்'], ['Yama', 'யமன்'], ['Agni', 'அக்னி'], ['Brahma', 'பிரம்மா'], ['Chandra', 'சந்திரன்'], ['Rudra', 'ருத்திரன்'],
  ['Aditi', 'அதிதி'], ['Brihaspati', 'பிரகஸ்பதி'], ['Adisesha (Naga)', 'ஆதிசேஷன் (நாகர்)'], ['The Pitrus', 'பித்ருக்கள்'], ['Bhaga', 'பகன்'], ['Aryaman', 'அர்யமான்'],
  ['Surya (Savitr)', 'சூரியன் (சவிதா)'], ['Vishwakarma', 'விஸ்வகர்மா'], ['Vayu', 'வாயு'], ['Indra and Agni', 'இந்திரன், அக்னி'], ['Mitra', 'மித்திரன்'], ['Indra', 'இந்திரன்'],
  ['Nirriti', 'நிருதி'], ['Apas (the waters)', 'அப்பு (நீர்)'], ['The Vishvedevas', 'விஸ்வதேவர்கள்'], ['Maha Vishnu', 'மகாவிஷ்ணு'], ['The eight Vasus', 'அஷ்ட வசுக்கள்'], ['Varuna', 'வருணன்'],
  ['Aja Ekapada', 'அஜ ஏகபாதர்'], ['Ahirbudhnya', 'அஹிர்புத்ன்யர்'], ['Pushan', 'பூஷா'],
];

// The nine planets rule the nakshatras in this order, three times over. deity: whom to worship; poojas: ids of the temple's poojas, best first
const LORDS = [
  { en: 'Ketu', ta: 'கேது', deity: 'Vinayagar', deity_ta: 'விநாயகர்', day: 'Sankatahara Chaturthi', day_ta: 'சங்கடஹர சதுர்த்தி', poojas: ['navagraha-shanti', 'annadhanam-archana', 'sashti-abhishekam'] },
  { en: 'Sukran (Venus)', ta: 'சுக்கிரன்', deity: 'Mahalakshmi', deity_ta: 'மகாலட்சுமி', day: 'Friday', day_ta: 'வெள்ளிக்கிழமை', poojas: ['kanakadhara-homam', 'kubera-lakshmi', 'navagraha-shanti'] },
  { en: 'Suriyan (Sun)', ta: 'சூரியன்', deity: 'Shiva', deity_ta: 'சிவன்', day: 'Sunday', day_ta: 'ஞாயிற்றுக்கிழமை', poojas: ['pradosham-abhishekam', 'navagraha-shanti', 'annadhanam-archana'] },
  { en: 'Chandran (Moon)', ta: 'சந்திரன்', deity: 'Parvathi (Ambal)', deity_ta: 'பார்வதி (அம்பாள்)', day: 'Monday', day_ta: 'திங்கட்கிழமை', poojas: ['pradosham-abhishekam', 'sahasra-chandi', 'navagraha-shanti'] },
  { en: 'Sevvai (Mars)', ta: 'செவ்வாய்', deity: 'Murugan', deity_ta: 'முருகன்', day: 'Tuesday', day_ta: 'செவ்வாய்க்கிழமை', poojas: ['sashti-abhishekam', 'aarti-special', 'navagraha-shanti'] },
  { en: 'Rahu', ta: 'ராகு', deity: 'Durga', deity_ta: 'துர்க்கை', day: 'Tuesday or Friday, in Rahu kalam', day_ta: 'செவ்வாய் அல்லது வெள்ளி, ராகு காலத்தில்', poojas: ['sahasra-chandi', 'navagraha-shanti', 'annadhanam-archana'] },
  { en: 'Guru (Jupiter)', ta: 'குரு', deity: 'Dakshinamurthy', deity_ta: 'தட்சிணாமூர்த்தி', day: 'Thursday', day_ta: 'வியாழக்கிழமை', poojas: ['pradosham-abhishekam', 'navagraha-shanti', 'annadhanam-archana'] },
  { en: 'Sani (Saturn)', ta: 'சனி', deity: 'Bhairavar, Anjaneyar', deity_ta: 'பைரவர், ஆஞ்சநேயர்', day: 'Saturday', day_ta: 'சனிக்கிழமை', poojas: ['navagraha-shanti', 'annadhanam-archana', 'pradosham-abhishekam'] },
  { en: 'Budhan (Mercury)', ta: 'புதன்', deity: 'Perumal (Vishnu)', deity_ta: 'பெருமாள்', day: 'Wednesday', day_ta: 'புதன்கிழமை', poojas: ['kanakadhara-homam', 'navagraha-shanti', 'annadhanam-archana'] },
];
export const lordOf = star => LORDS[star % 9];
