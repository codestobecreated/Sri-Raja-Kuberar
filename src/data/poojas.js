import { IMG } from './images';

const PKG = (f, fo, p, po, s, so) => [
  { id: 'family', name: 'Family', name_ta: 'குடும்பம்', persons: 5, price: f, mrp: fo },
  { id: 'pair', name: 'Pair', name_ta: 'தம்பதி', persons: 2, price: p, mrp: po },
  { id: 'single', name: 'Single', name_ta: 'தனி நபர்', persons: 1, price: s, mrp: so }
];

// Calendar booking: each pooja date takes at most this many bookings (override per pooja with capacity: N, times: [...])
export const POOJA_DEFAULT_CAPACITY = 50;
export const POOJAS = [
  { id: 'sashti-abhishekam', featured: true, name: 'Sashti Navapashana Murugan Abhishekam', name_ta: 'சஷ்டி நவபாஷாண முருகன் அபிஷேகம்', temple: 'poonamallee', deity: 'Murugan', category: 'pooja',
    tagline: 'Panchamirtha abhishekam to Lord Murugan on Sashti – for courage, health and victory over obstacles', date: '2026-11-29', time: '07:00 AM', cutoff: '2026-11-28', sankalpam: 'Name, Nakshatra & Rasi', img: IMG.hero[0], rating: 4.9, reviews: 264, booked: 1870,
    pkgs: PKG(1501, 2200, 751, 1100, 451, 650), priest: 0, live: true,
    benefits: [['Courage & Victory', 'Removes fear and obstacles with the grace of the Vel'], ['Health', 'Relief from long-standing ailments'], ['Child Blessing', 'Sashti vratham for santhana prapti'], ['Family Peace', 'Harmony and protection for the family']],
    about: 'Sashti, the sixth day of the moon, is most sacred to Lord Murugan. Abhishekam with milk, honey, panchamirtham and vibhuti to the Navapashana Murugan is believed to remove obstacles and bless devotees with courage and good health.' },
  { id: 'sahasra-chandi', yagam: true, name: 'Karya Siddhi Sahasra Chandi Maha Yagna', name_ta: 'கார்ய சித்தி சஹஸ்ர சண்டி மகா யாகம்', temple: 'varahi-salem', deity: 'Durga', category: 'pooja',
    tagline: '48 days continuous yagna to remove all doshas and achieve success in all endeavours', date: '2026-12-15', time: '05:30 AM', cutoff: '2026-12-13', sankalpam: 'Vedic Archana', img: IMG.yagna, rating: 4.9, reviews: 312, booked: 2140,
    pkgs: PKG(3000, 5000, 1299, 2000, 799, 1000), priest: 0, live: true,
    benefits: [['Health & Vitality', 'Overcomes chronic illness, relieves stress, promotes longevity'], ['Wealth & Prosperity', 'Invokes Goddess Lakshmi for abundance and debt relief'], ['Career & Business', 'Clears obstacles in jobs, promotions and ventures'], ['Marriage Harmony', 'Resolves delays in matrimony and brings family unity']],
    about: 'Chandi is the fierce form of Adi Parasakthi combining Saraswati, Lakshmi and Parvati. Participating in a Chandi Yagam with sankalpam is believed to free one from doshas, fulfil righteous desires and bring peace, prosperity and success.' },
  { id: 'kubera-lakshmi', name: 'Kubera Lakshmi Pooja', name_ta: 'குபேர லட்சுமி பூஜை', temple: 'poonamallee', deity: 'Kuberar', category: 'pooja',
    tagline: 'For wealth, debt relief and prosperity in business', date: '2026-12-04', time: '06:00 PM', cutoff: '2026-12-03', sankalpam: 'Name & Nakshatra', img: IMG.kubera, rating: 4.8, reviews: 528, booked: 5320,
    pkgs: PKG(1501, 2500, 801, 1200, 501, 750), priest: 1, live: false,
    benefits: [['Wealth', 'Blessings of Kuberar for steady income'], ['Debt Relief', 'Removes financial burdens'], ['Business Growth', 'New opportunities and customers'], ['Family Peace', 'Harmony at home']],
    about: 'Lord Kubera is the treasurer of the Devas. Worshipping Lord Kubera together with Mahalakshmi on a Friday or Pournami brings lasting wealth and removes debts.' },
  { id: 'pradosham-abhishekam', name: 'Pradosham Shiva Abhishekam', name_ta: 'பிரதோஷ சிவ அபிஷேகம்', temple: 'poonamallee', deity: 'Shiva', category: 'pooja',
    tagline: 'Abhishekam to Lord Shiva and Nandi during the sacred Pradosha kalam', date: '2026-12-02', time: '04:30 PM', cutoff: '2026-12-01', sankalpam: 'Name, Nakshatra & Gothram', img: IMG.pradosham, rating: 4.9, reviews: 401, booked: 3890,
    pkgs: PKG(1100, 1800, 601, 900, 351, 500), priest: 2, live: true,
    benefits: [['Removes Sins', 'Washes away karmic burdens'], ['Mental Peace', 'Calms the mind'], ['Health', 'Relief from ailments'], ['Moksha', 'Spiritual progress']],
    about: 'Pradosham is the twilight period on the 13th thithi, most dear to Lord Shiva. Abhishekam during this time is said to grant the merit of a hundred poojas.' },
  { id: 'navagraha-shanti', yagam: true, name: 'Navagraha Shanti Homam', name_ta: 'நவக்கிரக சாந்தி ஹோமம்', temple: 'varahi-salem', deity: 'Navagraha', category: 'pooja',
    tagline: 'Pacifies all nine planets and removes planetary doshas', date: '2026-12-20', time: '07:00 AM', cutoff: '2026-12-18', sankalpam: 'Name, Nakshatra & Rasi', img: IMG.navagraha, rating: 4.7, reviews: 198, booked: 1210,
    pkgs: PKG(2100, 3200, 1100, 1600, 651, 900), priest: 2, live: false,
    benefits: [['Dosha Nivarthi', 'Removes graha doshas'], ['Career', 'Smooth progress'], ['Health', 'Protection'], ['Education', 'Focus for students']],
    about: 'Navagraha Shanti Homam is performed to propitiate the nine planets and reduce malefic effects shown in one\'s horoscope.' },
  { id: 'annadhanam-archana', name: 'Annadhanam with Archana', name_ta: 'அன்னதானம் மற்றும் அர்ச்சனை', temple: 'poonamallee', deity: 'Kuberar', category: 'virtual',
    tagline: '"Annam Param Brahmam" – feed devotees in your family name', date: '2026-12-07', time: '12:00 PM', cutoff: '2026-12-06', sankalpam: 'Name & Nakshatra', img: IMG.annadhanam, rating: 5.0, reviews: 145, booked: 980,
    pkgs: PKG(2501, 3000, 1001, 1500, 501, 700), priest: 1, live: false,
    benefits: [['Punya', 'Highest merit of food offering'], ['Ancestors', 'Pitru blessings'], ['Prosperity', 'Abundance at home'], ['Joy', 'Blessings of many']],
    about: 'Giving food is a virtue; giving it with love is the highest virtue. Your sankalpam is chanted before the meal is served to devotees.' },
  { id: 'aarti-special', name: 'Maha Deepa Aarti', name_ta: 'மகா தீப ஆரத்தி', temple: 'poonamallee', deity: 'Murugan', category: 'aarti',
    tagline: 'Evening Maha Aarti with your sankalpam', date: '2026-12-05', time: '07:00 PM', cutoff: '2026-12-05', sankalpam: 'Name & Nakshatra', img: IMG.deepam, rating: 4.8, reviews: 88, booked: 620,
    pkgs: PKG(501, 800, 301, 450, 151, 250), priest: 1, live: true,
    benefits: [['Light', 'Removes darkness from life'], ['Peace', 'Calm household'], ['Protection', 'Wards off negativity'], ['Blessings', 'Daily grace']],
    about: 'The Maha Deepa Aarti is offered with ghee lamps and camphor while your names are recited before the deity.' },
  { id: 'kanakadhara-homam', yagam: true, name: 'Kanakadhara Homam', name_ta: 'கனகதாரா ஹோமம்', temple: 'poonamallee', deity: 'Lakshmi', category: 'pooja',
    tagline: 'Recitation of Kanakadhara Stotram with homam for showers of gold', date: '2026-12-11', time: '08:00 AM', cutoff: '2026-12-10', sankalpam: 'Vedic Archana', img: IMG.homam, rating: 4.8, reviews: 156, booked: 870,
    pkgs: PKG(2500, 3500, 1300, 1800, 750, 1000), priest: 0, live: true,
    benefits: [['Gold & Wealth', 'Lakshmi kataksham'], ['Debt Free', 'Clears loans'], ['Home', 'Own house blessings'], ['Success', 'Fulfils desires']],
    about: 'Composed by Adi Shankaracharya, the Kanakadhara Stotram brought a shower of golden amlas. The homam invokes the same grace of Mahalakshmi.' }
];
