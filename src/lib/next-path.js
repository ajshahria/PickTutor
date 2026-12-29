/** Accepts only pages of this site, so a login link cannot send people elsewhere. */
export function safeNext(value, fallback = '/dashboard/lessons') {
  if (typeof value !== 'string' || !/^\/(?![/\\])/.test(value)) return fallback;
  try {
    const url = new URL(value, 'http://site.invalid');
    return url.origin === 'http://site.invalid' ? url.pathname + url.search + url.hash : fallback;
  } catch {
    return fallback;
  }
}
