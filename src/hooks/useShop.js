'use client';
import { useMemo } from 'react';
import { toast } from '@/components/ui/Toaster';
import { useCatalog } from '@/providers/CatalogProvider';
import { getLocal, setLocal } from '@/lib/store/local';
import { useLanguage } from '@/providers/LanguageProvider';
import { useStored } from './useStore';

const NONE = [];

// Only items that still exist count, so the header badges always match the cart and wishlist pages.
export function useCart() {
  const { products, prasadam } = useCatalog(), { tx } = useLanguage();
  const saved = useStored('cart', NONE);
  return useMemo(() => {
    const known = new Set([...products, ...prasadam].map(p => p.id));
    const valid = list => list.filter(i => known.has(i.id) && i.qty > 0);
    const items = valid(saved);
    const change = fn => setLocal('cart', valid(fn(valid(getLocal('cart', NONE)))));
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      add(id, qty = 1, type = 'product') {
        change(list => list.some(i => i.id === id) ? list.map(i => i.id === id ? { ...i, qty: i.qty + qty } : i) : [...list, { id, qty, type }]);
        toast(tx('Added to cart', 'கூடையில் சேர்த்தாயிற்று'), { icon: 'lucide:shopping-cart' });
      },
      setQty: (id, qty) => change(list => list.map(i => i.id === id ? { ...i, qty } : i)),
      clear: () => setLocal('cart', []),
    };
  }, [saved, products, prasadam, tx]);
}

export function useWishlist() {
  const { products, poojas } = useCatalog(), { tx } = useLanguage();
  const saved = useStored('wish', NONE);
  return useMemo(() => {
    const known = new Set([...products, ...poojas].map(p => p.id));
    const valid = list => [...new Set(list)].filter(id => known.has(id));
    const ids = valid(saved);
    return {
      ids,
      count: ids.length,
      has: id => ids.includes(id),
      toggle(id) {
        const now = valid(getLocal('wish', NONE)), adding = !now.includes(id);
        setLocal('wish', adding ? [...now, id] : now.filter(x => x !== id));
        toast(adding ? tx('Saved to your wishlist', 'விருப்பப் பட்டியலில் சேர்த்தாயிற்று') : tx('Removed from your wishlist', 'விருப்பப் பட்டியலிலிருந்து நீக்கப்பட்டது'), adding ? { icon: 'mdi:heart' } : {});
      },
    };
  }, [saved, products, poojas, tx]);
}
