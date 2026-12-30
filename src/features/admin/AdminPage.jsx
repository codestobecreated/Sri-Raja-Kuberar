'use client';
import { useEffect } from 'react';
import { toast } from '@/components/ui';
import { useHydrated } from '@/hooks/useBrowser';
import { useStored } from '@/hooks/useStore';
import { connection, startAdmin, stopAdmin } from '@/lib/store/sync';
import { AdminLogin } from './AdminLogin';
import { AdminShell } from './AdminShell';

/** Staff numbers (RK_STAFF_MOBILES on the backend) work on every devotee's records; others see this browser's data. */
export function AdminPage() {
  const ready = useHydrated(), session = useStored('adm_session'), loggedIn = !!session;
  useEffect(() => {
    if (!loggedIn) return;
    let open = true;
    startAdmin().then(staff => {
      if (open && !staff && connection() === 'online') toast('This mobile is not a staff number on the server – showing this browser’s data only', { ms: 5000 });
    });
    return () => { open = false; stopAdmin(); };
  }, [loggedIn]);
  if (!ready) return <div className="min-h-screen bg-[#f4f6f5]" />;
  return session ? <AdminShell session={session} /> : <AdminLogin />;
}
