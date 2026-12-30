// ---------- Viralli Herbal Hospital (same campus as the temple) ----------
// SAMPLE CONTENT – confirm treatments, timings and doctor details with the hospital before going live.
export const HOSPITAL = {
  name: 'Viralli Herbal Hospital', ta: 'விரல்லி மூலிகை மருத்துவமனை',
  timings: 'Mon – Sat · 9:00 AM – 1:00 PM, 4:00 – 8:00 PM', // TODO confirm
  timings_ta: 'திங்கள் – சனி · காலை 9 – மதியம் 1, மாலை 4 – இரவு 8',
  // Appointment booking: at most maxPerDay patients a day, one patient per time slot, closed on closedDays (0 = Sunday)
  maxPerDay: 5, closedDays: [0], bookAheadDays: 60,
  slots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'],
  units: [
    { id: 'pharma', name: 'Viralli Herbal Pharma', ta: 'விரல்லி ஹெர்பல் பார்மா', desc: 'Manufacturer of Siddha and herbal medicines – lehyam, capsules, choornam, oils and herbal ghee – prepared in-house.',
      desc_ta: 'லேகியம், கேப்சூல், சூரணம், எண்ணெய், மூலிகை நெய் ஆகிய சித்த, மூலிகை மருந்துகளை நாங்களே தயாரிக்கிறோம்.' },
    { id: 'siddha', name: 'Viralli Siddha', ta: 'விரல்லி சித்தா', desc: 'Traditional Siddha consultation with Naadi (pulse) diagnosis, herbal medicines and Siddha therapies.',
      desc_ta: 'நாடி பரிசோதனை, மூலிகை மருந்துகள், சித்த சிகிச்சைகளுடன் கூடிய பாரம்பரிய சித்த ஆலோசனை.' },
    { id: 'physio', name: 'Physio', ta: 'பிசியோதெரபி', desc: 'Physiotherapy and rehabilitation for back, neck, joint and nerve-related pain, alongside Siddha care.',
      desc_ta: 'முதுகு, கழுத்து, மூட்டு, நரம்பு சார்ந்த வலிகளுக்கு சித்த சிகிச்சையுடன் சேர்ந்த பிசியோதெரபி.' }
  ],
  // [English, Tamil, text, Tamil text]
  siddha: [
    ['Naadi (pulse) consultation', 'நாடி பரிசோதனை', 'Siddha diagnosis through the pulse, followed by a personal treatment and diet plan.',
      'நாடி பார்த்து நோயறிந்து, உங்களுக்கேற்ற சிகிச்சையும் உணவு முறையும் வகுக்கப்படும்.'],
    ['Varmam therapy', 'வர்மம்', 'Traditional pressure-point therapy of the Siddha system.',
      'சித்த மருத்துவத்தின் பாரம்பரிய வர்மப் புள்ளி சிகிச்சை.'],
    ['Thokkanam', 'தொக்கணம்', 'Siddha therapeutic massage with medicated oils.',
      'மூலிகை எண்ணெய்களால் செய்யப்படும் சித்த சிகிச்சை மசாஜ்.'],
    ['Herbal medicines', 'மூலிகை மருந்துகள்', 'Lehyam, choornam, capsules and oils from Viralli Herbal Pharma.',
      'விரல்லி ஹெர்பல் பார்மாவின் லேகியம், சூரணம், கேப்சூல், எண்ணெய்கள்.'],
    ['Joint & skin care', 'மூட்டு, தோல் பராமரிப்பு', 'Siddha care for joint pain, skin conditions and lifestyle problems.',
      'மூட்டு வலி, தோல் பிரச்சினைகள், வாழ்க்கைமுறை சார்ந்த பிரச்சினைகளுக்கு சித்த சிகிச்சை.'],
    ['Lifestyle & diet guidance', 'உணவு முறை', 'Seasonal diet and daily routine advice according to Siddha principles.',
      'சித்த முறைப்படி பருவத்திற்கேற்ற உணவு, தினசரி பழக்கவழக்க ஆலோசனை.']
  ],
  moolaValarchi: {
    title: 'Brain Development – Moola Valarchi', ta: 'மூளை வளர்ச்சி – குழந்தைகள் நலம்',
    desc: 'Supportive Siddha care for children with developmental and neurological conditions, given alongside the child\'s paediatrician and therapists.',
    desc_ta: 'வளர்ச்சி, நரம்பியல் சார்ந்த பிரச்சினைகள் உள்ள குழந்தைகளுக்கு, அவர்களின் குழந்தை மருத்துவர், சிகிச்சையாளர்களுடன் இணைந்து தரும் துணை சித்த சிகிச்சை.',
    areas: ['Speech and language delay', 'Attention and learning difficulties', 'Developmental delay', 'Muscle tone and movement difficulties', 'Sleep and behaviour support'],
    areas_ta: ['பேச்சு, மொழி தாமதம்', 'கவனம், கற்றல் சிரமங்கள்', 'வளர்ச்சி தாமதம்', 'தசை, அசைவு சிரமங்கள்', 'தூக்கம், நடத்தை சார்ந்த உதவி']
  },
  // SAMPLE lists, confirm with the hospital: [English, text, Tamil, text]
  general: [
    ['Fever, cold & infections', 'Consultation and treatment for common illnesses', 'காய்ச்சல், சளி, தொற்று', 'பொதுவான நோய்களுக்கு ஆலோசனையும் சிகிச்சையும்'],
    ['BP & sugar check', 'Regular monitoring and lifestyle advice', 'இரத்த அழுத்தம், சர்க்கரை பரிசோதனை', 'தொடர் கண்காணிப்பு, வாழ்க்கைமுறை ஆலோசனை'],
    ['Digestive problems', 'Acidity, constipation and appetite issues', 'செரிமானப் பிரச்சினைகள்', 'அசிடிட்டி, மலச்சிக்கல், பசியின்மை'],
    ['Skin & allergy', 'Rashes, itching and seasonal allergies', 'தோல், அலர்ஜி', 'தடிப்பு, அரிப்பு, பருவகால அலர்ஜி'],
    ["Women's health", 'Menstrual and post-delivery care', 'பெண்கள் நலம்', 'மாதவிடாய், பிரசவத்திற்குப் பிந்தைய கவனிப்பு'],
    ['Elderly care', 'Joint pain, weakness and routine check-ups', 'முதியோர் நலம்', 'மூட்டு வலி, பலவீனம், வழக்கமான பரிசோதனை'],
  ],
  physio: [
    ['Back & neck pain', 'PIVD / disc prolapse, spondylosis', 'முதுகு, கழுத்து வலி', 'டிஸ்க் விலகல் (PIVD), ஸ்பாண்டிலோசிஸ்'],
    ['Joint pain', 'Knee, shoulder, frozen shoulder', 'மூட்டு வலி', 'முழங்கால், தோள்பட்டை, உறைந்த தோள்பட்டை'],
    ['Nerve & stroke rehab', 'Paralysis and balance recovery', 'நரம்பு, பக்கவாத மறுவாழ்வு', 'பக்கவாதம், உடல் சமநிலை மீட்பு'],
    ['Sports & injury rehab', 'Sprains, post-fracture stiffness', 'விளையாட்டுக் காயங்கள்', 'சுளுக்கு, எலும்பு முறிவுக்குப் பின் விறைப்பு'],
    ['Post-surgery rehab', 'After knee / spine surgery', 'அறுவை சிகிச்சைக்குப் பின்', 'முழங்கால், முதுகெலும்பு அறுவை சிகிச்சைக்குப் பின்'],
    ['Posture & ergonomics', 'Exercises for desk workers', 'உடல் நிலை, அமரும் முறை', 'மேசைப் பணியாளர்களுக்கான உடற்பயிற்சிகள்'],
  ],
};

// Yagam Prasadam / Dakshinai shipped free to devotees who book a Yagam or register for a Kumbabishekam / homam
export const DAKSHINAI = { name: 'Yagam Prasadam & Dakshinai', ta: 'யாக பிரசாதம் & தட்சிணை', items: ['Rudraksha mala', 'Thiruneer (vibhuti)', 'Yagam prasadam & raksha'], items_ta: ['ருத்ராட்ச மாலை', 'திருநீறு', 'யாக பிரசாதம், ரட்சை'] };
