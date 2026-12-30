// Texts of the Dhyana Maalai page. Have the temple's priest check the prayers and the routine.

// from, to: hours of the day in which this part is marked "Now".
// A step's `go`: ['japam'] opens the counter, ['dhyanam', 5] the timer with 5 minutes, ['prayer', id] goes to that prayer
export const ROUTINE = [
  { en: 'Morning', ta: 'காலை', time: 'Brahma muhurtham, 4:30 to 6:00 AM', time_ta: 'பிரம்ம முகூர்த்தம், காலை 4:30 முதல் 6:00', from: 4, to: 11, steps: [
    { en: 'Light the lamp, facing east', ta: 'கிழக்கு நோக்கி விளக்கேற்றுங்கள்' },
    { en: 'Om Saravanabhava, 108 times', ta: 'ஓம் சரவணபவ, 108 முறை', go: ['japam'] },
    { en: 'Skanda Gayatri, 11 times', ta: 'ஸ்கந்த காயத்ரி, 11 முறை', go: ['prayer', 'gayatri'] },
    { en: 'Silent meditation, 5 minutes', ta: 'மௌன தியானம், 5 நிமிடம்', go: ['dhyanam', 5] },
  ] },
  { en: 'Midday', ta: 'மதியம்', time: '12:00 to 12:30 PM', time_ta: 'மதியம் 12:00 முதல் 12:30', from: 11, to: 16, steps: [
    { en: 'Offer the food (naivedyam) before eating', ta: 'சாப்பிடும் முன் நைவேத்தியம் படையுங்கள்' },
    { en: 'Thank the Lord for the day so far', ta: 'இதுவரை நடந்த நாளுக்கு முருகனுக்கு நன்றி சொல்லுங்கள்' },
  ] },
  { en: 'Evening', ta: 'மாலை', time: 'Lamp lighting, 6:00 PM', time_ta: 'விளக்கேற்றும் நேரம், மாலை 6:00', from: 16, to: 24, steps: [
    { en: 'Light the lamp and incense', ta: 'விளக்கும் ஊதுபத்தியும் ஏற்றுங்கள்' },
    { en: 'Kanda Sashti Kavasam', ta: 'கந்த சஷ்டி கவசம்', go: ['prayer', 'kavasam'] },
    { en: 'Meditation, 11 minutes', ta: 'தியானம், 11 நிமிடம்', go: ['dhyanam', 11] },
    { en: 'Apply thiruneeru before sleep', ta: 'தூங்கும் முன் திருநீறு பூசுங்கள்' },
  ] },
];

// text: in Tamil; roman: how to say it, shown on the English page
export const PRAYERS = [
  { id: 'kavasam', en: 'Kanda Sashti Kavasam, Kaappu', ta: 'கந்த சஷ்டி கவசம், காப்பு', text: 'துதிப்போர்க்கு வல்வினைபோம் துன்பம்போம்\nநெஞ்சில் பதிப்போர்க்குச் செல்வம் பலித்துக் கதித்தோங்கும்\nநிஷ்டையுங் கைகூடும் நிமலர் அருள் கந்தர்\nசஷ்டி கவசந் தனை',
    roman: 'Thuthipporkku valvinai pom, thunbam pom\nNenjil pathipporkku selvam palithu kathithongum\nNishtaiyum kaikoodum, nimalar arul Kandhar\nSashti kavasam thanai',
    meaning: 'For those who praise it, old karma and sorrow leave. For those who keep it in the heart, prosperity grows and meditation becomes steady.', meaning_ta: 'துதிப்பவர்களின் வினையும் துன்பமும் நீங்கும். நெஞ்சில் வைப்பவர்களுக்குச் செல்வம் பெருகும், தியானம் கைகூடும்.' },
  { id: 'gayatri', en: 'Skanda Gayatri', ta: 'ஸ்கந்த காயத்ரி', text: 'ஓம் தத்புருஷாய வித்மஹே\nமஹாசேனாய தீமஹி\nதந்நோ ஸ்கந்த ப்ரசோதயாத்', roman: 'Om Tatpurushaya vidmahe\nMahasenaya dheemahi\nTanno Skanda prachodayat',
    meaning: 'We meditate on the great commander, Skanda. May He guide our minds.', meaning_ta: 'தேவசேனாபதியான கந்தனைத் தியானிக்கிறோம். அவர் நம் அறிவை நல்வழியில் நடத்தட்டும்.' },
  { id: 'vel', en: 'Vel chant', ta: 'வேல் வணக்கம்', text: 'வேல் வேல் முருகா வெற்றிவேல் முருகா\nவீர வேல் முருகா ஞான வேல் முருகா', roman: 'Vel vel Muruga, vetri vel Muruga\nVeera vel Muruga, gnana vel Muruga',
    meaning: 'A simple chant to the Vel, the spear of wisdom that removes fear.', meaning_ta: 'பயத்தை நீக்கும் ஞான வேலைப் போற்றும் எளிய வணக்கம்.' },
];
