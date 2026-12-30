'use client';
import { useId } from 'react';

/** Label with its input below. `children` is a function that gets the input's id, or use Input / Select / Textarea. */
export function Field({ label, className = '', labelClassName = '', children }) {
  const id = useId();
  return <div className={className}>{label && <label htmlFor={id} className={`label ${labelClassName}`}>{label}</label>}{children(id)}</div>;
}

const wrap = (Tag) => function Control({ label, wrapClassName, className = '', ...props }) {
  const control = id => <Tag id={id} className={`field ${className}`} {...props} />;
  return label ? <Field label={label} className={wrapClassName}>{control}</Field> : control(undefined);
};

/** <Input label="City" value=… onChange=… /> – without `label`, give aria-label or a placeholder */
export const Input = wrap('input');
export const Select = wrap('select');
export const Textarea = wrap('textarea');

export const Checkbox = ({ children, className = '', ...props }) => (
  <label className={`flex items-center gap-2 text-sm cursor-pointer ${className}`}><input type="checkbox" className="w-4 h-4 accent-temple-600 shrink-0" {...props} />{children}</label>
);

export const FormError = ({ children }) => children ? <p role="alert" className="text-sm text-red-600 mt-3">{children}</p> : null;

/** All values of a submitted form as an object */
export const formValues = e => { e.preventDefault(); return Object.fromEntries(new FormData(e.currentTarget)); };
