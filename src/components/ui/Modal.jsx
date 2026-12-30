'use client';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea';

/** Dialog in the middle of the screen. Closes with ✕, Escape or a click outside (not with `keepOpen`, for forms somebody is filling in). */
export function Modal({ onClose, children, label, keepOpen = false, className = 'max-w-lg overflow-auto' }) {
  const box = useRef(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });
  useEffect(() => {
    const before = document.activeElement;
    (box.current.querySelector('input, select, textarea') || box.current).focus();
    const onKey = e => {
      if (e.key === 'Escape' && !e.defaultPrevented) close.current(); // an open list inside closes first
      if (e.key !== 'Tab') return;
      const all = [...box.current.querySelectorAll(FOCUSABLE)], at = document.activeElement; // Tab stays in the dialog
      if (!box.current.contains(at) || at === (e.shiftKey ? all[0] : all.at(-1)) || (e.shiftKey && at === box.current)) { e.preventDefault(); (e.shiftKey ? all.at(-1) : all[0])?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); before?.focus?.(); };
  }, []);
  return createPortal(
    <div className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget && !keepOpen) onClose(); }}>
      <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} className={`bg-white rounded-2xl w-full max-h-[90dvh] fade-up relative outline-none ${className}`}>
        <button type="button" className="absolute z-10 top-3 right-3 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </div>
    </div>, document.body);
}
