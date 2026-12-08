/**
 * Central navigation utility supporting SEO-friendly clean paths (History API)
 * with full backward compatibility for legacy #/ hash URLs.
 */

export function normalizeRoutePath(rawPath?: string): string {
  if (typeof window === 'undefined') return '/';

  // If a legacy hash route is present (e.g. #/buy or #/property/slug), normalize to clean path
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const cleanFromHash = (hash.slice(1) || '/').toLowerCase();
    return cleanFromHash.length > 1 && cleanFromHash.endsWith('/')
      ? cleanFromHash.slice(0, -1)
      : cleanFromHash;
  }

  const pathname = (rawPath ?? window.location.pathname).toLowerCase();
  if (!pathname || pathname === '/') return '/';
  return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function navigateToPath(targetPath: string): void {
  if (typeof window === 'undefined') return;

  const clean = targetPath.startsWith('#/')
    ? targetPath.slice(1)
    : targetPath.startsWith('/')
      ? targetPath
      : `/${targetPath}`;

  if (window.location.pathname !== clean || window.location.hash) {
    window.history.pushState({}, '', clean);
  }
  window.dispatchEvent(new CustomEvent('kloud:routechange', { detail: { path: clean } }));
  window.scrollTo(0, 0);
}
