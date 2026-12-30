// Online payment of a saved request with Razorpay Checkout. The backend decides the amount and confirms the payment.
import { apiPost } from './api';
import { putServerRecord, refreshState } from './store/sync';

const CHECKOUT = 'https://checkout.razorpay.com/v1/checkout.js';
let loading = null;

const loadCheckout = () => (loading ||= new Promise((resolve, reject) => {
  const script = document.createElement('script');
  script.src = CHECKOUT;
  script.onload = resolve;
  script.onerror = () => { loading = null; script.remove(); reject(new Error('blocked')); };
  document.head.append(script);
}));

function paidNow(key, item) {
  putServerRecord(key, item);
  if (key === 'members') refreshState();
  return { item };
}

/** → { item } once paid, { pending } when Razorpay has not confirmed yet, { closed } when the devotee closes it, or { error } */
export async function payOnline(key, record, title) {
  const { data: order } = await apiPost('pay/start', { key, id: record.id });
  if (!order?.ok) return { error: order?.error || 'The payment could not be started. Please try again.' };
  if (order.paid) return paidNow(key, order.item); // an earlier payment the website had not heard of
  try { await loadCheckout(); } catch { return { error: 'The payment page could not be opened. Please check your connection.' }; }
  return new Promise(resolve => {
    new window.Razorpay({
      key: order.keyId, order_id: order.orderId, amount: order.amount, currency: 'INR', name: title, description: `Request ${record.id}`,
      prefill: { name: record.contact || record.name || '', contact: record.mobile || '', email: record.email || '' }, theme: { color: '#781f17' },
      modal: { ondismiss: () => resolve({ closed: true }) },
      handler: async res => {
        const { data } = await apiPost('pay/finish', { key, id: record.id, paymentId: res.razorpay_payment_id, signature: res.razorpay_signature });
        if (data?.ok && !data.pending) resolve(paidNow(key, data.item));
        else resolve({ pending: true });
      },
    }).open();
  });
}
