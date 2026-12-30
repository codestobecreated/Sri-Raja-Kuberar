import { AppLink } from '@/components/ui';
import { showLogin } from '@/lib/loginPopup';
import { useSites } from '@/providers/SitesProvider';

/** Opens the login window. The hospital has its own address, where devotees are not signed in: there it leads to the temple's site. */
export function LoginLink({ onClick, ...props }) {
  if (useSites().main) return <AppLink href="/login" {...props} />;
  return <button type="button" onClick={() => { onClick?.(); showLogin(); }} {...props} />;
}
