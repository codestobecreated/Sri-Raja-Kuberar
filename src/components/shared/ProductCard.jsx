'use client';
import { AppLink, Button, TempleImage } from '@/components/ui';
import { CATEGORIES_TA } from '@/data/shop';
import { useCart } from '@/hooks/useShop';
import { percentOff, rupee } from '@/lib/format';
import { useLanguage } from '@/providers/LanguageProvider';
import { WishButton } from './WishButton';

const STEP = 'w-10 h-full grid place-items-center text-xl font-bold rounded-full hover:bg-white/15 transition';

/** "Add to cart"; once the product is in the cart, − number + */
export function CartButton({ product }) {
  const cart = useCart(), { lang, name } = useLanguage(), title = name(product, 'name', 'ta'), stock = product.stock ?? 100; // prasadam is not counted
  const qty = cart.items.find(i => i.id === product.id)?.qty || 0;
  if (!stock) return <Button variant="outline" disabled className="w-full h-11 text-sm !px-2">{lang === 'ta' ? 'இருப்பு இல்லை' : 'Out of stock'}</Button>;
  if (!qty) return <Button variant="green" onClick={() => cart.add(product.id)} className={`w-full h-11 !px-2 whitespace-nowrap ${lang === 'ta' ? 'text-xs sm:text-sm' : 'text-sm'}`}>{lang === 'ta' ? 'கூடையில் சேர்' : 'Add to cart'}</Button>;
  return (
    <div role="group" aria-label={title} className="w-full h-11 flex items-center justify-between rounded-full bg-temple-700 text-white">
      <button type="button" aria-label="Remove one" onClick={() => cart.setQty(product.id, qty - 1)} className={STEP}>−</button>
      <b className="text-sm" aria-live="polite">{qty}</b>
      <button type="button" aria-label="Add one more" disabled={qty >= stock} onClick={() => cart.setQty(product.id, qty + 1)} className={`${STEP} disabled:opacity-40`}>+</button>
    </div>
  );
}

/** Card of a product, the same on every page. Its photo is shown 4:3. */
export function ProductCard({ product: p }) {
  const { name, lang, tx } = useLanguage(), href = p.path;
  return (
    <article className="group relative w-full h-full flex flex-col rounded-card bg-white border border-sandal overflow-hidden hover:shadow-soft transition">
      <AppLink href={href} tabIndex={-1} aria-hidden="true" className="block aspect-[4/3] overflow-hidden bg-white"><TempleImage src={p.img} alt="" className={`w-full h-full ${p.group === 'spiritual' ? 'object-cover' : 'object-contain'} group-hover:scale-105 transition duration-700`} /></AppLink>
      {p.mrp > p.price && <span className="absolute top-3 left-3 chip bg-temple-700 text-white pointer-events-none">-{percentOff(p.price, p.mrp)}%</span>}
      <WishButton id={p.id} className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full bg-ivory border border-sandal text-temple-700 text-lg shadow grid place-items-center hover:border-gold-400 transition" />
      <div className="flex flex-col flex-1 p-3 sm:p-4 border-t border-sandal">
        <p className="text-sm text-gold-700 font-bold">{tx(p.cat, CATEGORIES_TA[p.cat] || p.cat)}</p>
        <AppLink href={href} className={`font-display ${lang === 'ta' ? 'text-[15px]' : 'text-xl'} sm:text-2xl font-bold text-temple-900 leading-tight mt-1 hover:text-temple-600`}>{name(p, 'name', 'ta')}</AppLink>
        <p className="mt-auto pt-2 mb-3 text-lg font-bold text-temple-800">{rupee(p.price)} {p.mrp > p.price && <s className="text-xs text-stone-500 font-normal">{rupee(p.mrp)}</s>}</p>
        <CartButton product={p} />
      </div>
    </article>
  );
}
