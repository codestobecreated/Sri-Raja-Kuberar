'use client';
import { useState } from 'react';
import { GOTHRAMS } from '@/data/astrology';
import { DEFAULT_COUPONS } from '@/data/coupons';
import { useMemberOffer, useRecords, useStored, useUser } from '@/hooks/useStore';
import { byId } from '@/lib/catalog';
import { isPin, isValidMobile, newId } from '@/lib/format';
import { getLocal } from '@/lib/store/local';
import { saveData, submitRequest } from '@/lib/store/sync';
import { timePassed } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { useBookingDates } from './useBookingDates';

export const PRASADAM_FEE = 99;
export const STEPS = [['Package', 'பேக்கேஜ்'], ['Sankalpam', 'சங்கல்பம்'], ['Contact', 'தொடர்பு'], ['Review', 'சரிபார்ப்பு'], ['Send', 'அனுப்பு']];
const REFERRAL_DISCOUNT = 0.1;
const NEW_MEMBER = { name: '', nak: '', rasi: '', goth: GOTHRAMS[0] };

/** Everything the devotee has entered in the booking form, and the rules of each step. */
export function useBooking(pooja, { date: askedDate, gift = false }) {
  const { temples } = useCatalog(), user = useUser(), offer = useMemberOffer(), { tx } = useLanguage(), dates = useBookingDates(pooja);
  const family = useRecords('family'), referralCode = useStored('refCode'), coupons = useStored('adm_coupons') || DEFAULT_COUPONS;
  const [step, setStep] = useState(1), [sending, setSending] = useState(false), [booking, setBooking] = useState(null);
  const [form, setForm] = useState({
    pkgId: pooja.pkgs[0].id, date: null, time: null, gift, giftTo: { name: '', phone: '', msg: '' }, members: [], saveFamily: false,
    name: null, mobile: null, email: '', prasadam: true, address: { line: '', city: '', state: 'Tamil Nadu', pin: '', country: 'India' },
    coupon: '', discount: 0, agreed: false,
  });
  const update = patch => setForm(f => ({ ...f, ...patch }));

  const pkg = byId(pooja.pkgs, form.pkgId);
  // until the devotee picks a date: the date in the address, else the first one with free seats
  const date = form.date || (askedDate && dates.isOpen(askedDate) ? askedDate : dates.firstOpen);
  const time = dates.times.length === 1 ? dates.times[0] : form.time;
  const members = Array.from({ length: pkg.persons }, (_, i) => form.members[i] || NEW_MEMBER);
  const name = form.name ?? (user?.name || members[0].name), mobile = form.mobile ?? (user?.mobile || '');
  const delivery = form.prasadam && !pooja.yagam ? PRASADAM_FEE : 0, member = offer && offer.off / 100 >= form.discount ? offer : null; // the larger of member's discount and coupon, as in the backend
  const discount = Math.round(member ? pkg.price * member.off / 100 : pkg.price * form.discount);
  const totals = { base: pkg.price, delivery, discount, total: pkg.price + delivery - discount };

  const chooseDate = day => update({ date: day, time: null });
  const setMember = (i, patch) => update({ members: members.map((m, n) => (n === i ? { ...m, ...patch } : m)) });
  const fillFromFamily = () => update({ members: members.map((m, i) => (family[i] ? { ...NEW_MEMBER, ...family[i] } : m)) });

  function applyCoupon(text) {
    const code = text.trim().toUpperCase();
    const coupon = coupons.find(c => c.code === code && c.on && c.until >= dates.today); // the backend checks the code again (temple/rules.py)
    const off = coupon ? coupon.off / 100 : (code && (code === referralCode || code.startsWith('RKREF')) ? REFERRAL_DISCOUNT : 0);
    if (offer && off && offer.off / 100 >= off) return 'member'; // the member's discount is not smaller: it stays
    update({ coupon: off ? code : '', discount: off });
    return off ? 'coupon' : '';
  }

  /** What is still missing in the current step, or null */
  function problem() {
    const { giftTo, address } = form;
    if (step === 1) {
      if (!date || !dates.isOpen(date)) return tx('Please choose an available date on the calendar.', 'நாட்காட்டியில் ஒரு தேதியைத் தேர்ந்தெடுக்கவும்.');
      if (!time) return tx('Please choose a time for the pooja.', 'பூஜை நேரத்தைத் தேர்ந்தெடுக்கவும்.');
      if (timePassed(date, time)) return tx('That time has already passed today. Please choose a later time or another date.', 'அந்த நேரம் கடந்துவிட்டது. வேறு நேரம் அல்லது தேதியைத் தேர்ந்தெடுக்கவும்.');
    }
    if (step === 2) {
      if (members.some(m => !m.name.trim() || !m.nak || !m.rasi)) return tx('Please fill name, nakshatra and rasi for every devotee.', 'ஒவ்வொருவரின் பெயர், நட்சத்திரம், ராசியை நிரப்பவும்.');
      if (form.gift && (!giftTo.name || !giftTo.phone)) return tx('Please enter recipient name and WhatsApp number for the gift.', 'பரிசு பெறுபவரின் பெயர், WhatsApp எண்ணை நிரப்பவும்.');
    }
    if (step === 3) {
      if (!name.trim()) return tx('Please enter your name.', 'உங்கள் பெயரை நிரப்பவும்.');
      if (!isValidMobile(mobile)) return tx('Please enter a valid mobile number with 10 digits.', '10 இலக்க மொபைல் எண்ணைச் சரியாக நிரப்பவும்.');
      if (form.prasadam && (!address.line || !address.city || !address.pin)) return tx('Please enter the delivery address for prasadam.', 'பிரசாதம் அனுப்ப வேண்டிய முகவரியை நிரப்பவும்.');
      if (form.prasadam && address.country === 'India' && !isPin(address.pin)) return tx('Please enter a PIN code with 6 digits.', '6 இலக்க பின்கோடை நிரப்பவும்.');
    }
    if (step === 4 && !form.agreed) return tx('Please accept the terms to continue.', 'தொடர விதிமுறைகளை ஏற்கவும்.');
    return null;
  }

  /** Saves the request. → error text, or null when it is saved */
  async function submit() {
    setSending(true);
    const res = await submitRequest('bookings', {
      id: newId(), pooja: pooja.id, name: pooja.name, temple: byId(temples, pooja.temple).name, date, time, pkg: pkg.name, members,
      contact: name, mobile, email: form.email, amount: totals.total, coupon: member ? '' : form.coupon, currency: 'INR',
      prasadam: form.prasadam, dakshinai: !!pooja.yagam, address: form.prasadam ? { ...form.address, pin: form.address.pin.trim(), state: form.address.country === 'India' ? form.address.state : '' } : null, gift: form.gift ? form.giftTo : null,
      created: new Date().toISOString(), status: 0, courier: null,
    });
    setSending(false);
    if (res.error) return res.error;
    if (form.saveFamily) saveData('family', [...family, ...members.filter(m => !family.some(f => f.name === m.name))]);
    if (!getLocal('user', null)) saveData('user', { name, mobile, guest: true });
    setBooking(res.item);
    setStep(5);
    return null;
  }
  return { pooja, dates, form, update, step, setStep, sending, booking, pkg, date, time, members, name, mobile, member, offer, totals, user, family, chooseDate, setMember, fillFromFamily, applyCoupon, problem, submit };
}
