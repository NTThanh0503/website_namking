// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Địa chỉ website (dùng cho sitemap & SEO). Khi có tên miền thật: đổi ở đây và trong public/robots.txt
export default defineConfig({
  site: 'https://website-namking.vercel.app',
  integrations: [
    sitemap({
      // Sinh thẻ hreflang cho bản tiếng Việt (/) và tiếng Anh (/en)
      i18n: { defaultLocale: 'vi', locales: { vi: 'vi-VN', en: 'en-US' } },
    }),
  ],
  prefetch: { prefetchAll: true },
  // Đường dẫn cũ /dich-vu đã đổi thành /giai-phap: chuyển hướng để liên kết cũ không bị lỗi 404
  redirects: {
    '/dich-vu': '/giai-phap',
    '/dich-vu/[slug]': '/giai-phap/[slug]',
    '/en/dich-vu': '/en/giai-phap',
    '/en/dich-vu/[slug]': '/en/giai-phap/[slug]',
  },
});
