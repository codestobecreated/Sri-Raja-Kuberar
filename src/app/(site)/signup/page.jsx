import { redirect } from 'next/navigation';

/** Opens the sign-up window on the account page */
export default function Page() {
  redirect('/account#signup');
}
