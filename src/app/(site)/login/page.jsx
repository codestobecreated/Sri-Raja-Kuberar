import { redirect } from 'next/navigation';

/** The login is a window over the page (features/login/LoginPopup.jsx). This address, from older links, opens it on the account page. */
export default function Page() {
  redirect('/account');
}
