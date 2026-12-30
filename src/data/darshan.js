// Special Darshan. Keep times, prices and capacity the same as in the backend (temple/rules.py).
export const DARSHAN_TIMES = [
  { en: 'Morning', ta: 'காலை', slots: ['06:30 AM', '07:30 AM', '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM'] },
  { en: 'Evening', ta: 'மாலை', slots: ['04:30 PM', '05:30 PM', '06:30 PM', '07:30 PM', '08:30 PM'] },
];
export const DARSHAN_TICKETS = [
  { id: 'special', price: 250, name: 'Special', ta: 'சிறப்பு தரிசனம்', text: 'Priority darshan at your time', text_ta: 'உங்கள் நேரத்தில் முன்னுரிமை தரிசனம்' },
  { id: 'vip', price: 500, name: 'VIP + Archana', ta: 'VIP + அர்ச்சனை', text: 'Priority darshan and an archana in your name', text_ta: 'முன்னுரிமை தரிசனம், உங்கள் பெயரில் அர்ச்சனை' },
];
export const DARSHAN_CAPACITY = 30; // persons per time, unless staff set another number
