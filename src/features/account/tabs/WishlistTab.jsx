import { PoojaCard, ProductCard } from '@/components/shared';
import { Button } from '@/components/ui';
import { useWishlist } from '@/hooks/useShop';
import { useCatalog } from '@/providers/CatalogProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { Nothing, TabHeading } from '../parts';

/** wide: without the list of tabs beside it (not logged in) */
export function WishlistTab({ wide }) {
  const { poojas, products } = useCatalog(), wishlist = useWishlist(), { tx } = useLanguage(), saved = list => list.filter(p => wishlist.has(p.id));
  const grid = `grid gap-5 sm:grid-cols-2 ${wide ? 'lg:grid-cols-3' : 'xl:grid-cols-3'}`, savedPoojas = saved(poojas), savedProducts = saved(products);
  if (!wishlist.count) return (
    <>{!wide && <TabHeading>{tx('Wishlist', 'விருப்பப் பட்டியல்')}</TabHeading>}
      <Nothing text={tx('Nothing is saved yet. Tap the heart on a pooja or a product to find it here again.', 'இன்னும் எதுவும் சேமிக்கப்படவில்லை. பூஜை அல்லது பொருளில் உள்ள இதயத்தைத் தொட்டால் இங்கே இருக்கும்.')}><Button href="/poojas">{tx('See the poojas', 'பூஜைகளைப் பார்க்க')}</Button><Button variant="outline" href="/shop">{tx('See our Creations', 'பொருட்களைப் பார்க்க')}</Button></Nothing></>
  );
  return (
    <div className="grid gap-10">
      {savedPoojas.length > 0 && <section><TabHeading>{tx('Saved poojas', 'சேமித்த பூஜைகள்')}</TabHeading><div className={grid}>{savedPoojas.map(p => <PoojaCard key={p.id} pooja={p} />)}</div></section>}
      {savedProducts.length > 0 && <section><TabHeading>{tx('Saved products', 'சேமித்த பொருட்கள்')}</TabHeading><div className={grid}>{savedProducts.map(p => <ProductCard key={p.id} product={p} />)}</div></section>}
    </div>
  );
}
