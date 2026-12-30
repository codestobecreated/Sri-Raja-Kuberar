'use client';
import { BookingCalendar, TimeSlots } from '@/components/shared';
import { AppLink, Checkbox } from '@/components/ui';
import { formatDate, percentOff, rupee } from '@/lib/format';
import { timePassed } from '@/lib/time';
import { useLanguage } from '@/providers/LanguageProvider';
import { StepTitle } from './StepTitle';

function PackageOption({ pkg, selected, onSelect }) {
  const { name, tx } = useLanguage();
  return (
    <label className={`flex items-center gap-3 cursor-pointer rounded-card border-2 border-sandal px-4 py-3 transition focus-within:ring-2 focus-within:ring-gold-400 ${selected ? 'pkg-selected' : 'hover:border-gold-300'}`}>
      <input type="radio" name="pkg" className="w-5 h-5 shrink-0 accent-temple-700" checked={selected} onChange={onSelect} />
      <span className="flex-1 min-w-0"><b className="block text-lg leading-tight text-temple-900">{name(pkg)}</b><span className="text-sm text-stone-600">{tx(pkg.persons > 1 ? `For ${pkg.persons} people` : 'For 1 person', `${pkg.persons} பேருக்கு`)}</span></span>
      <span className="text-right"><b className="block text-xl leading-tight text-temple-800">{rupee(pkg.price)}</b>{pkg.mrp > pkg.price && <span className="text-sm text-stone-600"><s>{rupee(pkg.mrp)}</s> <span className="font-semibold text-green-700">{tx(`${percentOff(pkg.price, pkg.mrp)}% off`, `${percentOff(pkg.price, pkg.mrp)}% தள்ளுபடி`)}</span></span>}</span>
    </label>
  );
}

const NoOpenDate = () => {
  const { tx } = useLanguage();
  return <p className="mt-5 rounded-card bg-gold-50 border border-gold-200 p-4 text-[15px] text-stone-800"><b className="block text-temple-900">{tx('No open date right now', 'இப்போது தேதி இல்லை')}</b>{tx('Ask the temple office for the next date, or ', 'அடுத்த தேதியைக் கோவில் அலுவலகத்தில் கேளுங்கள், அல்லது ')}<AppLink className="font-semibold text-temple-700 underline underline-offset-4" href="/poojas">{tx('see other poojas', 'மற்ற பூஜைகளைப் பாருங்கள்')}</AppLink>.</p>;
};

export function PackageStep({ booking: { pooja, dates, form, update, pkg, date, time, offer, chooseDate } }) {
  const { tx } = useLanguage(), info = date && dates.dayInfo(date), open = info?.status === 'open', closes = date && formatDate(dates.cutoffOf(date), { day: 'numeric', month: 'short' });
  const note = date && `${formatDate(date, { weekday: 'long', day: 'numeric', month: 'short' })}. ${open ? tx(`${info.left} of ${dates.capacity} places left, booking closes ${closes}.`, `${dates.capacity}-இல் ${info.left} இடங்கள் உள்ளன, பதிவு கடைசி நாள் ${closes}.`) : tx('Full.', 'இடங்கள் நிறைவு.')}`;
  return (
    <>
      <StepTitle title={tx('Choose a package', 'பேக்கேஜைத் தேர்ந்தெடுங்கள்')}>{tx('By how many names are read in the sankalpam.', 'சங்கல்பத்தில் எத்தனை பெயர்கள் என்பதைப் பொறுத்து.')}</StepTitle>
      <div className="space-y-2.5 mt-4">{pooja.pkgs.map(k => <PackageOption key={k.id} pkg={k} selected={k.id === pkg.id} onSelect={() => update({ pkgId: k.id })} />)}</div>
      {offer && <p className="mt-3 text-[15px] font-semibold text-green-700">{tx(`You are a member: ${offer.off}% less than these prices.`, `நீங்கள் உறுப்பினர்: இந்த விலைகளில் ${offer.off}% தள்ளுபடி உண்டு.`)}</p>}
      {!date ? <NoOpenDate /> : <>
      <p className="label !text-base mt-6">{tx('Pooja date', 'பூஜை தேதி')}</p>
      <BookingCalendar key={form.date ? 'chosen' : date} selected={date} min={dates.today} max={dates.lastDay} dayInfo={dates.dayInfo} onSelect={chooseDate} />
      <p className="label !text-base mt-6">{tx('Pooja time', 'பூஜை நேரம்')}</p>
      <TimeSlots slots={dates.times.map(t => ({ time: t, taken: !open || timePassed(date, t) }))} selected={time} onSelect={t => update({ time: t })} note={note} />
      <Checkbox className="mt-5 !text-[15px]" checked={form.gift} onChange={e => update({ gift: e.target.checked })}>{tx('This pooja is a gift for parents or friends (we send a greeting card on WhatsApp)', 'இது பெற்றோர் / நண்பர்களுக்கான பரிசு (வாழ்த்து அட்டை WhatsApp-இல் அனுப்பப்படும்)')}</Checkbox>
      </>}
    </>
  );
}
