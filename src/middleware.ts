import { cmsRoute } from './lib/server/cms-host';
// Bảo vệ trang /admin: phải đăng nhập (trừ trang đăng nhập), chặn gửi form từ trang web khác.
// Các trang công khai đi thẳng qua, không đụng tới database.
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (ctx, next) => {
  const path = ctx.url.pathname;
  const route = cmsRoute(ctx.url, ctx.routePattern, import.meta.env.DEV);
  const headers = { 'Cache-Control':'no-store', 'X-Robots-Tag':'noindex, nofollow', 'X-Frame-Options':'DENY' };
  if (route === 'deny') return new Response('Not Found', {status:404, headers});
  if (route === 'dashboard') return new Response(null,{status:302,headers:{...headers,Location:'/admin'}});
  if (route === 'website') {
    if (!['GET','HEAD'].includes(ctx.request.method)) return new Response(null,{status:404,headers});
    return ctx.redirect('https://namkinh.vn' + ctx.url.pathname + ctx.url.search, 302);
  }
  if (route === 'api') return next();
  if (route === 'public') {
    // Trang công khai: khi CONTENT_SOURCE=db, nạp phần nội dung đã sửa trong admin từ database trước khi dựng trang
    // (trang chạy trên máy chủ mỗi lần tải nên thấy ngay nội dung vừa sửa). Trang dựng sẵn lúc build (trang chuyển hướng dự phòng)
    // không đọc database: máy build của Cloudflare không vào được database.
    if (path.startsWith('/media/')) return next();
    const { contentFromDb, loadOverrides, markDbDown } = await import('./lib/server/content');
    const { setDbOverrides } = await import('./data');
    let overrides = null;
    if (contentFromDb() && !ctx.isPrerendered) {
      // Database tạm không vào được: website vẫn chạy bằng nội dung trong code thay vì báo lỗi
      overrides = await loadOverrides().catch((e) => (markDbDown(e), null));
    }
    setDbOverrides(overrides);
    const res = await next();
    if (!ctx.isPrerendered) {
      // public/_headers chỉ áp cho file tĩnh; trang chạy trên máy chủ thêm header bảo mật ở đây
      try {
        res.headers.set('X-Content-Type-Options', 'nosniff');
        res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
      } catch {} // header không sửa được (vd. phản hồi chuyển hướng dựng sẵn): bỏ qua
    }
    return res;
  }

  // Form chỉ được gửi từ chính trang admin (chống giả mạo yêu cầu - CSRF)
  if (ctx.request.method !== 'GET' && ctx.request.method !== 'HEAD') {
    const origin = ctx.request.headers.get('origin');
    if (origin !== ctx.url.origin) return new Response('Yêu cầu không hợp lệ.', { status: 403 });
  }

  const { currentUser } = await import('./lib/server/auth');
  const user = await currentUser(ctx.cookies);
  ctx.locals.user = user;

  const res = path === '/admin/dang-nhap'
    ? (user ? ctx.redirect('/admin') : await next())
    : user ? await next() : ctx.redirect('/admin/dang-nhap?tiep=' + encodeURIComponent(path + ctx.url.search));
  for (const [key,value] of Object.entries(headers)) res.headers.set(key,value);
  // Giữ Origin cho POST nội bộ để kiểm tra CSRF, không gửi Referer ra ngoài CMS.
  res.headers.set('Referrer-Policy', 'same-origin');
  return res;
});
