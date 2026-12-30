import { rupee } from '@/lib/format';

/** The dialog after a donation request. label: the cause in the chosen language; the WhatsApp message is in English for the temple office */
export const sentText = (tx, label) => s => ({
  title: tx('Donation request ready', 'நன்கொடை கோரிக்கை தயார்'), summary: `${rupee(s.amount)} · ${label}`,
  lines: ['Vanakkam, I would like to donate.', `Request ID: ${s.id}`, `Cause: ${s.cause}`, `Amount: ${rupee(s.amount)}${s.monthly ? ' every month' : ''}`, `Name: ${s.name}`, `Mobile: ${s.mobile}`],
});
