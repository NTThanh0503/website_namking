// Bảo vệ trang /admin: phải đăng nhập (trừ trang đăng nhập), chặn gửi form từ trang web khác.
// Các trang công khai đi thẳng qua, không đụng tới database.
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (ctx, next) => {
  const path = ctx.url.pathname;
  // Cổng MCP cho AI (/api/mcp) tự kiểm tra khóa truy cập, không dùng cookie đăng nhập
  if (path.startsWith('/api/')) return next();
  if (path !== '/admin' && !path.startsWith('/admin/')) {
    // Trang công khai: khi CONTENT_SOURCE=db, nạp phần nội dung đã sửa trong admin từ database trước khi dựng trang
    // (chạy lúc build; khi chạy thử trên máy thì chạy mỗi lần tải trang nên thấy ngay nội dung vừa sửa)
    if (!path.startsWith('/media/')) {
      const { contentFromDb, loadOverrides } = await import('./lib/server/content');
      const { setDbOverrides } = await import('./data');
      setDbOverrides(contentFromDb() ? await loadOverrides() : null);
    }
    return next();
  }

  // Form chỉ được gửi từ chính trang admin (chống giả mạo yêu cầu - CSRF)
  if (ctx.request.method !== 'GET' && ctx.request.method !== 'HEAD') {
    const origin = ctx.request.headers.get('origin');
    if (origin !== ctx.url.origin) return new Response('Yêu cầu không hợp lệ.', { status: 403 });
  }

  const { currentUser } = await import('./lib/server/auth');
  const user = await currentUser(ctx.cookies);
  ctx.locals.user = user;

  if (path === '/admin/dang-nhap') return user ? ctx.redirect('/admin') : next();
  if (!user) return ctx.redirect(`/admin/dang-nhap?tiep=${encodeURIComponent(path)}`);

  const res = await next();
  // Trang admin: không cho Google lập chỉ mục, không lưu bộ nhớ đệm, không nhúng vào trang khác
  res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  res.headers.set('Cache-Control', 'no-store');
  res.headers.set('X-Frame-Options', 'DENY');
  return res;
});
