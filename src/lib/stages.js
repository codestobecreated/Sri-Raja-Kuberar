// Stages of a booking; the number is saved as `status`.
export const STAGES = ['Booked', 'Sankalpam received', 'Pooja in progress', 'Video sent', 'Prasadam dispatched', 'Delivered'];
export const VIDEO_SENT = 3;
export const DISPATCHED = 4;
export const DELIVERED = 5;

/** Page of a parcel booked through Shiprocket, or undefined for a courier number typed in by the office */
export const trackingUrl = record => {
  const no = record.courier?.no || record.tracking;
  return record.shipmentId && no ? `https://shiprocket.co/tracking/${encodeURIComponent(no)}` : undefined;
};

/** Saved, but the temple office has not confirmed it yet */
export const isWaiting = b => !b.paid && !b.cancelled && !b.status;
/** The certificate is given only for a paid pooja that has been performed */
export const hasCertificate = b => !!b.paid && b.status >= VIDEO_SENT;
export const statusText = b => b.cancelled ? 'Cancelled' : isWaiting(b) ? 'Requested' : STAGES[b.status || 0];
