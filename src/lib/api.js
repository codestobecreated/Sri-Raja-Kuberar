// Requests to the Django backend, reached through /api on the same origin (see next.config.mjs).
const csrfToken = () => decodeURIComponent((document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/) || [])[1] || '');

/** → { status, data }; status 0 when the backend can't be reached */
async function request(path, options) {
  try {
    const res = await fetch(`/api/${path}`, { credentials: 'same-origin', cache: 'no-store', ...options });
    return { status: res.status, data: await res.json().catch(() => null) };
  } catch { return { status: 0, data: null }; }
}

export const apiGet = path => request(path);

export function apiPost(path, data) {
  const body = JSON.stringify(data);
  return request(path, {
    method: 'POST', body, headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrfToken() },
    keepalive: body.length < 60000, // finishes even when the page is left right after saving
  });
}
