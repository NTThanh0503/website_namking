// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Đường dẫn cũ → mới (đổi tên giải pháp, đường dẫn tiếng Anh /en/solutions..., đổi tên bài viết)
const REDIRECTS = [
  ["/giai-phap/diem-den-so", "/giai-phap/so-hoa-di-san"],
  ["/dich-vu/diem-den-so", "/giai-phap/so-hoa-di-san"],
  ["/en/solutions/diem-den-so", "/en/solutions/so-hoa-di-san"],
  ["/en/giai-phap/diem-den-so", "/en/solutions/so-hoa-di-san"],
  ["/en/dich-vu/diem-den-so", "/en/solutions/so-hoa-di-san"],
  ["/giai-phap/ket-noi-du-lich", "/giai-phap/du-lich-di-san"],
  ["/dich-vu/ket-noi-du-lich", "/giai-phap/du-lich-di-san"],
  ["/en/solutions/ket-noi-du-lich", "/en/solutions/du-lich-di-san"],
  ["/en/giai-phap/ket-noi-du-lich", "/en/solutions/du-lich-di-san"],
  ["/en/dich-vu/ket-noi-du-lich", "/en/solutions/du-lich-di-san"],
  ["/giai-phap/trai-nghiem-so", "/giai-phap/trai-nghiem-360-3d"],
  ["/dich-vu/trai-nghiem-so", "/giai-phap/trai-nghiem-360-3d"],
  ["/en/solutions/trai-nghiem-so", "/en/solutions/trai-nghiem-360-3d"],
  ["/en/giai-phap/trai-nghiem-so", "/en/solutions/trai-nghiem-360-3d"],
  ["/en/dich-vu/trai-nghiem-so", "/en/solutions/trai-nghiem-360-3d"],
  ["/tin-tuc/tang-dat-phong-truc-tiep", "/tin-tuc/tu-luot-xem-den-luot-ghe-tham"],
  ["/en/tin-tuc/tang-dat-phong-truc-tiep", "/en/news/tu-luot-xem-den-luot-ghe-tham"],
  ["/en/news/tang-dat-phong-truc-tiep", "/en/news/tu-luot-xem-den-luot-ghe-tham"],
  ["/dich-vu", "/giai-phap"],
  ["/dich-vu/:slug", "/giai-phap/:slug"],
  ["/en/dich-vu", "/en/solutions"],
  ["/en/dich-vu/:slug", "/en/solutions/:slug"],
  ["/en/gioi-thieu", "/en/about"],
  ["/en/giai-phap", "/en/solutions"],
  ["/en/giai-phap/:slug", "/en/solutions/:slug"],
  ["/en/du-an", "/en/projects"],
  ["/en/tin-tuc", "/en/news"],
  ["/en/tin-tuc/:slug", "/en/news/:slug"],
  ["/en/lien-he", "/en/contact"]
];

// Địa chỉ website (dùng cho sitemap & SEO). Khi có tên miền thật: đổi ở đây và trong public/robots.txt
export default defineConfig({
  site: 'https://website-namking.vercel.app',
  integrations: [
    sitemap({
      // Sinh thẻ hreflang cho bản tiếng Việt (/) và tiếng Anh (/en)
      i18n: { defaultLocale: 'vi', locales: { vi: 'vi-VN', en: 'en-US' } },
    }),
  ],
  // Đường dẫn thống nhất một dạng, không có "/" ở cuối: /gioi-thieu (A.18). Mỗi trang build thành một file .html;
  // máy chủ phục vụ /gioi-thieu và chuyển /gioi-thieu/ về /gioi-thieu (vercel.json: cleanUrls, trailingSlash).
  trailingSlash: 'never',
  build: { format: 'file' },
  prefetch: { prefetchAll: true },
  // Chuyển hướng 301 thật nằm ở vercel.json và netlify.toml (cùng danh sách). Ở đây sinh thêm trang chuyển hướng
  // dự phòng cho máy chủ không đọc hai file đó.
  redirects: Object.fromEntries(REDIRECTS.map(([from, to]) => [from.replace(':slug', '[slug]'), to.replace(':slug', '[slug]')])),
});
