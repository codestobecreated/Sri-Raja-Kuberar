import { SiteShell } from '@/components/layout/SiteShell';
import { AppLink, Icon } from '@/components/ui';

export const metadata = { title: 'Page not found' };

const LINKS = [['/', 'lucide:house', 'Home'], ['/poojas', 'lucide:flame', 'Book a pooja'], ['/track', 'lucide:map-pin', 'Track my booking'], ['/contact', 'lucide:phone', 'Contact us']];

export default function NotFound() {
  return (
    <SiteShell>
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-7xl"><Icon name="lucide:flame" /></div>
        <h1 className="font-display text-6xl text-temple-800 mt-4">404</h1>
        <p className="text-xl text-temple-900 mt-2">This path has not been blessed yet.</p>
        <p className="text-gray-600 mt-2">The page you are looking for may have moved. These might help:</p>
        <div className="grid sm:grid-cols-2 gap-3 mt-8 text-left">{LINKS.map(([href, icon, label]) => <AppLink key={href} href={href} className="card p-4 hover:shadow-soft"><Icon name={icon} /> {label}</AppLink>)}</div>
      </div>
    </SiteShell>
  );
}
