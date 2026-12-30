// Template policy text – have it reviewed by the trust's legal advisor before going live.
// sections: [heading, text, text while online payment is on (if different)]; no heading → plain paragraph. {contact} becomes the temple's email and phone.
export const POLICIES = {
  terms: {
    title: 'Terms & Conditions',
    sections: [
      [null, 'By using this website and booking any service, you agree to these terms.'],
      ['Bookings', 'Poojas are performed on the date shown on the pooja page. Sankalpam details you enter (names, nakshatra, rasi, gothram) are recited exactly as provided; please check them before payment.'],
      ['Video & photo proof', 'Video and photos are shared on the WhatsApp number provided, usually within 24 hours after the pooja. Recordings are for personal use.'],
      ['Prasadam', 'Prasadam is a blessed offering and may vary in contents. Delivery timelines are in our Shipping Policy.'],
      ['Pricing', 'Prices are in INR. No payment is taken on this website: the temple office confirms your request and shares the payment details. A booking is confirmed only after that.',
        'Prices are in INR. You can pay on this website by UPI, card or net banking through Razorpay, or ask the temple office for the payment details. A booking is confirmed only after the payment is received.'],
      ['Subscriptions and memberships', 'Monthly subscriptions are paid one month at a time and memberships once. Nothing is taken automatically: a subscription continues only when you pay for the next month.'],
      ['Conduct', 'Reviews must be truthful and respectful. We may remove content that violates these terms.'],
      ['Contact', '{contact}'],
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      [null, 'We respect your privacy and collect only what is needed to perform your pooja and deliver prasadam.'],
      ['What we collect', 'Name, mobile number, email, sankalpam details (names, nakshatra, rasi, gothram), delivery address and payment status. This website does not ask for or store card or UPI details.'],
      ['How we use it', 'To perform poojas, send booking updates on WhatsApp/SMS/email, deliver prasadam, issue receipts, and – only with your consent – send newsletters and reminders.'],
      ['Sharing', 'Shared only with priests performing the pooja, courier partners and payment processors. We never sell your data.'],
      ['Your choices', 'You can update family profiles, unsubscribe from messages, or request deletion of your account by contacting us.'],
      ['Cookies', 'We use essential storage to remember your cart, language and login.'],
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    sections: [
      ['Cancellation by devotee', 'Bookings cancelled before the booking cutoff date receive a full refund. After the cutoff, preparations and sankalpam lists are finalised and the booking cannot be cancelled, but it may be moved to another date once.'],
      ['Cancellation by temple', 'If a pooja cannot be performed for any reason, you will receive a full refund or may choose another date.'],
      ['Products', 'Creations items may be returned unused within 7 days of delivery. Prasadam cannot be returned.'],
      ['Donations', 'Donations are non-refundable once a receipt is issued.'],
      ['Refund timeline', 'Refunds are processed within 5–7 working days to the original payment method.'],
    ],
  },
  shipping: {
    title: 'Shipping Policy',
    sections: [
      ['Prasadam dispatch', 'Prasadam is dispatched within 2 working days after the pooja date.'],
      ['Delivery time', 'India: 3–7 working days. International: 10–20 working days, depending on customs.'],
      ['Charges', 'Prasadam delivery is ₹99 within India. Products ship free on orders above ₹999. For other countries, ask us for the courier charge.'],
      ['Tracking', 'A courier tracking number is sent on WhatsApp and SMS as soon as your parcel is dispatched, and is also visible on the Track Booking page.'],
      ['Damaged parcels', 'Please share a photo on WhatsApp within 48 hours of delivery and we will reship.'],
    ],
  },
};
export const policyId = id => (Object.hasOwn(POLICIES, id ?? '') ? id : 'terms');
