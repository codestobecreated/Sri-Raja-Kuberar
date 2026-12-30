'use client';
import { Icon } from '@/components/ui';
import { useWishlist } from '@/hooks/useShop';

export const HeartIcon = ({ on }) => on ? <Icon name="mdi:heart" className="text-red-600" /> : <Icon name="lucide:heart" />;

/** Heart button that saves a pooja or product. `labels`: [saved, not saved] texts next to the heart */
export function WishButton({ id, className, labels }) {
  const wishlist = useWishlist(), on = wishlist.has(id);
  return (
    <button type="button" onClick={() => wishlist.toggle(id)} className={className} aria-pressed={on} aria-label={labels ? undefined : 'Save to wishlist'}>
      <HeartIcon on={on} />{labels && ` ${labels[on ? 0 : 1]}`}
    </button>
  );
}
