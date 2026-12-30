import { AppLink } from './AppLink';

const VARIANTS = { gold: 'btn-gold', green: 'btn-green', outline: 'btn-outline', ghost: 'btn-ghost', plain: '' };

/** A button, or a link that looks like one when `href` is given. */
export function Button({ variant = 'gold', href, className = '', type = 'button', ...props }) {
  const cls = `btn ${VARIANTS[variant]} ${className}`;
  return href ? <AppLink href={href} className={cls} {...props} /> : <button type={type} className={cls} {...props} />;
}
