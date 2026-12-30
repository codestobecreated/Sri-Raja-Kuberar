'use client';
import { Modal } from '@/components/ui';
import { useLanguage } from '@/providers/LanguageProvider';
import { PayNow } from './PayNow';
import { WhatsAppButton } from './WhatsAppButton';

// Without online payment (see PayNow) every form saves an unpaid request, the devotee sends it on WhatsApp, and the
// temple office confirms it and shares the payment details.
export const REQUEST_NOTE = 'Not confirmed yet. Send this on WhatsApp – the temple office will confirm it and share the payment details. Please do not pay anyone before that.';
export const REQUEST_NOTE_TA = 'இன்னும் உறுதியாகவில்லை. இதை WhatsApp-இல் அனுப்புங்கள்; கோவில் அலுவலகம் உறுதி செய்து கட்டண விவரத்தை அனுப்பும். அதற்கு முன் யாருக்கும் பணம் செலுத்த வேண்டாம்.';

/** request: { title, id, kind, record, summary, lines } – `lines` is the WhatsApp message */
export function RequestSentModal({ request, onClose }) {
  const { tx } = useLanguage();
  if (!request) return null;
  return (
    <Modal onClose={onClose} label={request.title}>
      <div className="p-8 text-center">
        <h3 className="font-display font-bold text-2xl text-temple-900 px-6">{request.title}</h3>
        <p className="text-gray-700 mt-2">{request.summary}</p>
        <p className="text-sm text-gray-600 mt-1">{tx('Request ID', 'கோரிக்கை எண்')} <b>{request.id}</b></p>
        <PayNow key={request.id} kind={request.kind} record={request.record}><p className="text-sm text-gray-700 mt-4 rounded-xl bg-gold-50 border border-gold-200 p-3">{tx(REQUEST_NOTE, REQUEST_NOTE_TA)}</p></PayNow>
        <div className="mt-5"><WhatsAppButton text={request.lines.join('\n')}>{tx('Send on WhatsApp', 'WhatsApp-இல் அனுப்பு')}</WhatsAppButton></div>
      </div>
    </Modal>
  );
}
