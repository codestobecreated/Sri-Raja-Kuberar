/** Row of choice buttons that scrolls sideways on small screens. options: [[value, label], …] */
export const FilterChips = ({ options, value, onChange, className = '' }) => (
  <div className={`flex gap-2 overflow-x-auto no-scrollbar ${className}`}>
    {options.map(([v, label]) => (
      <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)} className={`chip !text-sm !px-4 !py-2 border border-temple-200 bg-white shrink-0 ${v === value ? 'tab-active' : ''}`}>{label}</button>
    ))}
  </div>
);
