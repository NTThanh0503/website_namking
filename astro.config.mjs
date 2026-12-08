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
});
