import { IMG } from './images';

export const DONATIONS = [
  { id: 'annadhanam', name: 'Annadhanam', ta: 'அன்னதானம்', raised: 6000, goal: 200000, img: IMG.annadhanam, desc: 'The provider of food is the provider of life. Sponsor meals for devotees.', desc_ta: 'உணவு கொடுத்தவர் உயிர் கொடுத்தவர். பக்தர்களுக்கு உணவு வழங்க உதவுங்கள்.' },
  { id: 'bricks', name: 'Donate Bricks – Temple Construction', ta: 'செங்கல் தானம்', raised: 15000, goal: 300000, img: '/images/donate/bricks.webp', desc: 'Each brick you donate becomes part of the temple forever.', desc_ta: 'நீங்கள் தரும் ஒவ்வொரு செங்கல்லும் என்றென்றும் கோவிலின் ஒரு பகுதியாகும்.' },
  { id: 'goshala', name: 'Goshala (Cow Care)', ta: 'கோசாலை', raised: 42000, goal: 150000, img: '/images/donate/goshala.webp', desc: 'Feed and care for the temple cows.', desc_ta: 'கோவில் பசுக்களுக்கு உணவும் பராமரிப்பும்.' },
  { id: 'education', name: 'Education for Children', ta: 'கல்வி உதவி', raised: 28000, goal: 100000, img: '/images/donate/education.webp', desc: 'Support Swamigal\'s mission of educating poor children.', desc_ta: 'ஏழைக் குழந்தைகளுக்குக் கல்வி அளிக்கும் சுவாமிகளின் பணிக்கு உதவுங்கள்.' }
];

// off: percent taken from the price of every pooja (the backend decides: temple/rules.py). Change the benefit's text along with it.
export const MEMBERSHIP = [
  { id: 'devotee', name: 'Devotee', ta: 'பக்தர்', price: 1001, per: 'year', off: 5, perks: ['Name archana on your birthday', 'Monthly newsletter', '5% off all poojas'],
    perks_ta: ['உங்கள் பிறந்தநாளில் உங்கள் பெயரில் அர்ச்சனை', 'மாதாந்திர செய்தி மடல்', 'அனைத்துப் பூஜைகளுக்கும் 5% தள்ளுபடி'] },
  { id: 'patron', name: 'Patron', ta: 'புரவலர்', price: 5001, per: 'year', off: 10, perks: ['Everything in Devotee', 'Pournami archana every month', 'Prasadam by post quarterly', '10% off all poojas'],
    perks_ta: ['பக்தர் திட்டத்தில் உள்ள அனைத்தும்', 'ஒவ்வொரு மாதமும் பௌர்ணமி அர்ச்சனை', 'மூன்று மாதத்திற்கு ஒருமுறை அஞ்சலில் பிரசாதம்', 'அனைத்துப் பூஜைகளுக்கும் 10% தள்ளுபடி'], best: true },
  { id: 'trustee', name: 'Honorary Trustee', ta: 'கௌரவ அறங்காவலர்', price: 25001, per: 'lifetime', off: 15, perks: ['Lifetime archana on family nakshatras', 'Name on donor wall', 'Invitation to Kumbabishekam & festivals', '15% off all poojas'],
    perks_ta: ['குடும்பத்தினர் நட்சத்திர நாட்களில் வாழ்நாள் அர்ச்சனை', 'நன்கொடையாளர் பலகையில் பெயர்', 'கும்பாபிஷேகம், திருவிழாக்களுக்கு அழைப்பு', 'அனைத்துப் பூஜைகளுக்கும் 15% தள்ளுபடி'] }
];
