import { Input, Textarea } from '@/components/ui';
import { useStored } from '@/hooks/useStore';
import { isPan, taxApproved } from '@/lib/donations';
import { useLanguage } from '@/providers/LanguageProvider';

/** PAN, address and email of the donor, for the receipt */
export function TaxFields({ f, set }) {
  const { tx } = useLanguage(), approved = taxApproved(useStored('adm_trust'));
  return (
    <div className="grid gap-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <Input label={tx('PAN *', 'PAN எண் *')} maxLength={10} autoComplete="off" autoCapitalize="characters" placeholder="ABCDE1234F" className="uppercase placeholder:normal-case" value={f.pan} onChange={set('pan')} />
        <Input label={tx('Email (optional)', 'மின்னஞ்சல் (விரும்பினால்)')} type="email" autoComplete="email" value={f.email} onChange={set('email')} />
      </div>
      <Textarea label={tx('Address with PIN code *', 'முகவரி, பின்கோடுடன் *')} rows="2" maxLength={300} autoComplete="street-address" value={f.address} onChange={set('address')} />
      <p className="text-[15px] leading-snug text-stone-600">{approved
        ? tx('Write your name as on the PAN card. You get the receipt right after paying, and the 80G certificate (Form 114) by 31 May after the financial year.', 'PAN கார்டில் உள்ளபடி பெயரை எழுதுங்கள். செலுத்தியதும் ரசீது கிடைக்கும்; 80G சான்றிதழ் (Form 114) நிதியாண்டு முடிந்து மே 31-க்குள் வரும்.')
        : tx('Write your name as on the PAN card. You get the receipt right after paying.', 'PAN கார்டில் உள்ளபடி பெயரை எழுதுங்கள். செலுத்தியதும் ரசீது கிடைக்கும்.')}</p>
    </div>
  );
}

/** What is missing in them, or '' */
export function taxError(f, tx) {
  if (!isPan(f.pan)) return tx('Enter the PAN: 10 characters, like ABCDE1234F.', 'PAN எண்ணை எழுதவும்: ABCDE1234F போல 10 எழுத்துகள்.');
  if (f.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) return tx('Check the email address, or leave it empty.', 'மின்னஞ்சல் முகவரியைச் சரிபார்க்கவும், அல்லது காலியாக விடவும்.');
  return f.address.trim().length >= 10 ? '' : tx('Enter your address with PIN code.', 'பின்கோடுடன் உங்கள் முகவரியை எழுதவும்.');
}
export const taxDetails = (f, lang) => ({ pan: f.pan.replace(/\s/g, '').toUpperCase(), email: f.email.trim(), address: f.address.trim(), lang });
