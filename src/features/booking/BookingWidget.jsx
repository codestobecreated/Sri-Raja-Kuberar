'use client';
import { useRef, useState } from 'react';
import { AppLink, Button, FormError } from '@/components/ui';
import { useOnline } from '@/hooks/useStore';
import { rupee } from '@/lib/format';
import { whatsAppLink } from '@/lib/whatsapp';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { Stepper } from './Stepper';
import { ContactStep } from './steps/ContactStep';
import { PackageStep } from './steps/PackageStep';
import { ReviewStep } from './steps/ReviewStep';
import { SankalpamStep } from './steps/SankalpamStep';
import { SendStep } from './steps/SendStep';
import { STEPS } from './useBooking';

const FORMS = [
  { Step: PackageStep, next: ['Enter names', 'பெயர்களை நிரப்பவும்'] },
  { Step: SankalpamStep, next: ['Continue', 'தொடரவும்'] },
  { Step: ContactStep, next: ['Review request', 'சரிபார்க்கவும்'] },
  { Step: ReviewStep, next: ['Create request', 'சமர்ப்பிக்கவும்'] },
  { Step: SendStep },
];

/** The booking form. On wide screens it stays in view: the step scrolls inside, the total and the button are always visible. */
export function BookingWidget({ booking }) {
  const { site } = useCatalog(), { pay } = useOnline(), { tx } = useLanguage(), { pooja, date, step, setStep, sending, pkg, totals } = booking, { Step, next } = FORMS[step - 1];
  const box = useRef(null), body = useRef(null), [error, setError] = useState('');

  function show() {
    body.current.scrollTop = 0;
    box.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function back() {
    setError('');
    setStep(step - 1);
    show();
  }
  async function forward() {
    const missing = booking.problem();
    setError(missing || '');
    if (missing) return;
    if (step < 4) setStep(step + 1);
    else {
      const failed = await booking.submit();
      if (failed) return setError(failed);
    }
    show();
  }
  return (
    <aside ref={box} id="book" aria-label={tx('Book this pooja', 'பூஜை பதிவு')} className="min-w-0 lg:sticky lg:top-24 scroll-mt-20 lg:scroll-mt-24">
      <div className="rounded-card overflow-hidden shadow-soft border border-sandal bg-white flex flex-col lg:max-h-[calc(100dvh-9.5rem)]">
        <div className="bg-temple-800 px-3 py-4 shrink-0"><Stepper steps={STEPS.map(s => tx(...s))} current={step} /></div>
        <div ref={body} onChange={() => setError('')} onClick={() => setError('')} className="relative p-5 lg:overflow-y-auto lg:overscroll-contain lg:min-h-0"><Step booking={booking} /></div>
        {next && (
          <div className="shrink-0 border-t border-sandal px-5 py-4">
            <div className="flex items-center justify-between gap-3 mb-3"><span className="text-sm text-stone-600">{tx(pkg.name, pkg.name_ta || pkg.name)}{step === 4 && totals.delivery > 0 && tx(' with prasadam', ' + பிரசாதம்')}</span><b className="text-xl text-temple-800">{rupee(step === 4 ? totals.total : totals.base)}</b></div>
            {!date && <Button className="w-full" href={whatsAppLink(site, `Vanakkam, when is the next ${pooja.name}?`)}>{tx('Ask for the next date', 'அடுத்த தேதியைக் கேளுங்கள்')}</Button>}
            {date && <div className="flex gap-3">{step > 1 && <Button variant="outline" onClick={back} disabled={sending}>{tx('Back', 'பின்')}</Button>}<Button className="flex-1" onClick={forward} disabled={sending}>{sending ? tx('Saving your request…', 'சேமிக்கிறது…') : tx(...next)}</Button></div>}
            <FormError>{error}</FormError>
          </div>
        )}
      </div>
      <p className="text-sm text-center text-stone-600 mt-3">{!pay && tx('No online payment on this page. ', 'இங்கு பணம் செலுத்த வேண்டியதில்லை. ')}{tx('Need help? ', 'உதவி வேண்டுமா? ')}<AppLink className="text-temple-700 font-semibold underline underline-offset-4" href={whatsAppLink(site)}>{tx('WhatsApp us', 'WhatsApp செய்யுங்கள்')}</AppLink></p>
    </aside>
  );
}
