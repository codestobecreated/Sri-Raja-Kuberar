'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui';

/** Shown only when the browser offers to install the site as an app */
export function InstallAppButton() {
  const [offer, setOffer] = useState(null);
  useEffect(() => {
    const onOffer = e => { e.preventDefault(); setOffer(e); };
    window.addEventListener('beforeinstallprompt', onOffer);
    return () => window.removeEventListener('beforeinstallprompt', onOffer);
  }, []);
  return offer && <Button variant="ghost" className="mt-5 text-sm !py-2" onClick={() => offer.prompt()}>Install app</Button>;
}
