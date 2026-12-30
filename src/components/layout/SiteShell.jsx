import { LoginPopup } from '@/features/login/LoginPopup';
import { FloatingActions } from './FloatingActions';
import { Footer } from './Footer';
import { Header } from './Header';

/** Header, page and footer of every public page */
export const SiteShell = ({ children }) => (
  <>
    <Header />
    <main>{children}</main>
    <Footer />
    <FloatingActions />
    <LoginPopup />
  </>
);
