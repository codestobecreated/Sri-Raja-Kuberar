// The four policies, each a page of its own. Amounts and times also stand in data/help.js (FAQ), components/shared/RefundNote.jsx
// and the backend (temple/rules.py): change them together, and set UPDATED to the day of the change.
// facts: [label, value], the short answers at the top. sections: { id, title, text: paragraphs, list, table: { head, rows }, link }.
// Every text is [English, Tamil]. The trust's registered name and the grievance officer come from Admin → Settings → Trust details.
export const UPDATED = '2026-12-31';

export const POLICIES = {
  terms: {
    path: '/terms',
    title: ['Terms & Conditions', 'விதிமுறைகள்'],
    intro: ['What you and the temple agree to when you book a pooja, order or donate on this website.', 'இந்த இணையதளத்தில் பூஜை பதிவு, ஆர்டர், நன்கொடை செய்யும்போது உங்களுக்கும் கோயிலுக்கும் பொருந்தும் விதிகள்.'],
    sections: [
      { id: 'about', title: ['Who we are', 'நாங்கள் யார்'], text: [
        ['This website is run by Sri Navapasana Raja Murugan Temple (Siddhar Peedam), registration number 04/123/2022. In these terms, "we" and "the temple" mean this temple and its trust; "you" means anyone who uses the website.', 'இந்த இணையதளத்தை நடத்துவது ஸ்ரீ நவபாஷாண ராஜ முருகன் கோயில் (சித்தர் பீடம்); பதிவு எண் 04/123/2022. இந்த விதிமுறைகளில் "நாங்கள்", "கோயில்" என்பது இந்தக் கோயிலையும் அதன் அறக்கட்டளையையும் குறிக்கும்; "நீங்கள்" என்பது இணையதளத்தைப் பயன்படுத்துபவரைக் குறிக்கும்.'],
        ['By booking, ordering, donating or opening an account you accept these terms, the privacy policy, the refund policy and the shipping policy.', 'பதிவு, ஆர்டர், நன்கொடை செய்யும்போதோ கணக்கு தொடங்கும்போதோ இந்த விதிமுறைகளையும், தனியுரிமை, பணம் திரும்பப்பெறுதல், அனுப்புதல் கொள்கைகளையும் ஏற்கிறீர்கள்.'],
      ] },
      { id: 'who', title: ['Who can book', 'யார் பதிவு செய்யலாம்'], text: [
        ['You must be 18 or older to pay on this website. For someone younger, a parent or guardian books.', 'இந்த இணையதளத்தில் பணம் செலுத்த 18 வயது நிறைந்திருக்க வேண்டும். அதற்குக் குறைவானவர்களுக்குப் பெற்றோரோ பாதுகாவலரோ பதிவு செய்யலாம்.'],
        ['If you open an account, keep its password to yourself. Tell us at once if someone else has used it.', 'கணக்கு தொடங்கினால் அதன் கடவுச்சொல்லை யாரிடமும் சொல்ல வேண்டாம். வேறு யாராவது பயன்படுத்தியிருந்தால் உடனே எங்களுக்குத் தெரிவியுங்கள்.'],
      ] },
      { id: 'bookings', title: ['Pooja bookings', 'பூஜை பதிவுகள்'], text: [
        ['The pooja is performed on the date you choose while booking. If that is not possible, we tell you, and you choose another date or a refund.', 'பதிவின்போது நீங்கள் தேர்ந்தெடுக்கும் தேதியில் பூஜை செய்யப்படும். முடியாவிட்டால் உங்களுக்குத் தெரிவிப்போம்; வேறு தேதியையோ பணத்தைத் திரும்பப் பெறுவதையோ நீங்கள் தேர்ந்தெடுக்கலாம்.'],
        ['The names, nakshatra, rasi and gothram are read in the sankalpam exactly as you enter them. Please check them before you pay.', 'பெயர், நட்சத்திரம், ராசி, கோத்திரம் ஆகியவை நீங்கள் எழுதியபடியே சங்கல்பத்தில் வாசிக்கப்படும். பணம் செலுத்தும் முன் சரிபார்க்கவும்.'],
      ] },
      { id: 'payment', title: ['Prices and payment', 'விலை, கட்டணம்'], text: [
        ['Prices are in Indian rupees. All payments are made online on this website by UPI, card or net banking, through Razorpay. A booking or order is confirmed only after the payment is received.', 'விலைகள் இந்திய ரூபாயில் உள்ளன. எல்லாக் கட்டணங்களும் இந்த இணையதளத்திலேயே ஆன்லைனில், Razorpay மூலம் UPI, கார்டு அல்லது நெட் பேங்கிங் வழியாகச் செலுத்தப்படுகின்றன. பணம் கிடைத்த பிறகே பதிவோ ஆர்டரோ உறுதியாகும்.'],
        ['We can change prices. The price shown when you pay is the one that counts for your booking.', 'விலைகளை நாங்கள் மாற்றலாம். நீங்கள் செலுத்தும்போது காட்டப்படும் விலையே உங்கள் பதிவுக்குப் பொருந்தும்.'],
      ] },
      { id: 'plans', title: ['Subscriptions and memberships', 'சந்தா, உறுப்பினர்'], text: [
        ['A subscription is paid one month at a time, a membership once. Nothing is taken automatically: a subscription continues only when you pay for the next month.', 'சந்தா மாதம் ஒரு முறை, உறுப்பினர் கட்டணம் ஒரே முறை. பணம் தானாக எடுக்கப்படாது; அடுத்த மாதத்திற்கு நீங்கள் செலுத்தினால் மட்டுமே சந்தா தொடரும்.'],
      ] },
      { id: 'donations', title: ['Donations', 'நன்கொடை'], text: [
        ['A donation is given of your own free will and is used for the purpose you choose. PAN, name and address are needed for the receipt and for the statement of donations to the Income Tax Department.', 'நன்கொடை உங்கள் சொந்த விருப்பத்தில் தரப்படுவது; நீங்கள் தேர்ந்தெடுத்த நோக்கத்திற்குப் பயன்படுத்தப்படும். ரசீதுக்கும் வருமான வரித் துறைக்குத் தரும் நன்கொடை அறிக்கைக்கும் PAN, பெயர், முகவரி தேவை.'],
      ] },
      { id: 'video', title: ['Video and photos', 'வீடியோ, புகைப்படங்கள்'], text: [
        ['They are sent to the WhatsApp number you give, usually within 24 hours after the pooja. They are for your personal use.', 'நீங்கள் கொடுக்கும் WhatsApp எண்ணிற்கு, வழக்கமாகப் பூஜை முடிந்த 24 மணி நேரத்திற்குள் அனுப்பப்படும். அவை உங்கள் சொந்தப் பயன்பாட்டிற்கு மட்டுமே.'],
      ] },
      { id: 'faith', title: ['Faith, health and advice', 'நம்பிக்கை, உடல்நலம், ஆலோசனை'], text: [
        ['Poojas, remedies and panchangam follow tradition and faith. We do not promise a particular result.', 'பூஜைகள், பரிகாரங்கள், பஞ்சாங்கம் ஆகியவை மரபையும் நம்பிக்கையையும் சார்ந்தவை. குறிப்பிட்ட பலன் கிடைக்கும் என்று நாங்கள் உறுதி அளிப்பதில்லை.'],
        ['Prasadam and what it contains may vary. Herbal products and the texts on this website do not replace a doctor. If you are ill, pregnant or take medicine, ask your doctor first.', 'பிரசாதமும் அதில் உள்ள பொருட்களும் மாறுபடலாம். மூலிகைப் பொருட்களும் இந்த இணையதளத்தில் உள்ள கட்டுரைகளும் மருத்துவருக்கு மாற்றாகாது. உடல்நலக் குறைவு, கர்ப்பம், அல்லது மருந்து எடுத்துக்கொள்பவர்கள் முதலில் மருத்துவரைக் கேளுங்கள்.'],
      ] },
      { id: 'reviews', title: ['Reviews and fair use', 'கருத்துகள், முறையான பயன்பாடு'], text: [
        ['Reviews must be truthful and respectful. The temple office reads them first and may leave out or remove those that are not.', 'கருத்துகள் உண்மையாகவும் மரியாதையாகவும் இருக்க வேண்டும். கோயில் அலுவலகம் முதலில் படிக்கும்; அப்படி இல்லாதவற்றை வெளியிடாமல் விடலாம் அல்லது நீக்கலாம்.'],
        ['Please do not use the website to give false details, to pay with someone else’s money without their permission, or to disturb its working. We can refuse or cancel such a request.', 'தவறான விவரங்கள் கொடுக்கவோ, அனுமதியின்றி மற்றவர் பணத்தில் செலுத்தவோ, இணையதளத்தின் செயல்பாட்டைக் கெடுக்கவோ பயன்படுத்த வேண்டாம். அத்தகைய கோரிக்கையை நாங்கள் மறுக்கலாம் அல்லது ரத்து செய்யலாம்.'],
      ] },
      { id: 'content', title: ['Texts and pictures', 'எழுத்துகள், படங்கள்'], text: [
        ['The temple’s name, logo, texts and pictures on this website may not be used for business or to collect money without our written permission. You are welcome to share links to our pages.', 'இந்த இணையதளத்தில் உள்ள கோயிலின் பெயர், சின்னம், எழுத்துகள், படங்களை எங்கள் எழுத்துப்பூர்வ அனுமதியின்றி வணிகத்திற்கோ பணம் திரட்டவோ பயன்படுத்தக் கூடாது. எங்கள் பக்கங்களின் இணைப்பைப் பகிரலாம்.'],
      ] },
      { id: 'liability', title: ['What we answer for', 'எங்கள் பொறுப்பு'], text: [
        ['If we cannot give what you paid for, you get your money back as the refund policy says. We cannot answer for delays beyond our control, such as floods, strikes, or a failure of the internet, the bank or the courier.', 'நீங்கள் பணம் செலுத்தியதை எங்களால் தர முடியாவிட்டால், பணம் திரும்பப்பெறும் கொள்கைப்படி உங்கள் பணம் திரும்ப வரும். வெள்ளம், வேலைநிறுத்தம், இணையம், வங்கி, கூரியர் கோளாறு போன்ற எங்கள் கட்டுப்பாட்டில் இல்லாத தாமதங்களுக்கு நாங்கள் பொறுப்பேற்க முடியாது.'],
        ['Nothing here takes away the rights the law gives you as a consumer.', 'நுகர்வோராகச் சட்டம் உங்களுக்குத் தரும் உரிமைகளை இங்குள்ள எதுவும் குறைக்காது.'],
      ], link: ['refund', 'Read the refund policy', 'பணம் திரும்பப்பெறும் கொள்கையைப் படிக்க'] },
      { id: 'law', title: ['Law and changes', 'சட்டம், மாற்றங்கள்'], text: [
        ['Indian law applies, and the courts in Chennai decide disputes that cannot be settled by talking. This does not limit your right to go to the consumer commission of your own district.', 'இந்தியச் சட்டம் பொருந்தும்; பேசித் தீர்க்க முடியாதவற்றைச் சென்னை நீதிமன்றங்கள் முடிவு செய்யும். உங்கள் சொந்த மாவட்ட நுகர்வோர் ஆணையத்தை அணுகும் உரிமையை இது குறைக்காது.'],
        ['We may change these terms. The date of the last change is at the end of this page. For a booking already made, the terms of that day apply.', 'இந்த விதிமுறைகளை நாங்கள் மாற்றலாம். கடைசியாக மாற்றிய தேதி இந்தப் பக்கத்தின் முடிவில் உள்ளது. ஏற்கெனவே செய்த பதிவுக்கு அன்றைய விதிமுறைகளே பொருந்தும்.'],
      ] },
    ],
  },
  privacy: {
    path: '/privacy-policy',
    title: ['Privacy Policy', 'தனியுரிமைக் கொள்கை'],
    intro: ['Which details we ask for, what we do with them, and who else sees them.', 'எந்த விவரங்களைக் கேட்கிறோம், அவற்றை என்ன செய்கிறோம், வேறு யார் பார்க்கிறார்கள்.'],
    sections: [
      { id: 'collect', title: ['What we ask for, and why', 'கேட்கும் விவரங்களும் காரணமும்'], table: {
        head: [['For', 'எதற்கு'], ['Details', 'விவரங்கள்']],
        rows: [
          [['A pooja', 'பூஜை'], ['Your name and mobile number; the names, nakshatra, rasi and gothram for the sankalpam', 'உங்கள் பெயர், மொபைல் எண்; சங்கல்பத்திற்கான பெயர்கள், நட்சத்திரம், ராசி, கோத்திரம்']],
          [['A parcel', 'பார்சல்'], ['Name, mobile number and delivery address', 'பெயர், மொபைல் எண், அனுப்ப வேண்டிய முகவரி']],
          [['A donation', 'நன்கொடை'], ['Name, mobile number, address and PAN, for the receipt and the statement to the Income Tax Department', 'பெயர், மொபைல் எண், முகவரி, PAN; ரசீதுக்கும் வருமான வரித் துறைக்குத் தரும் அறிக்கைக்கும்']],
          [['A hospital appointment', 'மருத்துவமனை முன்பதிவு'], ['The patient’s name, age, mobile number and health problem', 'நோயாளியின் பெயர், வயது, மொபைல் எண், உடல்நலப் பிரச்சினை']],
          [['An account', 'கணக்கு'], ['Name, mobile number and a password, which is stored so that nobody can read it', 'பெயர், மொபைல் எண், கடவுச்சொல்; அது யாரும் படிக்க முடியாத வடிவில் சேமிக்கப்படும்']],
          [['Only if you wish', 'நீங்கள் விரும்பினால் மட்டும்'], ['Email address, date of birth, and the last 4 characters of a photo ID', 'மின்னஞ்சல் முகவரி, பிறந்த நாள், அடையாள அட்டையின் கடைசி 4 எழுத்துகள்']],
        ],
      } },
      { id: 'consent', title: ['Your consent', 'உங்கள் சம்மதம்'], text: [
        ['When you send us a form, you agree that we use its details for that request. If you enter details of family members or friends, please make sure they agree.', 'படிவத்தை அனுப்பும்போது, அதில் உள்ள விவரங்களை அந்தக் கோரிக்கைக்காக நாங்கள் பயன்படுத்தச் சம்மதிக்கிறீர்கள். குடும்பத்தினர், நண்பர்களின் விவரங்களைக் கொடுத்தால் அவர்களின் சம்மதத்தைப் பெற்றுக்கொள்ளுங்கள்.'],
        ['You can take your consent back at any time by writing to us. What was done before that stays valid.', 'எங்களுக்கு எழுதி உங்கள் சம்மதத்தை எப்போது வேண்டுமானாலும் திரும்பப் பெறலாம். அதற்கு முன் செய்யப்பட்டவை செல்லுபடியாகும்.'],
      ] },
      { id: 'payment', title: ['Card and UPI details', 'கார்டு, UPI விவரங்கள்'], text: [
        ['You enter them with Razorpay, not with us. This website never sees or stores your card number, UPI PIN or bank password.', 'அவற்றை Razorpay-இல் தான் கொடுக்கிறீர்கள், எங்களிடம் அல்ல. உங்கள் கார்டு எண், UPI PIN, வங்கிக் கடவுச்சொல்லை இந்த இணையதளம் பார்ப்பதோ சேமிப்பதோ இல்லை.'],
      ] },
      { id: 'use', title: ['What we use the details for', 'விவரங்களை எதற்குப் பயன்படுத்துகிறோம்'], text: [
        ['To perform the pooja, send its video and updates on WhatsApp or by email, send parcels, give receipts, make refunds, answer your questions and keep the accounts the law asks for. The newsletter goes only to those who subscribe to it.', 'பூஜை செய்ய, அதன் வீடியோவையும் தகவல்களையும் WhatsApp அல்லது மின்னஞ்சலில் அனுப்ப, பார்சல் அனுப்ப, ரசீது கொடுக்க, பணத்தைத் திரும்பத் தர, உங்கள் கேள்விகளுக்குப் பதிலளிக்க, சட்டம் கேட்கும் கணக்குகளை வைத்திருக்க. செய்தி மடல் அதற்குப் பதிவு செய்தவர்களுக்கு மட்டுமே.'],
      ] },
      { id: 'sharing', title: ['Who else gets them', 'வேறு யாருக்குத் தரப்படும்'], text: [
        ['Each of these gets only what it needs. We never sell your details.', 'இவர்களுக்குத் தேவையானது மட்டுமே தரப்படும். உங்கள் விவரங்களை ஒருபோதும் விற்பதில்லை.'],
      ], list: [
        ['The priests who perform your pooja', 'உங்கள் பூஜையைச் செய்யும் அர்ச்சகர்கள்'],
        ['Razorpay, for payments and refunds', 'கட்டணத்திற்கும் பணம் திரும்பத் தரவும் Razorpay'],
        ['Shiprocket and its courier companies, for parcels', 'பார்சலுக்கு Shiprocket, அதன் கூரியர் நிறுவனங்கள்'],
        ['The hospital, for an appointment', 'முன்பதிவுக்கு மருத்துவமனை'],
        ['The Income Tax Department, for donations, and other authorities when the law requires it', 'நன்கொடைக்கு வருமான வரித் துறை; சட்டம் கேட்கும்போது மற்ற அரசு அதிகாரிகள்'],
      ] },
      { id: 'reviews', title: ['Shown on the website', 'இணையதளத்தில் காட்டப்படுபவை'], text: [
        ['Only when you write a review: your name, town, review and the name of the pooja.', 'நீங்கள் கருத்து எழுதினால் மட்டும்: உங்கள் பெயர், ஊர், கருத்து, பூஜையின் பெயர்.'],
      ] },
      { id: 'keep', title: ['How long we keep them', 'எவ்வளவு காலம் வைத்திருப்போம்'], text: [
        ['Records of payments, orders and donations are kept for as long as the tax and accounting laws require. Other details are kept until you ask us to delete them.', 'கட்டணம், ஆர்டர், நன்கொடைப் பதிவுகள் வரி, கணக்குச் சட்டங்கள் கேட்கும் காலம் வரை வைத்திருக்கப்படும். மற்ற விவரங்கள் நீங்கள் நீக்கச் சொல்லும் வரை இருக்கும்.'],
      ] },
      { id: 'security', title: ['How we protect them', 'எப்படிப் பாதுகாக்கிறோம்'], text: [
        ['The website works over an encrypted connection, and only the temple staff who need the details can open them. If something should ever go wrong with your details, we will tell you.', 'இணையதளம் குறியாக்கப்பட்ட இணைப்பில் இயங்குகிறது; தேவைப்படும் கோயில் ஊழியர்கள் மட்டுமே விவரங்களைத் திறக்க முடியும். உங்கள் விவரங்களுக்கு ஏதேனும் பாதிப்பு ஏற்பட்டால் உங்களுக்குத் தெரிவிப்போம்.'],
      ] },
      { id: 'device', title: ['Cookies and your device', 'குக்கீகள், உங்கள் சாதனம்'], text: [
        ['Your cart, saved items, language, login and the bookings made on that device are kept on it, so that you find them again. Logging out removes the details of your account. We use no advertising cookies.', 'உங்கள் கூடை, சேமித்த பொருட்கள், மொழி, உள்நுழைவு, அந்தச் சாதனத்தில் செய்த பதிவுகள் அதிலேயே சேமிக்கப்படும்; மீண்டும் வரும்போது கிடைப்பதற்காக. வெளியேறும்போது உங்கள் கணக்கு விவரங்கள் நீக்கப்படும். விளம்பரக் குக்கீகளை நாங்கள் பயன்படுத்துவதில்லை.'],
        ['Videos, maps and the payment window come from YouTube, Google and Razorpay, which may store their own cookies when you open them.', 'வீடியோ, வரைபடம், கட்டணச் சாளரம் ஆகியவை YouTube, Google, Razorpay-இலிருந்து வருகின்றன; அவற்றைத் திறக்கும்போது அந்த நிறுவனங்கள் தங்கள் குக்கீகளைச் சேமிக்கலாம்.'],
      ] },
      { id: 'children', title: ['Children', 'குழந்தைகள்'], text: [
        ['Only a parent or guardian should enter the details of someone under 18, for example for a sankalpam or a hospital appointment.', '18 வயதுக்குக் குறைவானவர்களின் விவரங்களைப் பெற்றோரோ பாதுகாவலரோ மட்டுமே கொடுக்க வேண்டும்; சங்கல்பம், மருத்துவமனை முன்பதிவு போன்றவற்றுக்கு.'],
      ] },
      { id: 'rights', title: ['Your rights', 'உங்கள் உரிமைகள்'], text: [
        ['You can ask us which details we have about you, and have them corrected or deleted. Profile, family and addresses can be changed in My Account at any time. For the rest, or to stop the newsletter, write to us.', 'உங்களைப் பற்றி எங்களிடம் உள்ள விவரங்களைக் கேட்கலாம்; திருத்தவோ நீக்கவோ சொல்லலாம். உங்கள் விவரங்கள், குடும்பத்தினர், முகவரிகளை "என் கணக்கு" பக்கத்தில் எப்போது வேண்டுமானாலும் மாற்றலாம். மற்றவற்றுக்கும் செய்தி மடலை நிறுத்தவும் எங்களுக்கு எழுதுங்கள்.'],
      ] },
    ],
  },
  refund: {
    path: '/refund-policy',
    title: ['Refund & Cancellation Policy', 'ரத்து, பணம் திரும்பப்பெறும் கொள்கை'],
    intro: ['Until when you can cancel, and how your money comes back.', 'எதுவரை ரத்து செய்யலாம், உங்கள் பணம் எப்படித் திரும்ப வரும்.'],
    facts: [
      [['How it is refunded', 'எப்படித் திரும்ப வரும்'], ['Online, the way you paid', 'ஆன்லைனில், செலுத்திய வழியிலேயே']],
      [['Money reaches you in', 'பணம் வந்து சேர'], ['5 to 7 working days', '5 முதல் 7 வேலை நாட்கள்']],
      [['If the temple cancels', 'கோயில் ரத்து செய்தால்'], ['Full refund', 'முழுப் பணமும் திரும்ப']],
    ],
    sections: [
      { id: 'cancel', title: ['When you cancel', 'நீங்கள் ரத்து செய்தால்'], table: {
        head: [['What you booked', 'பதிவு'], ['Full refund', 'முழுப் பணமும் திரும்ப'], ['After that', 'அதன் பிறகு']],
        rows: [
          [['Pooja', 'பூஜை'], ['Until the booking closing date shown for that pooja', 'அந்தப் பூஜைக்குக் காட்டப்படும் பதிவு கடைசி நாள் வரை'], ['No refund. You can move it to another date once', 'பணம் திரும்ப வராது. ஒரு முறை வேறு தேதிக்கு மாற்றலாம்']],
          [['Special Darshan ticket', 'சிறப்பு தரிசன டிக்கெட்'], ['Until 24 hours before your time', 'உங்கள் நேரத்திற்கு 24 மணி நேரம் முன்பு வரை'], ['No refund', 'பணம் திரும்ப வராது']],
          [['Event seat', 'நிகழ்ச்சி இடம்'], ['Until 24 hours before the event day', 'நிகழ்ச்சி நாளுக்கு 24 மணி நேரம் முன்பு வரை'], ['No refund', 'பணம் திரும்ப வராது']],
          [['Pooja subscription', 'பூஜை சந்தா'], ['Until the first pooja of the month you paid for', 'நீங்கள் செலுத்திய மாதத்தின் முதல் பூஜை வரை'], ['No refund for that month. It ends by itself when you do not pay for the next one', 'அந்த மாதத்திற்குப் பணம் திரும்ப வராது. அடுத்த மாதம் செலுத்தாவிட்டால் தானாக முடியும்']],
          [['Membership', 'உறுப்பினர்'], ['Within 7 days of paying, if no benefit was used', 'செலுத்திய 7 நாட்களுக்குள், எந்தப் பயனும் பெறாமல் இருந்தால்'], ['No refund', 'பணம் திரும்ப வராது']],
          [['Shop or prasadam order', 'கடை, பிரசாத ஆர்டர்'], ['Until it is handed to the courier', 'கூரியரிடம் கொடுக்கும் வரை'], ['See "Returning shop items"', '"கடைப் பொருட்களைத் திருப்ப" என்ற பகுதியைப் பாருங்கள்']],
          [['Donation', 'நன்கொடை'], ['Before the receipt is issued', 'ரசீது வழங்கும் முன்'], ['No refund, except for a payment made by mistake or twice', 'திரும்ப வராது; தவறுதலாகவோ இருமுறையோ செலுத்தியிருந்தால் தவிர']],
        ],
      } },
      { id: 'temple', title: ['When the temple cancels', 'கோயில் ரத்து செய்தால்'], text: [
        ['If a pooja, darshan or event cannot take place, you choose: the full amount back, or another date.', 'பூஜை, தரிசனம், நிகழ்ச்சி நடக்க முடியாவிட்டால், முழுப் பணத்தையும் திரும்பப் பெறலாம் அல்லது வேறு தேதியைத் தேர்ந்தெடுக்கலாம்.'],
      ] },
      { id: 'returns', title: ['Returning shop items', 'கடைப் பொருட்களைத் திருப்ப'], text: [
        ['If an item came damaged, spoilt, or is not what you ordered: send us a photo on WhatsApp within 48 hours of delivery. We send it again or refund the full amount, and the temple pays the courier.', 'பொருள் சேதமாகவோ, கெட்டுப்போயோ, நீங்கள் கேட்டது அல்லாமலோ வந்திருந்தால்: வந்த 48 மணி நேரத்திற்குள் ஒரு புகைப்படத்தை WhatsApp-இல் அனுப்புங்கள். மீண்டும் அனுப்புவோம் அல்லது முழுப் பணத்தையும் திரும்பத் தருவோம்; கூரியர் செலவு கோயிலுடையது.'],
        ['If you have changed your mind: you can return it within 7 days of delivery, unused and in its unopened pack. You pay the courier for sending it back, and we refund the price of the item without the delivery charge.', 'மனம் மாறியிருந்தால்: பயன்படுத்தாமல், பிரிக்காத பாக்கெட்டில், வந்த 7 நாட்களுக்குள் திருப்பலாம். திருப்பி அனுப்பும் கூரியர் செலவு உங்களுடையது; டெலிவரி கட்டணம் தவிர பொருளின் விலையைத் திரும்பத் தருவோம்.'],
        ['Prasadam, and food or herbal products whose pack has been opened, cannot be returned, except when they came damaged or spoilt.', 'பிரசாதத்தையும், பாக்கெட் பிரிக்கப்பட்ட உணவு, மூலிகைப் பொருட்களையும் திருப்ப முடியாது; சேதமாகவோ கெட்டுப்போயோ வந்திருந்தால் தவிர.'],
      ] },
      { id: 'failed', title: ['Paid, but not confirmed', 'பணம் போனது, பதிவு உறுதியாகவில்லை'], text: [
        ['If money left your account but the booking is not shown as paid, or you paid twice, please do not pay again. Send us the request ID, and we confirm the booking or refund the full amount.', 'உங்கள் கணக்கிலிருந்து பணம் போயும் பதிவு உறுதியாகவில்லை என்றாலோ, இருமுறை செலுத்தியிருந்தாலோ, மீண்டும் செலுத்த வேண்டாம். கோரிக்கை எண்ணை அனுப்புங்கள்; பதிவை உறுதி செய்வோம் அல்லது முழுப் பணத்தையும் திரும்பத் தருவோம்.'],
      ] },
      { id: 'how', title: ['How to ask for a refund', 'பணத்தைத் திரும்பக் கேட்பது எப்படி'], text: [
        ['Send us your request ID on WhatsApp or by email. The day your message reaches us counts for the times above.', 'உங்கள் கோரிக்கை எண்ணை WhatsApp அல்லது மின்னஞ்சலில் அனுப்புங்கள். மேலே உள்ள கால அளவுகளுக்கு உங்கள் செய்தி எங்களுக்குக் கிடைத்த நேரமே கணக்கு.'],
        ['As all payments are made online, all refunds are made online too: through Razorpay, to the same account, card or UPI you paid from. Once we approve it, or a returned item has reached us, the money arrives within 5 to 7 working days. The tracking page shows the refund.', 'எல்லாக் கட்டணங்களும் ஆன்லைனில் என்பதால் பணமும் ஆன்லைனிலேயே திரும்ப வரும்: Razorpay மூலம், நீங்கள் செலுத்திய அதே கணக்கு, கார்டு அல்லது UPI-க்கு. நாங்கள் ஒப்புதல் அளித்த பிறகு, அல்லது திருப்பிய பொருள் எங்களிடம் வந்த பிறகு, 5 முதல் 7 வேலை நாட்களுக்குள் பணம் வந்து சேரும். பதிவின் நிலை பக்கத்திலும் தெரியும்.'],
      ], link: ['/track', 'See the status of a request', 'கோரிக்கையின் நிலையைப் பார்க்க'] },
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
        ['Within India 3 to 7 working days after it is sent. To other countries 10 to 20 working days, depending on customs. Remote places and festival days can take longer.', 'அனுப்பிய பிறகு இந்தியாவிற்குள் 3 முதல் 7 வேலை நாட்கள். வெளிநாடுகளுக்கு, சுங்கச் சோதனையைப் பொறுத்து, 10 முதல் 20 வேலை நாட்கள். தொலைதூர இடங்களுக்கும் பண்டிகை நாட்களிலும் கூடுதல் நாட்கள் ஆகலாம்.'],
      ] },
      { id: 'charges', title: ['What it costs', 'கட்டணம்'], text: [
        ['Within India: ₹99 for prasadam with a pooja, free with a yagam. Shop and prasadam orders ₹79, free from ₹999. The charge is shown before you pay.', 'இந்தியாவிற்குள்: பூஜையுடன் பிரசாதத்திற்கு ₹99; யாகத்திற்கு இலவசம். கடை, பிரசாத ஆர்டர்களுக்கு ₹79; ₹999 முதல் இலவசம். செலுத்தும் முன் கட்டணம் காட்டப்படும்.'],
        ['For other countries, ask us for the courier charge before you order. Customs duty in that country is paid by the person who receives the parcel.', 'வெளிநாடுகளுக்கு, ஆர்டர் செய்யும் முன் கூரியர் கட்டணத்தை எங்களிடம் கேளுங்கள். அந்த நாட்டின் சுங்க வரியைப் பார்சலைப் பெறுபவர் செலுத்த வேண்டும்.'],
      ] },
      { id: 'address', title: ['Your address', 'உங்கள் முகவரி'], text: [
        ['Please give the full address with PIN code and a number the courier can call. If a parcel comes back because the address was wrong or nobody could receive it, we send it again after you pay the courier charge once more.', 'பின்கோடுடன் முழு முகவரியையும், கூரியர் அழைக்கக்கூடிய எண்ணையும் கொடுங்கள். முகவரி தவறாக இருந்தோ பெற ஆள் இல்லாமலோ பார்சல் திரும்பி வந்தால், கூரியர் கட்டணத்தை மீண்டும் செலுத்திய பிறகு அனுப்புவோம்.'],
      ] },
      { id: 'tracking', title: ['Following the parcel', 'பார்சல் எங்கே என்று பார்க்க'], text: [
        ['The courier number is sent on WhatsApp when the parcel leaves. It is also on the tracking page.', 'பார்சல் கிளம்பும்போது கூரியர் எண் WhatsApp-இல் வரும். பதிவின் நிலை பக்கத்திலும் இருக்கும்.'],
      ], link: ['/track', 'Track a booking or order', 'பதிவின் நிலையைப் பார்க்க'] },
      { id: 'damaged', title: ['Damaged or lost', 'சேதமானால், தொலைந்தால்'], text: [
        ['If it came damaged, send us a photo on WhatsApp within 48 hours of delivery, and we will send it again. If it was lost on the way, we send it again or refund the full amount.', 'சேதமாகி வந்தால், வந்த 48 மணி நேரத்திற்குள் ஒரு புகைப்படத்தை WhatsApp-இல் அனுப்புங்கள்; மீண்டும் அனுப்பி வைப்போம். வழியில் தொலைந்துவிட்டால் மீண்டும் அனுப்புவோம் அல்லது முழுப் பணத்தையும் திரும்பத் தருவோம்.'],
      ], link: ['refund', 'Returning shop items', 'கடைப் பொருட்களைத் திருப்ப', '#returns'] },
    ],
  },
};

/** For the page files: export const metadata = policyMetadata('terms') */
export const policyMetadata = id => ({ title: POLICIES[id].title[0], description: POLICIES[id].intro[0] });
