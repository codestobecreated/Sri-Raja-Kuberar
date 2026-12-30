'use client';
import { useState } from 'react';
import { RequestSentModal } from '@/components/shared/RequestSentModal';
import { toast } from '@/components/ui/Toaster';
import { submitRequest } from '@/lib/store/sync';

/**
 * Saves a request (order, donation …) and shows the "send it on WhatsApp" dialog.
 * send(key, item, describe): describe(saved) → { title, summary, lines } for the dialog. Resolves to the saved item, or null.
 * Render {dialog} once in the page.
 */
export function useRequest() {
  const [sent, setSent] = useState(null), [sending, setSending] = useState(false);
  async function send(key, item, describe) {
    setSending(true);
    const { item: saved, error } = await submitRequest(key, { ...item, created: new Date().toISOString() });
    setSending(false);
    if (error) { toast(error, { ms: 5000 }); return null; }
    setSent({ id: saved.id, kind: key, record: saved, ...describe(saved) });
    return saved;
  }
  return { send, sending, dialog: <RequestSentModal request={sent} onClose={() => setSent(null)} /> };
}
