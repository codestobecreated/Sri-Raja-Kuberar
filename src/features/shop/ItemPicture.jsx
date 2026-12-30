import { PictureIcon, TempleImage } from '@/components/ui';

/** Photo of a product or prasadam; while there is none, the prasadam icon. className: size and shape */
export const ItemPicture = ({ item, className = '', icon = 'w-14 h-14' }) => (item.img
  ? <TempleImage src={item.img} alt="" className={`w-full object-cover ${className}`} />
  : <span className={`w-full grid place-items-center bg-gradient-to-b from-gold-50 to-gold-100 ${className}`}><PictureIcon name="prasadam" className={icon} /></span>);
