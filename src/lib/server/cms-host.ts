const CMS = 'superadmin.namkinh.vn';
const privateRoute = /^\/(admin|api|\.well-known\/oauth-[^/]+)(?:\/|$)/i;

export function cmsRoute(url: URL, pattern: string, dev: boolean) {
  const local = dev && ['localhost','127.0.0.1','[::1]'].includes(url.hostname);
  const cms = url.hostname === CMS;
  let path: string;
  try { path = decodeURIComponent(url.pathname); } catch { return 'deny'; }
  // Dùng cả đường dẫn và route Astro đã khớp để chặn URL mã hóa.
  if (privateRoute.test(pattern) || privateRoute.test(path)) {
    if (!local && (!cms || url.protocol !== 'https:')) return 'deny';
    if (path !== url.pathname || !privateRoute.test(path)) return 'deny';
    return /^\/admin(?:\/|$)/i.test(path) ? 'admin' : 'api';
  }
  if (cms && path === '/') return 'dashboard';
  if (cms && !/^\/(media|_astro|images|fonts)\//.test(path) && !path.startsWith('/favicon')) return 'website';
  return 'public';
}
