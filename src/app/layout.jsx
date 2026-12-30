import { cookies, headers } from 'next/headers';
import { Anek_Tamil } from 'next/font/google';
import { Providers } from '@/providers/Providers';
import { getContent } from '@/lib/content';
import { LANG_COOKIE, isLang } from '@/lib/i18n';
import { hostOf, sitesOf } from '@/lib/sites';
import { todayIso } from '@/lib/time';
import '@/styles/globals.css';

// One family for headings and text; it holds Tamil and English letters, so the two languages look alike
const anek = Anek_Tamil({ subsets: ['latin', 'tamil'], variable: '--font-anek' });

export const metadata = {
  title: { default: 'Sri Navapasana Raja Murugan', template: '%s – Sri Navapasana Raja Murugan' },
  referrer: 'no-referrer', // Google serves the temple photos only without a referrer
  icons: { icon: [{ url: '/favicon.ico', sizes: '16x16 32x32 48x48' }, { url: '/assets/icon-192.png', type: 'image/png', sizes: '192x192' }], apple: '/assets/apple-touch-icon.png' },
  manifest: '/manifest.json',
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#5e1712' };

export default async function RootLayout({ children }) {
  const [content, cookieStore, requestHeaders] = await Promise.all([getContent(), cookies(), headers()]);
  const saved = cookieStore.get(LANG_COOKIE)?.value, lang = isLang(saved) ? saved : 'en';
  return (
    <html lang={lang} className={anek.variable} data-scroll-behavior="smooth">
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body className="font-sans" suppressHydrationWarning>
        <Providers content={content} today={todayIso()} lang={lang} sites={sitesOf(hostOf(requestHeaders))}>{children}</Providers>
      </body>
    </html>
  );
}
