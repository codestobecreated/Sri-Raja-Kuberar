// ---------- Django backend connection ----------
// Loaded right after app.js and /api/state.js. The pages keep using `store` exactly as before;
// this layer keeps it in step with the Django backend (proxied by Next.js at /api):
//  • records (bookings, orders, donations, subscriptions, appointments, darshan tickets,
//    event registrations) are sent to the backend whenever a page saves them,
//  • login OTPs are sent and checked by the backend, and the profile/family/addresses saved there,
//  • admin-panel settings (adm_*) are stored on the backend, and the /admin page works on all
//    devotees' records once a staff mobile number signs in.
// If the backend is not running, everything falls back to the browser-only behaviour.
(function () {
  const RECORD_KEYS = ['bookings', 'orders', 'donations', 'subs', 'appointments', 'darshan', 'eventRegs'];
  const PROFILE_KEYS = ['user', 'family', 'addresses'];
  const LOCAL_ONLY_SETTINGS = ['session'];
  const raw = { get: store.get, set: store.set };
  const clone = v => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
  let server = window.RK_SERVER || null;       // null → backend unreachable, browser-only mode
  let adminData = null;                         // all devotees' records while the /admin page is in staff mode
  let otpMobile = '';
  const snap = {};                              // last state known to the backend: key → { id: json }

  // ---- HTTP ----
  const csrf = () => (document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/) || [])[1] || '';
  const headers = () => ({ 'Content-Type': 'application/json', 'X-CSRFToken': decodeURIComponent(csrf()) });
  function post(path, data) {
    if (!server) return Promise.resolve(null);
    const body = JSON.stringify(data);
    // keepalive lets the request finish when the page navigates away right after saving
    return fetch('/api/' + path, { method: 'POST', credentials: 'same-origin', headers: headers(), body, keepalive: body.length < 60000 })
      .then(r => r.json().catch(() => null)).catch(() => null);
  }
  // Synchronous request, only for the OTP steps: the pages expect sendOtp()/verifyOtp() to answer at once.
  function postSync(path, data, method = 'POST') {
    try {
      const x = new XMLHttpRequest();
      x.open(method, '/api/' + path, false);
      Object.entries(headers()).forEach(([k, v]) => x.setRequestHeader(k, v));
      x.send(method === 'GET' ? null : JSON.stringify(data));
      return { status: x.status, data: JSON.parse(x.responseText || 'null') };
    } catch { return { status: 0, data: null }; }
  }

  // ---- snapshots / diffs ----
  const indexById = list => Object.fromEntries((Array.isArray(list) ? list : []).filter(x => x && x.id).map(x => [x.id, JSON.stringify(x)]));
  // Records the backend refused (they belong to someone else) – not offered again from this browser.
  const skip = new Set(raw.get('syncSkip', []));
  // Sends what changed since the backend last confirmed this list. A change only counts as synced once
  // the backend has saved it, so a failed request is sent again with the next save.
  function pushDiff(key, list) {
    const before = snap[key] || (snap[key] = {}), now = indexById(list);
    const upsert = (list || []).filter(x => x && x.id && !skip.has(x.id) && before[x.id] !== now[x.id]);
    const del = Object.keys(before).filter(id => !(id in now));
    if (!upsert.length && !del.length) return;
    post('records/' + key, { upsert, delete: del }).then(res => {
      if (!res || !res.ok) return;
      const s = snap[key] || (snap[key] = {});
      (res.saved || []).forEach(id => { s[id] = now[id]; });
      if ((res.rejected || []).length) { res.rejected.forEach(id => skip.add(id)); raw.set('syncSkip', [...skip].slice(-500)); }
      del.forEach(id => { delete s[id]; });
    });
  }

  // ---- apply what the backend sent ----
  function applyState(s) {
    if (!s) return;
    Object.entries(s.settings || {}).forEach(([k, v]) => raw.set('adm_' + k, v));
    if (s.events && Object.keys(s.events).length) raw.set('events', { ...raw.get('events', {}), ...s.events });
    const p = s.profile || {};
    if (s.auth && s.auth.devotee) {
      if (p.user) raw.set('user', { ...(raw.get('user', null) || {}), ...p.user });
      ['family', 'addresses'].forEach(k => {
        const remote = p[k] || [], local = raw.get(k, []);
        if (remote.length || !local.length) raw.set(k, remote); else post('profile', { key: k, value: local });
      });
    }
    RECORD_KEYS.forEach(k => {
      const remote = (s.records || {})[k] || [], ids = new Set(remote.map(x => x.id));
      const localOnly = raw.get(k, []).filter(x => x && x.id && !ids.has(x.id));
      const merged = [...localOnly, ...remote];
      raw.set(k, merged);
      snap[k] = indexById(remote);
      pushDiff(k, merged); // sends records saved here before the backend knew them
    });
  }
  if (server) applyState(server); else RECORD_KEYS.forEach(k => { snap[k] = indexById(raw.get(k, [])); });

  // ---- store hooks ----
  store.get = function (k, d) {
    if (adminData && RECORD_KEYS.includes(k)) return clone(adminData[k] || d);
    return raw.get(k, d);
  };
  store.set = function (k, v) {
    if (adminData && RECORD_KEYS.includes(k)) { adminData[k] = clone(v); pushDiff(k, v); return; }
    raw.set(k, v);
    if (!server) return;
    if (RECORD_KEYS.includes(k)) pushDiff(k, v);
    else if (k === 'user' && v === null) post('auth/logout', {});
    else if (PROFILE_KEYS.includes(k)) post('profile', { key: k, value: v });
    else if (k.startsWith('adm_') && !LOCAL_ONLY_SETTINGS.includes(k.slice(4))) post('settings', { key: k.slice(4), value: v });
  };

  // ---- OTP through the backend ----
  const localSendOtp = sendOtp, localVerifyOtp = verifyOtp;
  sendOtp = function (mobile) {
    if (!server) return localSendOtp(mobile);
    if (!/^\+?\d{10,13}$/.test(String(mobile).replace(/\s/g, ''))) { toast('Enter a valid mobile number'); return false; }
    const r = postSync('auth/otp', { mobile });
    if (r.status === 0) return localSendOtp(mobile);               // backend went away – demo OTP
    if (!r.data || !r.data.ok) { toast(esc((r.data && r.data.error) || 'Could not send OTP')); return false; }
    otpMobile = mobile;
    toast('OTP sent to ' + esc(mobile) + (r.data.demo_code ? '<br><b>Demo OTP: ' + esc(r.data.demo_code) + '</b>' : ''), 5000);
    return true;
  };
  verifyOtp = function (code) {
    if (!server || !otpMobile) return localVerifyOtp(code);
    const r = postSync('auth/verify', { mobile: otpMobile, code: String(code).trim() });
    if (r.status === 0) return localVerifyOtp(code);
    if (!r.data || !r.data.ok) return false;
    server = r.data.state;
    applyState(server);
    renderBadges();
    return true;
  };

  // ---- website admin panel (/admin) ----
  // Called by the admin page when an admin session starts (true) or ends (false).
  window.rkAdminMode = function (on) {
    if (!on || !server) {
      if (adminData) location.reload(); // back to this browser's own records, as the backend knows them
      return false;
    }
    const r = postSync('admin/state', null, 'GET');
    if (r.status !== 200 || !r.data || !r.data.ok) { adminData = null; return false; }
    adminData = r.data.records;
    Object.entries(r.data.settings || {}).forEach(([k, v]) => raw.set('adm_' + k, v));
    RECORD_KEYS.forEach(k => { snap[k] = indexById(adminData[k]); });
    return true;
  };

  // ---- enquiries ----
  window.rkApi = {
    online: () => !!server,
    contact: data => post('contact', data),
    newsletter: email => post('newsletter', { email }),
  };
})();
