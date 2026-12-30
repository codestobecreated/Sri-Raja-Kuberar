/** The steps of a form, with the current one marked */
export function Stepper({ steps, current }) {
  return (
    <ol className="flex items-start justify-between">
      {steps.map((label, i) => {
        const n = i + 1, on = n === current, done = n < current;
        return (
          <li key={label} aria-current={on ? 'step' : undefined} className="flex flex-col items-center gap-1.5 flex-1 min-w-0 relative">
            {i > 0 && <span className={`absolute top-3.5 right-1/2 w-full h-0.5 ${done || on ? 'bg-gold-400' : 'bg-[#7e4a42]'}`} />}
            <span className={`relative z-10 w-7 h-7 rounded-full grid place-items-center text-sm font-bold ${on ? 'bg-gold-400 text-temple-900 ring-4 ring-temple-800' : done ? 'bg-gold-200 text-temple-900' : 'bg-[#7e4a42] text-stone-100'}`}>{done ? '✓' : n}</span>
            <span className={`text-xs ${on ? 'text-gold-200 font-bold' : 'text-stone-300'}`}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
