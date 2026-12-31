// Reviews come from the backend only: written by devotees after a paid request, approved by the office. Their sections stay hidden while there are none.
export const REVIEWS = [];

// topic: one of FAQ_TOPICS. link (optional): [address, English, Tamil]. Prices and times here are plain text:
// change them together with the page they belong to and the policies (features/policy/policies.js).
export const FAQ_TOPICS = [
  ['booking', 'Pooja booking', 'பூஜை பதிவு'], ['payment', 'Payment and refund', 'கட்டணம், பணம் திரும்ப'], ['delivery', 'Prasadam and parcels', 'பிரசாதம், பார்சல்'],
  ['temple', 'Visiting the temple', 'கோயிலுக்கு வர'], ['plans', 'Subscription and membership', 'சந்தா, உறுப்பினர்'],
];
export const FAQS = [
  {
    id: "no-account", topic: "booking",
    q: "Do I need an account to book a pooja?", q_ta: "பூஜை பதிவு செய்ய கணக்கு தேவையா?",
    a: "No. Choose the pooja, date and package, then give the names for the sankalpam and your mobile number.",
    a_ta: "தேவையில்லை. பூஜை, தேதி, பேக்கேஜைத் தேர்ந்தெடுத்து, சங்கல்பத்திற்கான பெயர்களையும் உங்கள் மொபைல் எண்ணையும் கொடுத்தால் போதும்.",
    link: ["/poojas", "See all poojas", "அனைத்து பூஜைகள்"],
  },
  {
    id: "gothram", topic: "booking",
    q: "I don't know my gothram. What should I select?", q_ta: "எனக்குக் கோத்திரம் தெரியாது. எதைத் தேர்ந்தெடுப்பது?",
    a: "Keep \"Shiva Gothram\". It is the traditional choice for devotees who do not know their gothram.",
    a_ta: "\"Shiva Gothram\" என்றே விடுங்கள். கோத்திரம் தெரியாதவர்களுக்கு வழக்கமாகச் சொல்லப்படுவது அதுவே.",
  },
  {
    id: "for-others", topic: "booking",
    q: "Can I book for my family or for someone else?", q_ta: "குடும்பத்திற்கோ வேறு ஒருவருக்கோ பதிவு செய்யலாமா?",
    a: "Yes. The package decides how many names are read in the sankalpam. If it is a gift, tick the gift option and write the greeting: we send the card on WhatsApp.",
    a_ta: "செய்யலாம். சங்கல்பத்தில் எத்தனை பெயர்கள் என்பது பேக்கேஜைப் பொறுத்தது. பரிசாக இருந்தால் பரிசு என்பதைத் தேர்ந்தெடுத்து வாழ்த்தை எழுதுங்கள்; வாழ்த்து அட்டை WhatsApp-இல் அனுப்பப்படும்.",
  },
  {
    id: "proof", topic: "booking",
    q: "How will I know the pooja was performed?", q_ta: "பூஜை நடந்தது எனக்கு எப்படித் தெரியும்?",
    a: "A video of the pooja with your sankalpam is sent on WhatsApp, usually within 24 hours after the pooja.",
    a_ta: "உங்கள் சங்கல்பத்துடன் நடந்த பூஜையின் வீடியோ WhatsApp-இல் வரும். வழக்கமாக பூஜை முடிந்த 24 மணி நேரத்திற்குள் அனுப்பப்படும்.",
  },
  {
    id: "track", topic: "booking",
    q: "Where can I see my booking?", q_ta: "என் பதிவை எங்கே பார்ப்பது?",
    a: "On the tracking page. The phone or computer you booked with shows it at once. On another one, enter the request ID and the mobile number you booked with.",
    a_ta: "பதிவின் நிலை பக்கத்தில். பதிவு செய்த மொபைல் அல்லது கணினியில் உடனே தெரியும். வேறு சாதனத்தில் கோரிக்கை எண்ணையும், பதிவு செய்த மொபைல் எண்ணையும் கொடுங்கள்.",
    link: ["/track", "Track a booking", "பதிவைப் பார்க்க"],
  },
  {
    id: "how-to-pay", topic: "payment",
    q: "How do I pay?", q_ta: "எப்படிப் பணம் செலுத்துவது?",
    a: "On this website, by UPI, card or net banking through Razorpay. A booking is confirmed only after the payment is received.",
    a_ta: "இந்த இணையதளத்திலேயே, Razorpay மூலம் UPI, கார்டு அல்லது நெட் பேங்கிங் வழியாக. பணம் கிடைத்த பிறகே பதிவு உறுதியாகும்.",
  },
  {
    id: "abroad-payment", topic: "payment",
    q: "Can I pay from outside India?", q_ta: "வெளிநாட்டிலிருந்து பணம் செலுத்தலாமா?",
    a: "Tell us your country on WhatsApp. The temple office will say which payment options work from there.",
    a_ta: "உங்கள் நாட்டை WhatsApp-இல் சொல்லுங்கள். அங்கிருந்து செலுத்தும் வழிகளைக் கோயில் அலுவலகம் தெரிவிக்கும்.",
  },
  {
    id: "cancel", topic: "payment",
    q: "Can I cancel a booking?", q_ta: "பதிவை ரத்து செய்யலாமா?",
    a: "Yes, with a full refund until the booking closing date shown for that pooja. After that it cannot be cancelled, but it can be moved to another date once. Send us your request ID.",
    a_ta: "அந்தப் பூஜையின் பதிவு கடைசி நாள் வரை ரத்து செய்து முழுப் பணத்தையும் திரும்பப் பெறலாம். அதன் பிறகு ரத்து செய்ய முடியாது; ஆனால் ஒரு முறை வேறு தேதிக்கு மாற்றலாம். உங்கள் கோரிக்கை எண்ணை அனுப்புங்கள்.",
    link: ["/refund-policy", "Refund policy", "பணம் திரும்பப்பெறும் கொள்கை"],
  },
  {
    id: "refund-time", topic: "payment",
    q: "When will I get my refund?", q_ta: "பணம் எப்போது திரும்ப வரும்?",
    a: "Within 5 to 7 working days, to the same account or card you paid from.",
    a_ta: "5 முதல் 7 வேலை நாட்களுக்குள், நீங்கள் செலுத்திய அதே கணக்கிற்கோ கார்டிற்கோ வரும்.",
  },
  {
    id: "genuine", topic: "payment",
    q: "How do I know this website belongs to the temple?", q_ta: "இது கோயிலின் இணையதளம் தானா?",
    a: "Call the temple office on the number on this website, or visit us, before you pay. Our registration number is 04/123/2022. Payment details are given only by the temple office.",
    a_ta: "பணம் செலுத்தும் முன் இந்த இணையதளத்தில் உள்ள எண்ணில் கோயில் அலுவலகத்தை அழையுங்கள், அல்லது நேரில் வாருங்கள். எங்கள் பதிவு எண் 04/123/2022. கட்டண விவரங்களைக் கோயில் அலுவலகம் மட்டுமே கொடுக்கும்.",
    link: ["/contact", "Phone and address", "தொலைபேசி, முகவரி"],
  },
  {
    id: "when-prasadam", topic: "delivery",
    q: "When will the prasadam reach me?", q_ta: "பிரசாதம் எப்போது வந்து சேரும்?",
    a: "It is sent within 2 working days after the pooja and takes 3 to 7 working days within India. You will get the courier number on WhatsApp.",
    a_ta: "பூஜை முடிந்த 2 வேலை நாட்களுக்குள் அனுப்பப்படும்; இந்தியாவிற்குள் 3 முதல் 7 வேலை நாட்களில் வந்து சேரும். கூரியர் எண் WhatsApp-இல் வரும்.",
  },
  {
    id: "charges", topic: "delivery",
    q: "What is the delivery charge?", q_ta: "அனுப்பும் கட்டணம் எவ்வளவு?",
    a: "Prasadam with a pooja: ₹99 within India, and free with a yagam. Shop and prasadam orders: ₹79, free from ₹999.",
    a_ta: "பூஜையுடன் பிரசாதம்: இந்தியாவிற்குள் ₹99; யாகத்திற்கு இலவசம். கடை, பிரசாத ஆர்டர்கள்: ₹79; ₹999 முதல் இலவசம்.",
    link: ["/shipping-policy", "Shipping policy", "அனுப்பும் கொள்கை"],
  },
  {
    id: "abroad-delivery", topic: "delivery",
    q: "Do you send prasadam abroad?", q_ta: "வெளிநாட்டிற்குப் பிரசாதம் அனுப்புவீர்களா?",
    a: "Yes. It takes 10 to 20 working days, depending on customs. Ask us for the courier charge to your country.",
    a_ta: "அனுப்புவோம். சுங்கச் சோதனையைப் பொறுத்து 10 முதல் 20 வேலை நாட்கள் ஆகும். உங்கள் நாட்டிற்கான கூரியர் கட்டணத்தைக் கேளுங்கள்.",
  },
  {
    id: "damaged", topic: "delivery",
    q: "My parcel came damaged. What should I do?", q_ta: "பார்சல் சேதமாகி வந்தால் என்ன செய்வது?",
    a: "Send us a photo on WhatsApp within 48 hours of delivery, and we will send it again.",
    a_ta: "வந்த 48 மணி நேரத்திற்குள் ஒரு புகைப்படத்தை WhatsApp-இல் அனுப்புங்கள். மீண்டும் அனுப்பி வைப்போம்.",
  },
  {
    id: "returns", topic: "delivery",
    q: "Can I return something I bought in the shop?", q_ta: "கடையில் வாங்கியதைத் திருப்பிக் கொடுக்கலாமா?",
    a: "Yes, unused and within 7 days of delivery. Prasadam cannot be returned.",
    a_ta: "பயன்படுத்தாமல், வந்த 7 நாட்களுக்குள் திருப்பிக் கொடுக்கலாம். பிரசாதத்தைத் திருப்பிக் கொடுக்க முடியாது.",
  },
  {
    id: "hours", topic: "temple",
    q: "When is the temple open?", q_ta: "கோயில் எப்போது திறந்திருக்கும்?",
    a: "Every day from 6:00 AM to 12:30 PM and from 4:00 PM to 9:00 PM.",
    a_ta: "தினமும் காலை 6:00 முதல் 12:30 வரை, மாலை 4:00 முதல் இரவு 9:00 வரை.",
    link: ["/contact", "Map and address", "வரைபடம், முகவரி"],
  },
  {
    id: "special-darshan", topic: "temple",
    q: "What is Special Darshan?", q_ta: "சிறப்பு தரிசனம் என்றால் என்ன?",
    a: "You choose a date and time, and have priority darshan at that time. It is ₹250 for each person, or ₹500 with an archana in your name. Up to 10 people can come on one ticket.",
    a_ta: "நீங்கள் தேர்ந்தெடுக்கும் நாளிலும் நேரத்திலும் முன்னுரிமை தரிசனம். ஒருவருக்கு ₹250; உங்கள் பெயரில் அர்ச்சனையுடன் ₹500. ஒரு டிக்கெட்டில் 10 பேர் வரை வரலாம்.",
    link: ["/darshan", "Book Special Darshan", "சிறப்பு தரிசனப் பதிவு"],
  },
  {
    id: "auto-debit", topic: "plans",
    q: "Is money taken automatically for a subscription?", q_ta: "சந்தாவிற்குப் பணம் தானாகவே எடுக்கப்படுமா?",
    a: "No. You pay for one month at a time, and it continues only when you pay for the next month. You can pay from 10 days before the month ends.",
    a_ta: "இல்லை. ஒவ்வொரு மாதமும் நீங்களே செலுத்த வேண்டும்; அடுத்த மாதத்திற்குச் செலுத்தினால் மட்டுமே தொடரும். மாதம் முடிய 10 நாட்களுக்கு முன்பிருந்தே செலுத்தலாம்.",
    link: ["/subscriptions", "Pooja subscriptions", "பூஜை சந்தாக்கள்"],
  },
  {
    id: "membership", topic: "plans",
    q: "How often do I pay for a membership?", q_ta: "உறுப்பினர் கட்டணம் எத்தனை முறை செலுத்த வேண்டும்?",
    a: "Once. A yearly membership runs for 12 months from the payment and ends by itself. A lifetime membership has no end date.",
    a_ta: "ஒரு முறை மட்டும். ஆண்டு உறுப்பினர் கட்டணம் செலுத்திய நாளிலிருந்து 12 மாதங்கள் செல்லும், பிறகு தானாக முடியும். வாழ்நாள் உறுப்பினருக்கு முடிவு தேதி இல்லை.",
    link: ["/membership", "Membership", "உறுப்பினர்"],
  },
];
