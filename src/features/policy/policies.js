// The four policies, each a page of its own. Have the text read by the trust's legal advisor.
// Amounts and times also stand in data/help.js (FAQ), components/shared/RefundNote.jsx and the backend (temple/rules.py): change them together.
// facts: [label, value], the short answers at the top. sections: { id, title, text: paragraphs, link }. Every text is [English, Tamil].
export const UPDATED = '2026-12-31';

export const POLICIES = {
  terms: {
    path: '/terms',
    title: ['Terms & Conditions', 'விதிமுறைகள்'],
    intro: ['What you and the temple agree to when you book a pooja, order or donate on this website.', 'இந்த இணையதளத்தில் பூஜை பதிவு, ஆர்டர், நன்கொடை செய்யும்போது உங்களுக்கும் கோயிலுக்கும் பொருந்தும் விதிகள்.'],
    sections: [
      { id: 'acceptance', title: ['Using this website', 'இணையதளத்தைப் பயன்படுத்துதல்'], text: [
        ['This website belongs to Sri Navapasana Raja Murugan Temple (Siddhar Peedam), registration number 04/123/2022. By using it or booking a service, you agree to these terms.', 'இந்த இணையதளம் ஸ்ரீ நவபாஷாண ராஜ முருகன் கோயிலுக்கு (சித்தர் பீடம்) உரியது; பதிவு எண் 04/123/2022. இதைப் பயன்படுத்தும்போதோ சேவையைப் பதிவு செய்யும்போதோ இந்த விதிமுறைகளை ஏற்கிறீர்கள்.'],
      ] },
      { id: 'bookings', title: ['Pooja bookings', 'பூஜை பதிவுகள்'], text: [
        ['The pooja is performed on the date you choose while booking.', 'பதிவின்போது நீங்கள் தேர்ந்தெடுக்கும் தேதியில் பூஜை செய்யப்படும்.'],
        ['The names, nakshatra, rasi and gothram are read in the sankalpam exactly as you enter them. Please check them before you pay.', 'பெயர், நட்சத்திரம், ராசி, கோத்திரம் ஆகியவை நீங்கள் எழுதியபடியே சங்கல்பத்தில் வாசிக்கப்படும். பணம் செலுத்தும் முன் சரிபார்க்கவும்.'],
      ] },
      { id: 'payment', title: ['Prices and payment', 'விலை, கட்டணம்'], text: [
        ['Prices are in Indian rupees. You pay on this website by UPI, card or net banking, through Razorpay. A booking or order is confirmed only after the payment is received.', 'விலைகள் இந்திய ரூபாயில் உள்ளன. இந்த இணையதளத்திலேயே Razorpay மூலம் UPI, கார்டு அல்லது நெட் பேங்கிங் வழியாகச் செலுத்தலாம். பணம் கிடைத்த பிறகே பதிவோ ஆர்டரோ உறுதியாகும்.'],
      ] },
      { id: 'plans', title: ['Subscriptions and memberships', 'சந்தா, உறுப்பினர்'], text: [
        ['A subscription is paid one month at a time, a membership once. Nothing is taken automatically: a subscription continues only when you pay for the next month.', 'சந்தா மாதம் ஒரு முறை, உறுப்பினர் கட்டணம் ஒரே முறை. பணம் தானாக எடுக்கப்படாது; அடுத்த மாதத்திற்கு நீங்கள் செலுத்தினால் மட்டுமே சந்தா தொடரும்.'],
      ] },
      { id: 'video', title: ['Video and photos', 'வீடியோ, புகைப்படங்கள்'], text: [
        ['They are sent to the WhatsApp number you give, usually within 24 hours after the pooja. They are for your personal use.', 'நீங்கள் கொடுக்கும் WhatsApp எண்ணிற்கு, வழக்கமாகப் பூஜை முடிந்த 24 மணி நேரத்திற்குள் அனுப்பப்படும். அவை உங்கள் சொந்தப் பயன்பாட்டிற்கு மட்டுமே.'],
      ] },
      { id: 'prasadam', title: ['Prasadam', 'பிரசாதம்'], text: [
        ['Prasadam is a blessed offering, and what it contains may vary.', 'பிரசாதம் இறைவனுக்குப் படைக்கப்பட்டது; அதில் உள்ள பொருட்கள் மாறுபடலாம்.'],
      ], link: ['shipping', 'When it is sent and what it costs', 'எப்போது அனுப்பப்படும், கட்டணம் எவ்வளவு'] },
      { id: 'reviews', title: ['Reviews', 'கருத்துகள்'], text: [
        ['Reviews must be truthful and respectful. The temple office reads them first and may leave out or remove those that are not.', 'கருத்துகள் உண்மையாகவும் மரியாதையாகவும் இருக்க வேண்டும். கோயில் அலுவலகம் முதலில் படிக்கும்; அப்படி இல்லாதவற்றை வெளியிடாமல் விடலாம் அல்லது நீக்கலாம்.'],
      ] },
      { id: 'cancelling', title: ['Cancelling', 'ரத்து செய்தல்'], text: [
        ['Until when a booking can be cancelled, and how the money comes back, is in our refund policy.', 'எதுவரை பதிவை ரத்து செய்யலாம், பணம் எப்படித் திரும்ப வரும் என்பது பணம் திரும்பப்பெறும் கொள்கையில் உள்ளது.'],
      ], link: ['refund', 'Read the refund policy', 'பணம் திரும்பப்பெறும் கொள்கையைப் படிக்க'] },
    ],
  },
  privacy: {
    path: '/privacy-policy',
    title: ['Privacy Policy', 'தனியுரிமைக் கொள்கை'],
    intro: ['Which details we ask for, what we do with them, and who else sees them.', 'எந்த விவரங்களைக் கேட்கிறோம், அவற்றை என்ன செய்கிறோம், வேறு யார் பார்க்கிறார்கள்.'],
    sections: [
      { id: 'collect', title: ['What we ask for', 'நாங்கள் கேட்பவை'], text: [
        ['For a pooja: your name, mobile number, and the names, nakshatra, rasi and gothram for the sankalpam. For a parcel: the delivery address.', 'பூஜைக்கு: உங்கள் பெயர், மொபைல் எண், சங்கல்பத்திற்கான பெயர்கள், நட்சத்திரம், ராசி, கோத்திரம். பார்சலுக்கு: அனுப்ப வேண்டிய முகவரி.'],
        ['Only if you wish to give them: your email address, date of birth, the PAN for a donation receipt, and for an account the last 4 characters of a photo ID.', 'நீங்கள் விரும்பினால் மட்டும்: மின்னஞ்சல் முகவரி, பிறந்த நாள், நன்கொடை ரசீதுக்கான PAN, கணக்கிற்கு அடையாள அட்டையின் கடைசி 4 எழுத்துகள்.'],
        ['For a hospital appointment: the patient’s name, age, mobile number and health problem.', 'மருத்துவமனை முன்பதிவுக்கு: நோயாளியின் பெயர், வயது, மொபைல் எண், உடல்நலப் பிரச்சினை.'],
      ] },
      { id: 'payment', title: ['Card and UPI details', 'கார்டு, UPI விவரங்கள்'], text: [
        ['You enter them with Razorpay, not with us. This website never sees or stores them; we only learn whether the payment was received.', 'அவற்றை Razorpay-இல் தான் கொடுக்கிறீர்கள், எங்களிடம் அல்ல. இந்த இணையதளம் அவற்றைப் பார்ப்பதோ சேமிப்பதோ இல்லை; பணம் கிடைத்ததா என்பது மட்டுமே எங்களுக்குத் தெரியும்.'],
      ] },
      { id: 'use', title: ['What we use them for', 'எதற்குப் பயன்படுத்துகிறோம்'], text: [
        ['To perform the pooja, send its video and updates on WhatsApp or by email, send parcels, give receipts and answer your questions. The newsletter goes only to those who subscribe to it.', 'பூஜை செய்ய, அதன் வீடியோவையும் தகவல்களையும் WhatsApp அல்லது மின்னஞ்சலில் அனுப்ப, பார்சல் அனுப்ப, ரசீது கொடுக்க, உங்கள் கேள்விகளுக்குப் பதிலளிக்க. செய்தி மடல் அதற்குப் பதிவு செய்தவர்களுக்கு மட்டுமே.'],
      ] },
      { id: 'sharing', title: ['Who else gets them', 'வேறு யாருக்குத் தரப்படும்'], text: [
        ['The priests who perform your pooja, the courier company for a parcel (through Shiprocket), Razorpay for the payment, and the hospital for an appointment. Each gets only what it needs. We never sell your details.', 'உங்கள் பூஜையைச் செய்யும் அர்ச்சகர்கள், பார்சலுக்குக் கூரியர் நிறுவனம் (Shiprocket மூலம்), கட்டணத்திற்கு Razorpay, முன்பதிவுக்கு மருத்துவமனை. ஒவ்வொருவருக்கும் தேவையானது மட்டுமே தரப்படும். உங்கள் விவரங்களை ஒருபோதும் விற்பதில்லை.'],
      ] },
      { id: 'reviews', title: ['Shown on the website', 'இணையதளத்தில் காட்டப்படுபவை'], text: [
        ['Only when you write a review: your name, town, review and the name of the pooja.', 'நீங்கள் கருத்து எழுதினால் மட்டும்: உங்கள் பெயர், ஊர், கருத்து, பூஜையின் பெயர்.'],
      ] },
      { id: 'device', title: ['Kept on your phone or computer', 'உங்கள் சாதனத்தில் சேமிக்கப்படுபவை'], text: [
        ['Your cart, saved items, language, login and the bookings made on that device, so that you find them again. Logging out removes the details of your account.', 'உங்கள் கூடை, சேமித்த பொருட்கள், மொழி, உள்நுழைவு, அந்தச் சாதனத்தில் செய்த பதிவுகள்; மீண்டும் வரும்போது கிடைப்பதற்காக. வெளியேறும்போது உங்கள் கணக்கு விவரங்கள் நீக்கப்படும்.'],
        ['Videos and maps come from YouTube and Google, which may store their own cookies when you open them.', 'வீடியோக்களும் வரைபடமும் YouTube, Google-இலிருந்து வருகின்றன; அவற்றைத் திறக்கும்போது அந்த நிறுவனங்கள் தங்கள் குக்கீகளைச் சேமிக்கலாம்.'],
      ] },
      { id: 'choices', title: ['Changing or deleting them', 'மாற்ற, நீக்க'], text: [
        ['You can change your profile, family and addresses in My Account. To have your account deleted or the newsletter stopped, write to us.', 'உங்கள் விவரங்கள், குடும்பத்தினர், முகவரிகளை "என் கணக்கு" பக்கத்தில் மாற்றலாம். கணக்கை நீக்கவோ செய்தி மடலை நிறுத்தவோ எங்களுக்கு எழுதுங்கள்.'],
      ] },
    ],
  },
  refund: {
    path: '/refund-policy',
    title: ['Refund & Cancellation Policy', 'ரத்து, பணம் திரும்பப்பெறும் கொள்கை'],
    intro: ['Until when you can cancel, and how your money comes back.', 'எதுவரை ரத்து செய்யலாம், உங்கள் பணம் எப்படித் திரும்ப வரும்.'],
    facts: [
      [['Pooja, before the closing date', 'பூஜை, பதிவு கடைசி நாளுக்குள்'], ['Full refund', 'முழுப் பணமும் திரும்ப']],
      [['Shop items, unused', 'கடைப் பொருட்கள், பயன்படுத்தாதவை'], ['Return within 7 days', '7 நாட்களுக்குள் திருப்பலாம்']],
      [['Money reaches you in', 'பணம் வந்து சேர'], ['5 to 7 working days', '5 முதல் 7 வேலை நாட்கள்']],
    ],
    sections: [
      { id: 'cancel', title: ['When you cancel a pooja', 'நீங்கள் பூஜையை ரத்து செய்தால்'], text: [
        ['Until the booking closing date shown for that pooja, you get the full amount back.', 'அந்தப் பூஜைக்குக் காட்டப்படும் பதிவு கடைசி நாள் வரை முழுப் பணமும் திரும்பக் கிடைக்கும்.'],
        ['After that the preparations have begun and the sankalpam list is closed, so it cannot be cancelled. It can be moved to another date once.', 'அதன் பிறகு ஏற்பாடுகள் தொடங்கி, சங்கல்பப் பட்டியலும் முடிந்துவிடும்; அதனால் ரத்து செய்ய முடியாது. ஒரு முறை வேறு தேதிக்கு மாற்றலாம்.'],
      ] },
      { id: 'temple', title: ['When the temple cancels', 'கோயில் ரத்து செய்தால்'], text: [
        ['If a pooja cannot be performed for any reason, you choose: the full amount back, or another date.', 'ஏதேனும் காரணத்தால் பூஜை செய்ய முடியாவிட்டால், முழுப் பணத்தையும் திரும்பப் பெறலாம் அல்லது வேறு தேதியைத் தேர்ந்தெடுக்கலாம்.'],
      ] },
      { id: 'products', title: ['Shop items and prasadam', 'கடைப் பொருட்கள், பிரசாதம்'], text: [
        ['Shop items can be returned unused within 7 days of delivery. Prasadam cannot be returned.', 'கடைப் பொருட்களைப் பயன்படுத்தாமல், வந்த 7 நாட்களுக்குள் திருப்பிக் கொடுக்கலாம். பிரசாதத்தைத் திருப்பிக் கொடுக்க முடியாது.'],
      ], link: ['shipping', 'If a parcel comes damaged', 'பார்சல் சேதமாகி வந்தால்', '#damaged'] },
      { id: 'donations', title: ['Donations', 'நன்கொடை'], text: [
        ['A donation cannot be refunded once its receipt is issued.', 'ரசீது வழங்கிய பிறகு நன்கொடையைத் திரும்பப் பெற முடியாது.'],
      ] },
      { id: 'others', title: ['Darshan, events, subscriptions, memberships', 'தரிசனம், நிகழ்ச்சி, சந்தா, உறுப்பினர்'], text: [
        ['Please ask the temple office with your request ID. A subscription needs no cancelling: it ends by itself when you do not pay for the next month.', 'உங்கள் கோரிக்கை எண்ணுடன் கோயில் அலுவலகத்தைக் கேளுங்கள். சந்தாவை ரத்து செய்யத் தேவையில்லை; அடுத்த மாதத்திற்குச் செலுத்தாவிட்டால் தானாக முடிந்துவிடும்.'],
      ] },
      { id: 'how', title: ['How to ask, and how the money comes', 'எப்படிக் கேட்பது, பணம் எப்படி வரும்'], text: [
        ['Send us your request ID on WhatsApp, by phone or by email. The money goes back to the account or card you paid from, within 5 to 7 working days. The tracking page shows the refund.', 'உங்கள் கோரிக்கை எண்ணை WhatsApp, தொலைபேசி அல்லது மின்னஞ்சலில் தெரிவியுங்கள். நீங்கள் செலுத்திய அதே கணக்கு அல்லது கார்டிற்கு 5 முதல் 7 வேலை நாட்களுக்குள் பணம் வரும். பதிவின் நிலை பக்கத்திலும் தெரியும்.'],
      ] },
    ],
  },
  shipping: {
    path: '/shipping-policy',
    title: ['Shipping Policy', 'அனுப்பும் கொள்கை'],
    intro: ['When prasadam and shop orders are sent, how long they take and what it costs.', 'பிரசாதமும் கடை ஆர்டர்களும் எப்போது அனுப்பப்படும், எத்தனை நாளில் வரும், கட்டணம் எவ்வளவு.'],
    facts: [
      [['Prasadam with a pooja', 'பூஜையுடன் பிரசாதம்'], ['₹99, free with a yagam', '₹99, யாகத்திற்கு இலவசம்']],
      [['Shop and prasadam orders', 'கடை, பிரசாத ஆர்டர்கள்'], ['₹79, free from ₹999', '₹79, ₹999 முதல் இலவசம்']],
      [['Within India', 'இந்தியாவிற்குள்'], ['3 to 7 working days', '3 முதல் 7 வேலை நாட்கள்']],
    ],
    sections: [
      { id: 'dispatch', title: ['When it is sent', 'எப்போது அனுப்பப்படும்'], text: [
        ['Prasadam of a pooja is sent within 2 working days after the pooja.', 'பூஜையின் பிரசாதம், பூஜை முடிந்த 2 வேலை நாட்களுக்குள் அனுப்பப்படும்.'],
      ] },
      { id: 'time', title: ['How long it takes', 'எத்தனை நாளில் வரும்'], text: [
        ['Within India 3 to 7 working days after it is sent. To other countries 10 to 20 working days, depending on customs.', 'அனுப்பிய பிறகு இந்தியாவிற்குள் 3 முதல் 7 வேலை நாட்கள். வெளிநாடுகளுக்கு, சுங்கச் சோதனையைப் பொறுத்து, 10 முதல் 20 வேலை நாட்கள்.'],
      ] },
      { id: 'charges', title: ['What it costs', 'கட்டணம்'], text: [
        ['Within India: ₹99 for prasadam with a pooja, free with a yagam. Shop and prasadam orders ₹79, free from ₹999.', 'இந்தியாவிற்குள்: பூஜையுடன் பிரசாதத்திற்கு ₹99; யாகத்திற்கு இலவசம். கடை, பிரசாத ஆர்டர்களுக்கு ₹79; ₹999 முதல் இலவசம்.'],
        ['For other countries, ask us for the courier charge before you order.', 'வெளிநாடுகளுக்கு, ஆர்டர் செய்யும் முன் கூரியர் கட்டணத்தை எங்களிடம் கேளுங்கள்.'],
      ] },
      { id: 'tracking', title: ['Following the parcel', 'பார்சல் எங்கே என்று பார்க்க'], text: [
        ['The courier number is sent on WhatsApp when the parcel leaves. It is also on the tracking page.', 'பார்சல் கிளம்பும்போது கூரியர் எண் WhatsApp-இல் வரும். பதிவின் நிலை பக்கத்திலும் இருக்கும்.'],
      ], link: ['/track', 'Track a booking or order', 'பதிவின் நிலையைப் பார்க்க'] },
      { id: 'damaged', title: ['If it comes damaged', 'சேதமாகி வந்தால்'], text: [
        ['Send us a photo on WhatsApp within 48 hours of delivery, and we will send it again.', 'வந்த 48 மணி நேரத்திற்குள் ஒரு புகைப்படத்தை WhatsApp-இல் அனுப்புங்கள். மீண்டும் அனுப்பி வைப்போம்.'],
      ] },
    ],
  },
};

/** For the page files: export const metadata = policyMetadata('terms') */
export const policyMetadata = id => ({ title: POLICIES[id].title[0], description: POLICIES[id].intro[0] });
