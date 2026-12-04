// ---------- Booking calendar + time slots (shared by hospital and pooja booking) ----------
// Availability is counted from bookings saved in this browser (demo). With a backend, count the
// bookings on the server instead so the daily limit holds for every visitor.

const isoOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const todayIso = () => isoOf(new Date());

/**
 * renderCalendar(el, { selected, min, max, info(iso) => { status: 'open'|'full'|'closed', left, total }, onSelect(iso), title })
 * Renders a month grid. Open days are clickable and show seats left; full days are red and disabled.
 */
function renderCalendar(el, o) {
  const min = o.min || todayIso(), max = o.max || isoOf(new Date(Date.now() + 90 * 864e5));
  let view = new Date((o.selected || min) + 'T00:00:00'); view.setDate(1);
  const draw = () => {
    const y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
    const canPrev = isoOf(new Date(y, m, 0)) >= min, canNext = isoOf(new Date(y, m + 1, 1)) <= max;
    let cells = '<div></div>'.repeat(first);
    for (let d = 1; d <= n; d++) {
      const iso = isoOf(new Date(y, m, d)), inRange = iso >= min && iso <= max, inf = inRange ? o.info(iso) : { status: 'closed' }, sel = iso === o.selected;
      const st = inf.status, low = st === 'open' && inf.left <= Math.max(1, Math.ceil(inf.total * .4));
      const cls = sel ? 'bg-temple-700 text-white border-temple-700 shadow-soft'
        : st === 'open' ? 'bg-white border-emerald-200 hover:border-gold-400 hover:bg-gold-50 text-temple-900'
        : st === 'full' ? 'bg-red-50 border-red-200 text-red-400 cursor-not-allowed'
        : 'bg-transparent border-transparent text-gray-300 cursor-not-allowed';
      const sub = st === 'open' ? `<span class="block text-[10px] leading-tight ${sel ? 'text-gold-200' : low ? 'text-amber-600 font-bold' : 'text-emerald-600'}">${inf.left} left</span>`
        : st === 'full' ? '<span class="block text-[10px] leading-tight font-bold">Full</span>' : '<span class="block text-[10px] leading-tight">&nbsp;</span>';
      cells += `<button type="button" data-day="${iso}" ${st === 'open' ? '' : 'disabled'} class="rounded-xl border py-1.5 text-center transition ${cls}" aria-label="${iso} ${st === 'open' ? inf.left + ' slots left' : st}"><b class="block text-sm">${d}</b>${sub}</button>`;
    }
    el.innerHTML = `<div class="rounded-2xl border border-sandal bg-cream/60 p-3">
      <div class="flex items-center justify-between mb-2"><button type="button" data-nav="-1" class="w-9 h-9 rounded-full hover:bg-white disabled:opacity-30" ${canPrev ? '' : 'disabled'} aria-label="Previous month">‹</button>
        <b class="font-display text-xl text-temple-900">${view.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</b>
        <button type="button" data-nav="1" class="w-9 h-9 rounded-full hover:bg-white disabled:opacity-30" ${canNext ? '' : 'disabled'} aria-label="Next month">›</button></div>
      <div class="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-gray-500 mb-1">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(w => `<span>${w}</span>`).join('')}</div>
      <div class="grid grid-cols-7 gap-1">${cells}</div>
      <div class="flex flex-wrap gap-3 mt-3 text-[11px] text-gray-600"><span class="flex items-center gap-1"><i class="w-3 h-3 rounded bg-white border border-emerald-300"></i> Available</span><span class="flex items-center gap-1"><i class="w-3 h-3 rounded bg-red-50 border border-red-200"></i> Full</span><span class="flex items-center gap-1"><i class="w-3 h-3 rounded bg-temple-700"></i> Selected</span></div>
    </div>`;
    el.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => { view.setMonth(view.getMonth() + +b.dataset.nav); draw(); });
    el.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { o.selected = b.dataset.day; draw(); o.onSelect(b.dataset.day); });
  };
  draw();
  return { refresh: draw, select(iso) { o.selected = iso; view = new Date(iso + 'T00:00:00'); view.setDate(1); draw(); } };
}

/** true when iso is today and the "7:00 AM"-style time has already passed */
function timePassed(iso, t) {
  if (iso !== todayIso()) return false; const m = String(t).match(/(\d+):(\d+)\s*(AM|PM)/i); if (!m) return false;
  const mins = (+m[1] % 12 + (m[3].toUpperCase() === 'PM' ? 12 : 0)) * 60 + +m[2], n = new Date(); return mins <= n.getHours() * 60 + n.getMinutes();
}

/** Time-slot chips: slots = [{ time, taken }]. */
function renderSlots(el, slots, selected, onSelect, note = '') {
  el.innerHTML = slots.length ? `<div class="grid grid-cols-3 sm:grid-cols-4 gap-2">${slots.map(s => `<button type="button" data-time="${s.time}" ${s.taken ? 'disabled' : ''}
      class="rounded-xl border-2 py-2 text-sm font-semibold transition ${s.time === selected ? 'border-temple-700 bg-temple-700 text-white' : s.taken ? 'border-gray-100 bg-gray-50 text-gray-300 line-through cursor-not-allowed' : 'border-sandal bg-white hover:border-gold-400 text-temple-900'}">${s.time}</button>`).join('')}</div>${note ? `<p class="text-xs text-gray-500 mt-2">${note}</p>` : ''}`
    : '<p class="text-sm text-gray-500">Pick a date to see the available times.</p>';
  el.querySelectorAll('[data-time]').forEach(b => b.onclick = () => onSelect(b.dataset.time));
}
