import { IMG, placeholderImg, productImg } from './images';

// Siddha products by Viralli Herbals Pharma (same address as the temple) – photos from the owner's Justdial listing, stored in
// public/images/products (4:3).
// PRICES ARE PLACEHOLDERS – Justdial does not list prices. Update price / mrp / stock with the real values.
export const BRAND = { name: 'Viralli Herbals Pharma', logo: productImg('viralli-logo'), justdial: 'https://www.justdial.com/Chennai/Viralli-Herbals-Pharma-Srd-Roal-City-Annex-Malayambakkam/044PXX44-XX44-221203033101-S8B4_BZDET' };
export const SIDDHA_NOTE = 'Traditional Siddha medicine. Use as directed by a qualified Siddha physician.';
export const PRODUCT_GROUPS = [{ id: 'siddha', name: 'Siddha & Herbal Products', ta: 'சித்த & மூலிகை பொருட்கள்' }, { id: 'spiritual', name: 'Spiritual & Temple Items', ta: 'ஆன்மீக & கோயில் பொருட்கள்' }];
/** Tamil names of the `cat` values below */
export const CATEGORIES_TA = {
  Lehyam: 'லேகியம்', Oil: 'எண்ணெய்', Ghee: 'நெய்', Capsules: 'கேப்சூல்', Choornam: 'சூரணம்', Dhoopam: 'தூபம்', Rudraksha: 'ருத்ராட்சம்', Navapashana: 'நவபாஷாணம்', Vibhuti: 'விபூதி',
};
export const PRODUCTS = [
  { id: 'kandankathiri-lehyam', group: 'siddha', name: 'Kandankathiri Lehyam', ta: 'கண்டங்கத்திரி லேகியம்', price: 350, mrp: 400, img: productImg('kandankathiri-lehyam'), cat: 'Lehyam', stock: 30, desc: 'Siddha lehyam prepared with Kandankathiri (Solanum xanthocarpum). ' + SIDDHA_NOTE },
  { id: 'prasava-lehyam', group: 'siddha', name: 'Prasava Lehyam', ta: 'பிரசவ லேகியம்', price: 350, mrp: 400, img: productImg('prasava-lehyam'), cat: 'Lehyam', stock: 30, desc: 'Traditional Siddha lehyam for women after childbirth. ' + SIDDHA_NOTE },
  { id: 'n-pain-cure-oil', group: 'siddha', name: 'N Pain Cure Oil (Spray)', ta: 'என் பெயின் க்யூர் ஆயில்', price: 250, mrp: 300, img: productImg('n-pain-cure-oil'), cat: 'Oil', stock: 40, desc: 'Herbal oil spray – as printed on the pack: relief from joint pain & body ache. For external use only.' },
  { id: 'viralli-ghee', group: 'siddha', name: 'Viralli Ghee', ta: 'விரல்லி நெய்', price: 300, mrp: 350, img: productImg('viralli-ghee'), cat: 'Ghee', stock: 25, desc: 'Pure ghee from Viralli Herbals Pharma.' },
  { id: 'k-cure-capsule', group: 'siddha', name: 'K Cure Capsule', ta: 'கே க்யூர் கேப்சூல்', price: 300, mrp: 350, img: productImg('k-cure-capsule'), cat: 'Capsules', stock: 40, desc: 'Siddha proprietary capsule. ' + SIDDHA_NOTE },
  { id: 'viralli-liv-capsule', group: 'siddha', name: 'Viralli Liv Capsule', ta: 'விரல்லி லிவ் கேப்சூல்', price: 300, mrp: 350, img: productImg('viralli-liv-capsule'), cat: 'Capsules', stock: 40, desc: 'Siddha herbal capsule for liver care. ' + SIDDHA_NOTE },
  { id: 'kazhacchikkai-capsule', group: 'siddha', name: 'Kazhacchikkai Capsule', ta: 'கழற்சிக்காய் கேப்சூல்', price: 250, mrp: 300, img: productImg('kazhacchikkai-capsule'), cat: 'Capsules', stock: 40, desc: 'Capsules made with Kazhacchikkai (Caesalpinia bonduc). ' + SIDDHA_NOTE },
  { id: 'avarampoo-capsule', group: 'siddha', name: 'Avarampoo Capsule', ta: 'ஆவாரம்பூ கேப்சூல்', price: 250, mrp: 300, img: productImg('avarampoo-capsule'), cat: 'Capsules', stock: 40, desc: 'Capsules made with Avarampoo (Tanner\'s cassia flower). ' + SIDDHA_NOTE },
  { id: 'triphala-capsule', group: 'siddha', name: 'Triphala Capsule', ta: 'திரிபலா கேப்சூல்', price: 250, mrp: 300, img: productImg('triphala-capsule'), cat: 'Capsules', stock: 40, desc: 'Capsules of Triphala – amla, haritaki and bibhitaki. ' + SIDDHA_NOTE },
  { id: 'triphala-choornam', group: 'siddha', name: 'Triphala Choornam', ta: 'திரிபலா சூரணம்', price: 120, mrp: 150, img: productImg('triphala-choornam'), cat: 'Choornam', stock: 50, desc: 'Triphala powder in a sealed pouch. ' + SIDDHA_NOTE },
  { id: 'nellikkai-powder', group: 'siddha', name: 'Nellikkai Powder', ta: 'நெல்லிக்காய் பொடி', price: 120, mrp: 150, img: productImg('nellikkai-powder'), cat: 'Choornam', stock: 50, desc: 'Amla (Indian gooseberry) powder in a sealed pouch.' },
  { id: 'navalkottai-powder', group: 'siddha', name: 'Navalkottai Powder', ta: 'நாவல்கொட்டை பொடி', price: 120, mrp: 150, img: productImg('navalkottai-powder'), cat: 'Choornam', stock: 50, desc: 'Jamun (naval) seed powder in a sealed pouch. ' + SIDDHA_NOTE },
  { id: 'maruthani-powder', group: 'siddha', name: 'Maruthani Powder', ta: 'மருதாணி பொடி', price: 100, mrp: 120, img: productImg('maruthani-powder'), cat: 'Choornam', stock: 50, desc: 'Henna (maruthani) leaf powder for hair and hands.' },
  { id: 'mooligai-dhoopam', group: 'siddha', name: 'Mooligai Dhoopam', ta: 'மூலிகை தூபம்', price: 150, mrp: 180, img: productImg('mooligai-dhoopam'), cat: 'Dhoopam', stock: 60, desc: 'Herbal fumigation powder (dhoopam) for the home and pooja room, prepared by Viralli Herbals Pharma.' },
  // ---- Spiritual / Temple items (SAMPLE items & prices – replace with the temple's real list) ----
  { id: 'rudraksha-5-mukhi-mala', group: 'spiritual', name: '5 Mukhi Rudraksha Mala (108 + 1)', ta: 'ஐந்து முக ருத்ராட்ச மாலை', price: 1200, mrp: 1500, img: IMG.rudraksha, cat: 'Rudraksha', stock: 20, desc: 'Panchamukhi rudraksha mala of 108 + 1 beads, offered at the sanctum before dispatch.' },
  { id: 'rudraksha-bracelet', group: 'spiritual', name: 'Rudraksha Bracelet', ta: 'ருத்ராட்ச கைக்காப்பு', price: 450, mrp: 550, img: IMG.rudraksha, cat: 'Rudraksha', stock: 30, desc: 'Five-mukhi rudraksha beads on a cotton thread for daily wear.' },
  { id: 'navapashana-vel', group: 'spiritual', name: 'Navapashana Vel (small)', ta: 'நவபாஷாண வேல்', price: 2500, mrp: 3000, img: IMG.hero[0], cat: 'Navapashana', stock: 10, desc: 'A small Vel for the home altar, blessed at Sri Navapasana Raja Murugan sannidhi. (Sample item – confirm details with the temple.)' },
  { id: 'navapashana-pendant', group: 'spiritual', name: 'Navapashana Murugan Pendant', ta: 'நவபாஷாண முருகன் டாலர்', price: 1800, mrp: 2200, img: IMG.gallery[0], cat: 'Navapashana', stock: 15, desc: 'Pendant blessed at the Navapashana Murugan sannidhi. (Sample item – confirm details with the temple.)' },
  { id: 'thiruneer', group: 'spiritual', name: 'Vibhuti / Thiruneer (100 g)', ta: 'விபூதி / திருநீறு', price: 80, mrp: 100, img: placeholderImg('Thiruneer'), cat: 'Vibhuti', stock: 200, desc: 'Sacred ash from the temple abhishekam, packed fresh.' }
];

/** items: what is inside, separated by commas; img (optional): photo 16:9, else the prasadam icon is shown */
export const PRASADAM = [
  { id: 'p-full', name: 'Full Prasadam Kit', ta: 'முழு பிரசாதத் தொகுப்பு', price: 499, img: productImg('prasadam-full'), items: 'Vibhuti, kumkum, raksha, dry fruit prasadam, photo of deity', items_ta: 'விபூதி, குங்குமம், ரட்சை, உலர் பழ பிரசாதம், சுவாமி படம்' },
  { id: 'p-mini', name: 'Mini Prasadam', ta: 'சிறிய பிரசாதம்', price: 199, img: productImg('prasadam-mini'), items: 'Vibhuti, kumkum, raksha', items_ta: 'விபூதி, குங்குமம், ரட்சை' },
  { id: 'p-laddu', name: 'Laddu Prasadam (4 pcs)', ta: 'லட்டு பிரசாதம் (4)', price: 299, img: productImg('prasadam-laddu'), items: 'Ghee laddu prepared in temple kitchen', items_ta: 'கோவில் மடப்பள்ளியில் செய்த நெய் லட்டு' }
];
