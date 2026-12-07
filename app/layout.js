// Root layout: the same <head> every original HTML page had.
// The site's scripts (Tailwind CDN + theme, Iconify, data.js, app.js) are plain blocking
// <script> tags, exactly like the static site, so every page renders identically.
import RestoreTitle from '@/components/RestoreTitle';

export const metadata = {
  referrer: 'no-referrer',
  icons: { icon: { url: '/assets/logo.svg', type: 'image/svg+xml' } },
  manifest: '/manifest.json',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#5e1712',
};

// Remembers a title set by a page script so RestoreTitle can re-apply it after hydration.
const TITLE_CAPTURE = `(function(){var d=Object.getOwnPropertyDescriptor(Document.prototype,'title');Object.defineProperty(document,'title',{configurable:true,get:function(){return d.get.call(this)},set:function(v){window.__rkTitle=v;d.set.call(this,v)}})})();`;

const FONTS =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Manrope:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@400;600;700&family=Noto+Serif+Tamil:wght@500;700&display=swap';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TITLE_CAPTURE }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href={FONTS} rel="stylesheet" />
        {/* eslint-disable @next/next/no-sync-scripts */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script src="https://cdn.jsdelivr.net/npm/iconify-icon@2.1.0/dist/iconify-icon.min.js"></script>
        <script src="/assets/tw.js"></script>
        <link rel="stylesheet" href="/assets/style.css" />
        <script src="/assets/data.js"></script>
        <script src="/api/catalog.js"></script>
        <script src="/assets/app.js"></script>
        <script src="/api/state.js"></script>
        <script src="/assets/api.js"></script>
        {/* eslint-enable @next/next/no-sync-scripts */}
      </head>
      <body className="font-sans" suppressHydrationWarning>
        {children}
        <RestoreTitle />
      </body>
    </html>
  );
}
