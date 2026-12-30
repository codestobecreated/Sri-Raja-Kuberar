import { Icon } from '@/components/ui';

/** Card shown when a list has nothing in it; `children` are the next steps */
export const EmptyState = ({ icon, title, text, children, className = 'p-10' }) => (
  <div className={`card text-center text-gray-600 ${className}`}>
    {icon && <div className="text-5xl text-temple-900"><Icon name={icon} /></div>}
    {title && <h2 className="font-display text-2xl text-temple-900 mt-3">{title}</h2>}
    {text && <p className={icon || title ? 'mt-3' : ''}>{text}</p>}
    {children && <div className="flex flex-wrap justify-center gap-3 mt-5">{children}</div>}
  </div>
);
