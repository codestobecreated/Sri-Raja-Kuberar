'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from './Icon';

/** A list to choose one from, drawn in the site's own style. options: [[value, label], …]. onChange gets the value. */
export function Dropdown({ label, options, value, onChange, className = '' }) {
  const id = useId(), button = useRef(null), list = useRef(null), typed = useRef({ text: '', at: 0 });
  const [open, setOpen] = useState(false), [active, setActive] = useState(0);
  const chosen = Math.max(0, options.findIndex(([v]) => v === value)), last = options.length - 1;

  useEffect(() => { if (open) list.current.children[active].scrollIntoView({ block: 'nearest' }); }, [open, active]);

  const show = at => { setActive(at); setOpen(true); };
  const take = at => { onChange(options[at][0]); setOpen(false); };

  // focus stays on the button; the arrow keys move the mark in the list
  function onKeyDown(e) {
    const { key } = e;
    if (key.length === 1 && key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) { // typing jumps to the option that starts with it
      const now = Date.now(), text = (now - typed.current.at < 700 ? typed.current.text : '') + key.toLowerCase();
      typed.current = { text, at: now };
      const found = options.findIndex(([, name]) => name.toLowerCase().startsWith(text));
      if (found >= 0) show(found);
      return;
    }
    if (!open) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) { e.preventDefault(); show(chosen); } return; }
    if (key === 'Tab') return take(active);
    const to = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last }[key];
    if (to !== undefined) { e.preventDefault(); setActive(to); }
    else if (key === 'Enter' || key === ' ') { e.preventDefault(); take(active); }
    else if (key === 'Escape') { e.preventDefault(); setOpen(false); }
  }

  return (
    <div className={`relative ${className}`}>
      <span id={`${id}l`} className="label" onClick={() => button.current.focus()}>{label}</span>
      <button ref={button} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}o`} aria-labelledby={`${id}l`} aria-activedescendant={open ? `${id}${active}` : undefined}
        onClick={() => open ? setOpen(false) : show(chosen)} onKeyDown={onKeyDown} onBlur={() => setOpen(false)}
        className={`field min-h-[2.875rem] flex items-center justify-between gap-3 text-left ${open ? '!border-gold-500 shadow-[0_0_0_3px_rgba(238,170,44,.35)]' : ''}`}>
        <span className="truncate">{options[chosen][1]}</span><Icon name="chevron" className={`w-5 h-5 shrink-0 text-temple-700 transition-transform ${open ? '-rotate-90' : 'rotate-90'}`} />
      </button>
      {open && (
        <ul ref={list} id={`${id}o`} role="listbox" aria-labelledby={`${id}l`} onMouseDown={e => e.preventDefault()} className="absolute z-30 inset-x-0 top-full mt-2 max-h-80 overflow-y-auto overscroll-contain rounded-card border border-sandal bg-white p-1.5 shadow-xl">
          {options.map(([v, text], i) => (
            <li key={v} id={`${id}${i}`} role="option" aria-selected={i === chosen} onClick={() => take(i)} onMouseMove={() => i !== active && setActive(i)}
              className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 leading-snug cursor-pointer text-temple-900 ${i === active ? 'bg-gold-50' : ''} ${i === chosen ? 'font-bold' : ''}`}>
              {text}{i === chosen && <Icon name="check" className="w-5 h-5 shrink-0 text-temple-700" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
