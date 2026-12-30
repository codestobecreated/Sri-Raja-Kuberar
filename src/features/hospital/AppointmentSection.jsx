'use client';
import { useState } from 'react';
import { BookingCalendar, TimeSlots, WhatsAppButton } from '@/components/shared';
import { Button, FormError, Input, Modal, Select, Textarea, formValues } from '@/components/ui';
import { formatDate, isValidMobile, newId } from '@/lib/format';
import { submitRequest } from '@/lib/store/sync';
import { addDays } from '@/lib/time';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { ANCHOR } from './sections';
import { useAppointmentSlots } from './useAppointmentSlots';

// Saved in English, whatever the visitor's language
const DEPARTMENTS = [
  ['General Medicine', 'பொது மருத்துவம்'], ['Siddha Medicine', 'சித்த மருத்துவம்'], ['Physiotherapy', 'பிசியோதெரபி'],
  ['Brain Development (children)', 'மூளை வளர்ச்சி (குழந்தைகள்)'], ['Viralli Herbal Pharma (medicine enquiry)', 'மருந்து விசாரணை'],
];
const VISITS = [['In person', 'நேரில்'], ['Video consultation', 'வீடியோ ஆலோசனை']];
const LONG_DATE = { weekday: 'long', day: 'numeric', month: 'long' };

function SavedModal({ appointment: a, onClose }) {
  const { hospital } = useCatalog(), { tx, dayText } = useLanguage();
  const dept = DEPARTMENTS.find(([en]) => en === a.dept), title = tx('Appointment request saved', 'முன்பதிவு கோரிக்கை பதிவானது');
  const message = [`Appointment – ${hospital.name}`, `ID: ${a.id}`, `Name: ${a.name}`, `Dept: ${a.dept}`, `Date: ${formatDate(a.date)} at ${a.time}`, `Mode: ${a.mode}`, `Concern: ${a.note || '-'}`].join('\n');
  return (
    <Modal onClose={onClose} label={title}>
      <div className="p-6 sm:p-8 text-center">
        <h3 className="font-display font-bold text-2xl text-emerald-950 px-8">{title}</h3>
        <p className="mt-4 text-lg text-emerald-950"><b>{dayText(a.date, LONG_DATE)}, {a.time}</b><br />{dept ? tx(...dept) : a.dept}</p>
        <p className="mt-1 text-stone-600">ID {a.id}</p>
        <p className="mt-4 mb-5 text-stone-700">{tx('Send it on WhatsApp now, so the hospital can confirm.', 'மருத்துவமனை உறுதி செய்ய, இதை இப்போதே WhatsApp-இல் அனுப்புங்கள்.')}</p>
        <WhatsAppButton text={message}>{tx('Send on WhatsApp', 'WhatsApp-இல் அனுப்பு')}</WhatsAppButton>
      </div>
    </Modal>
  );
}

const Step = ({ children }) => <h3 className="text-xl font-bold text-emerald-950 mb-3">{children}</h3>;

export function AppointmentSection({ department, onDepartment }) {
  const { hospital, today } = useCatalog(), { tx, dayText } = useLanguage(), slots = useAppointmentSlots();
  const [date, setDate] = useState(null), [time, setTime] = useState(null);
  const [error, setError] = useState(''), [saving, setSaving] = useState(false), [saved, setSaved] = useState(null);
  // 1 February 2026 is a Sunday (0)
  const closed = hospital.closedDays.map(n => dayText(new Date(2026, 1, 1 + n), { weekday: 'long' })).join(', ');

  async function submit(e) {
    const form = e.currentTarget, f = formValues(e);
    if (!date) return setError(tx('Choose a date on the calendar.', 'நாட்காட்டியில் ஒரு தேதியைத் தேர்ந்தெடுக்கவும்.'));
    if (!time) return setError(tx('Choose a time.', 'ஒரு நேரத்தைத் தேர்ந்தெடுக்கவும்.'));
    if (!f.name.trim()) return setError(tx("Enter the patient's name.", 'நோயாளியின் பெயரை எழுதவும்.'));
    if (!isValidMobile(f.mobile)) return setError(tx('Enter a 10-digit mobile number.', '10 இலக்க மொபைல் எண்ணை எழுதவும்.'));
    // checked again right before saving – the day may have filled up meanwhile
    if (slots.isFull(date) || slots.isTaken(date, time)) return setError(tx('Sorry, that time was just taken. Please choose another.', 'மன்னிக்கவும், அந்த நேரம் இப்போதுதான் நிறைந்தது. வேறு நேரத்தைத் தேர்ந்தெடுக்கவும்.'));
    setError('');
    setSaving(true);
    const res = await submitRequest('appointments', { id: newId('AP'), ...f, date, time, status: 'booked', created: new Date().toISOString() });
    setSaving(false);
    if (res.error) return setError(res.error);
    form.reset();
    setDate(null);
    setTime(null);
    setSaved(res.item);
  }
  return (
    <section id="appointment" className={`bg-[#f8ecd6] ${ANCHOR}`}><div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      <h2 className={`font-display font-bold text-emerald-950 ${tx('text-[2rem] md:text-[2.75rem] leading-[1.1]', 'text-2xl md:text-[2rem] leading-snug')}`}>{tx('Book an appointment', 'மருத்துவர் முன்பதிவு')}</h2>
      <p className="mt-3 text-base md:text-lg text-stone-700">{tx(`We see at most ${slots.limit} patients a day.`, `ஒரு நாளில் அதிகபட்சம் ${slots.limit} பேர் மட்டுமே.`)}{closed && ` ${tx(`Closed on ${closed}.`, `${closed} விடுமுறை.`)}`}</p>
      <form onSubmit={submit} onChange={() => setError('')} noValidate className="mt-7 grid lg:grid-cols-5 gap-5 lg:gap-6 items-start">
        <div className="lg:col-span-3 min-w-0 card p-4 md:p-6">
          <Step>{tx('Date', 'தேதி')}</Step>
          <BookingCalendar selected={date} min={today} max={addDays(today, hospital.bookAheadDays)} dayInfo={slots.dayInfo} onSelect={d => { setDate(d); setTime(null); setError(''); }} />
          <div className="mt-6"><Step>{tx('Time', 'நேரம்')}</Step></div>
          <TimeSlots slots={date ? slots.slotsOn(date) : []} selected={time} onSelect={t => { setTime(t); setError(''); }} />
        </div>
        <div className="lg:col-span-2 min-w-0 card p-4 md:p-6 grid gap-4">
          <Step>{tx('Patient', 'நோயாளி')}</Step>
          <Input label={tx('Patient name *', 'நோயாளி பெயர் *')} name="name" autoComplete="name" />
          <Input label={tx('Mobile / WhatsApp number *', 'மொபைல் / WhatsApp எண் *')} name="mobile" inputMode="tel" autoComplete="tel" />
          <Select label={tx('Department', 'பிரிவு')} name="dept" value={department} onChange={e => onDepartment(e.target.value)}>{DEPARTMENTS.map(([en, ta]) => <option key={en} value={en}>{tx(en, ta)}</option>)}</Select>
          <div className="grid grid-cols-2 gap-3"><Input label={tx('Age', 'வயது')} name="age" type="number" min="0" max="120" /><Select label={tx('Visit', 'ஆலோசனை முறை')} wrapClassName="min-w-0" name="mode">{VISITS.map(([en, ta]) => <option key={en} value={en}>{tx(en, ta)}</option>)}</Select></div>
          <Textarea label={tx('Health problem', 'உடல்நலப் பிரச்சினை')} name="note" rows="3" />
          <div className="border-t border-sandal pt-4">
            <p className="text-lg text-emerald-950" aria-live="polite">{date ? <b>{dayText(date, LONG_DATE)}{time && `, ${time}`}</b> : <span className="text-stone-600">{tx('No date chosen yet', 'தேதி இன்னும் தேர்ந்தெடுக்கவில்லை')}</span>}</p>
            <FormError>{error}</FormError>
            <Button type="submit" disabled={saving} className="w-full mt-3 text-lg">{tx('Book appointment', 'முன்பதிவு செய்')}</Button>
            <p className="mt-3 text-sm text-stone-600 text-center">{tx('In an emergency, go to the nearest hospital.', 'அவசர நிலையில் அருகிலுள்ள மருத்துவமனைக்குச் செல்லவும்.')}</p>
          </div>
        </div>
      </form>
    </div>
      {saved && <SavedModal appointment={saved} onClose={() => setSaved(null)} />}
    </section>
  );
}
