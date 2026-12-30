// The login window over the page. Anything can open it; features/login/LoginPopup.jsx shows it.
let view = null; // null (closed), 'login' or 'signup'
const listeners = new Set();

export function showLogin(next = 'login') {
  view = next;
  listeners.forEach(fn => fn());
}
export const hideLogin = () => showLogin(null);
export const loginView = () => view;
export const onLoginView = fn => { listeners.add(fn); return () => listeners.delete(fn); };
