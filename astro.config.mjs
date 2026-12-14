// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';

// Đường dẫn cũ → mới (đổi tên giải pháp; gộp bảy nhóm giải pháp thành ba, 12/2026; đường dẫn tiếng Anh /en/solutions...; đổi tên bài viết)
const REDIRECTS = [
  ["/giai-phap/diem-den-so", "/giai-phap/du-lieu-di-san"],
  ["/en/solutions/diem-den-so", "/en/solutions/du-lieu-di-san"],
  ["/en/giai-phap/diem-den-so", "/en/solutions/du-lieu-di-san"],
  ["/giai-phap/ket-noi-du-lich", "/giai-phap/kinh-te-di-san"],
  ["/en/solutions/ket-noi-du-lich", "/en/solutions/kinh-te-di-san"],
  ["/en/giai-phap/ket-noi-du-lich", "/en/solutions/kinh-te-di-san"],
  ["/giai-phap/so-hoa-di-san", "/giai-phap/du-lieu-di-san"],
  ["/en/solutions/so-hoa-di-san", "/en/solutions/du-lieu-di-san"],
  ["/giai-phap/co-so-du-lieu", "/giai-phap/du-lieu-di-san"],
  ["/en/solutions/co-so-du-lieu", "/en/solutions/du-lieu-di-san"],
  ["/giai-phap/trai-nghiem-360-3d", "/giai-phap/trai-nghiem-so"],
  ["/en/solutions/trai-nghiem-360-3d", "/en/solutions/trai-nghiem-so"],
  ["/giai-phap/ban-sao-so", "/giai-phap/trai-nghiem-so"],
  ["/en/solutions/ban-sao-so", "/en/solutions/trai-nghiem-so"],
  ["/giai-phap/tri-tue-nhan-tao", "/giai-phap/trai-nghiem-so"],
  ["/en/solutions/tri-tue-nhan-tao", "/en/solutions/trai-nghiem-so"],
  ["/giai-phap/noi-dung-van-hoa", "/giai-phap/kinh-te-di-san"],
  ["/en/solutions/noi-dung-van-hoa", "/en/solutions/kinh-te-di-san"],
  ["/giai-phap/du-lich-di-san", "/giai-phap/kinh-te-di-san"],
  ["/en/solutions/du-lich-di-san", "/en/solutions/kinh-te-di-san"],
  ["/tin-tuc/tang-dat-phong-truc-tiep", "/tin-tuc/tu-luot-xem-den-luot-ghe-tham"],
  ["/en/tin-tuc/tang-dat-phong-truc-tiep", "/en/news/tu-luot-xem-den-luot-ghe-tham"],
  ["/en/news/tang-dat-phong-truc-tiep", "/en/news/tu-luot-xem-den-luot-ghe-tham"],
  // /dich-vu nay là trang Dịch vụ (14/12/2026): chỉ chuyển hướng các đường dẫn giải pháp cũ dạng /dich-vu/<tên>;
  // /dich-vu/diem-den-so, /dich-vu/ket-noi-du-lich nay là trang dịch vụ thật nên không chuyển hướng nữa
  ["/dich-vu/du-lieu-di-san", "/giai-phap/du-lieu-di-san"],
  ["/en/dich-vu/du-lieu-di-san", "/en/solutions/du-lieu-di-san"],
  ["/dich-vu/trai-nghiem-so", "/giai-phap/trai-nghiem-so"],
  ["/en/dich-vu/trai-nghiem-so", "/en/solutions/trai-nghiem-so"],
  ["/dich-vu/kinh-te-di-san", "/giai-phap/kinh-te-di-san"],
  ["/en/dich-vu/kinh-te-di-san", "/en/solutions/kinh-te-di-san"],
  ["/dich-vu/so-hoa-di-san", "/giai-phap/du-lieu-di-san"],
  ["/en/dich-vu/so-hoa-di-san", "/en/solutions/du-lieu-di-san"],
  ["/dich-vu/co-so-du-lieu", "/giai-phap/du-lieu-di-san"],
  ["/en/dich-vu/co-so-du-lieu", "/en/solutions/du-lieu-di-san"],
  ["/dich-vu/trai-nghiem-360-3d", "/giai-phap/trai-nghiem-so"],
  ["/en/dich-vu/trai-nghiem-360-3d", "/en/solutions/trai-nghiem-so"],
  ["/dich-vu/ban-sao-so", "/giai-phap/trai-nghiem-so"],
  ["/en/dich-vu/ban-sao-so", "/en/solutions/trai-nghiem-so"],
  ["/dich-vu/tri-tue-nhan-tao", "/giai-phap/trai-nghiem-so"],
  ["/en/dich-vu/tri-tue-nhan-tao", "/en/solutions/trai-nghiem-so"],
  ["/dich-vu/noi-dung-van-hoa", "/giai-phap/kinh-te-di-san"],
  ["/en/dich-vu/noi-dung-van-hoa", "/en/solutions/kinh-te-di-san"],
  ["/dich-vu/du-lich-di-san", "/giai-phap/kinh-te-di-san"],
  ["/en/dich-vu/du-lich-di-san", "/en/solutions/kinh-te-di-san"],
  ["/en/dich-vu", "/en/services"],
  ["/en/dich-vu/:slug", "/en/services/:slug"],
  ["/en/gioi-thieu", "/en/about"],
  ["/en/giai-phap", "/en/solutions"],
  ["/en/giai-phap/:slug", "/en/solutions/:slug"],
  ["/en/du-an", "/en/projects"],
  ["/en/tin-tuc", "/en/news"],
  ["/en/tin-tuc/:slug", "/en/news/:slug"],
  ["/en/lien-he", "/en/contact"]
];

// Địa chỉ website (dùng cho sitemap & SEO). Đổi tên miền: sửa ở đây và trong public/robots.txt
export default defineConfig({
  site: 'https://namkinh.vn',
  // Chạy trên Cloudflare Workers: trang công khai dựng sẵn (tĩnh), riêng /admin và /media chạy trên máy chủ.
  // Trang tĩnh nằm ở .cloudflare/output/v1/workers/default/assets (không phải dist): Vercel đọc thư mục này
  // nhờ "outputDirectory" trong vercel.json, chỉ phục vụ trang công khai (/admin trên Vercel báo 404).
  adapter: cloudflare({ imageService: 'passthrough' }),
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
  // Chuyển hướng 301 thật nằm ở vercel.json (và public/_redirects cho Cloudflare, cùng danh sách). Ở đây sinh thêm trang chuyển hướng
  // dự phòng cho máy chủ không đọc hai file đó.
  redirects: Object.fromEntries(REDIRECTS.map(([from, to]) => [from.replace(':slug', '[slug]'), to.replace(':slug', '[slug]')])),
});
