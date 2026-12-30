// What the backend's answers mean (backend/temple/accounts.py): [English, Tamil]
const MESSAGES = {
  name: ['Enter your full name.', 'உங்கள் முழுப் பெயரை எழுதவும்.'],
  mobile: ['Enter a 10-digit mobile number.', '10 இலக்க மொபைல் எண்ணை எழுதவும்.'],
  email: ['Check the email address.', 'மின்னஞ்சல் முகவரியைச் சரிபார்க்கவும்.'],
  dob: ['Check the date of birth.', 'பிறந்த தேதியைச் சரிபார்க்கவும்.'],
  id: ['Enter only the last 4 characters of your ID number.', 'அடையாள அட்டை எண்ணின் கடைசி 4 எழுத்துகளை மட்டும் எழுதவும்.'],
  login: ['Enter your mobile number or email address.', 'உங்கள் மொபைல் எண் அல்லது மின்னஞ்சலை எழுதவும்.'],
  password: ['Enter a password.', 'கடவுச்சொல்லை எழுதவும்.'],
  current: ['The present password is not right.', 'இப்போதைய கடவுச்சொல் சரியாக இல்லை.'],
  different: ['The two passwords are not the same.', 'இரண்டு கடவுச்சொற்களும் ஒன்றாக இல்லை.'],
  password_too_short: ['The password needs at least 8 characters.', 'கடவுச்சொல்லில் குறைந்தது 8 எழுத்துகள் வேண்டும்.'],
  password_too_common: ['Many people use this password. Choose another one.', 'பலரும் பயன்படுத்தும் கடவுச்சொல் இது. வேறு ஒன்றைத் தேர்ந்தெடுக்கவும்.'],
  password_too_similar: ['The password is too close to your name, number or email. Choose another one.', 'கடவுச்சொல் உங்கள் பெயர், எண் அல்லது மின்னஞ்சலைப் போலவே உள்ளது. வேறு ஒன்றைத் தேர்ந்தெடுக்கவும்.'],
  password_entirely_numeric: ['Use letters too, not only numbers.', 'எண்கள் மட்டும் போதாது, எழுத்துகளையும் சேர்க்கவும்.'],
  wrong: ['The mobile number, email or password is not right.', 'மொபைல் எண், மின்னஞ்சல் அல்லது கடவுச்சொல் சரியாக இல்லை.'],
  wait: ['Too many tries. Please wait 15 minutes.', 'பல முறை முயற்சித்துவிட்டீர்கள். 15 நிமிடம் காத்திருக்கவும்.'],
  staff: ['This is a staff account. Staff log in on the admin page with an OTP.', 'இது அலுவலகக் கணக்கு. அலுவலகத்தினர் நிர்வாகப் பக்கத்தில் OTP மூலம் உள்நுழையவும்.'],
  code: ['The code is not right, or its 10 minutes are over. You can ask for a new one.', 'குறியீடு சரியாக இல்லை, அல்லது 10 நிமிடம் முடிந்துவிட்டது. புதிய குறியீடு கேட்கலாம்.'],
  mobile_taken: ['This mobile number already has an account. Log in, or ask the temple office for help.', 'இந்த மொபைல் எண்ணுக்குக் கணக்கு ஏற்கெனவே உள்ளது. உள்நுழையவும், அல்லது கோயில் அலுவலகத்தில் உதவி கேட்கவும்.'],
  email_taken: ['This email address already has an account.', 'இந்த மின்னஞ்சலுக்குக் கணக்கு ஏற்கெனவே உள்ளது.'],
  signed_out: ['Your login has ended. Please log in again.', 'உங்கள் உள்நுழைவு முடிந்துவிட்டது. மீண்டும் உள்நுழையவும்.'],
};
const OFFLINE = ['This does not work right now. Please try again in a while.', 'இப்போது இதைச் செய்ய முடியவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும்.'];

/** '' → '' */
export const messageOf = (code, tx) => (code ? tx(...(MESSAGES[code] || OFFLINE)) : '');
