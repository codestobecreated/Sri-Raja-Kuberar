import { rupee, sumOf } from '@/lib/format';
import { useLanguage } from '@/providers/LanguageProvider';

/** What went back to the devotee, or is on its way. Refunds are made in the Razorpay dashboard and reach the record by its webhook. */
export function RefundNote({ record: r, className = 'mt-3 text-stone-800' }) {
  const { tx } = useLanguage(), coming = sumOf((r.refunds || []).filter(x => x.state === 'pending'), 'amount');
  if (!r.refunded && !coming) return null;
  return (
    <p className={className}>
      {r.refunded > 0 && tx(`${rupee(r.refunded)} was refunded to the account or card you paid from. `, `${rupee(r.refunded)} நீங்கள் செலுத்திய கணக்கிற்கோ கார்டிற்கோ திருப்பி அனுப்பப்பட்டது. `)}
      {coming > 0 && tx(`A refund of ${rupee(coming)} is on its way. It takes 5 to 7 working days.`, `${rupee(coming)} திரும்ப வந்துகொண்டிருக்கிறது. 5 முதல் 7 வேலை நாட்கள் ஆகும்.`)}
    </p>
  );
}
