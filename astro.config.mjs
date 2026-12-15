// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';
import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

// Nguồn nội dung trang công khai (giống cloudflare.config.ts): biến môi trường, hoặc dòng CONTENT_SOURCE trong .dev.vars.
// - files: mọi trang công khai dựng sẵn thành file tĩnh lúc build (nội dung lấy từ code).
// - db: trang công khai dựng trên máy chủ Worker mỗi lần tải, đọc database qua Hyperdrive, nên nội dung sửa trong admin
//   hiện ngay, không cần build lại. Trên Cloudflare: đặt CONTENT_SOURCE=db ở biến build (Build variables) của Worker.
const local = existsSync('.dev.vars') ? parseEnv(readFileSync('.dev.vars', 'utf8')) : {};
const CONTENT_SOURCE = process.env.CONTENT_SOURCE ?? local.CONTENT_SOURCE ?? 'files';

/** Khi CONTENT_SOURCE=db: mọi trang công khai (kể cả 404) không dựng sẵn mà chạy trên máy chủ */
const renderFromDb = {
  name: 'nam-kinh-render-from-db',
  hooks: {
    'astro:route:setup': ({ route }) => {
      if (CONTENT_SOURCE === 'db') route.prerender = false;
    },
  },
};

// Sitemap khi CONTENT_SOURCE=db: trang có đường dẫn động không còn dựng sẵn nên liệt kê tay (bài viết Tin tức nằm ở
// /sitemap-tin-tuc.xml, đọc database mỗi lần tải)
const { services, topicSlugs } = await import('./src/data/site.ts');
const DYNAMIC_PAGES = CONTENT_SOURCE !== 'db' ? [] : [
  ...services.flatMap((s) => [`/giai-phap/${s.slug}`, `/en/solutions/${s.slug}`]),
  ...topicSlugs.flatMap((t) => [`/dich-vu/${t}`, `/en/services/${t}`]),
].map((p) => `https://namkinh.vn${p}`);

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
  // Chạy trên Cloudflare Workers (cấu hình trong cloudflare.config.ts). /admin, /media, /api luôn chạy trên máy chủ;
  // trang công khai dựng sẵn (CONTENT_SOURCE=files) hoặc chạy trên máy chủ đọc database (CONTENT_SOURCE=db).
  adapter: cloudflare({ imageService: 'passthrough' }),
  integrations: [
    renderFromDb,
    sitemap({
      // Không đưa trang quản trị, cổng AI, ảnh tải lên vào sitemap
      filter: (page) => !/^https:\/\/namkinh\.vn\/(admin|api|media)(\/|$)/.test(page),
      customPages: DYNAMIC_PAGES,
      // Sinh thẻ hreflang cho bản tiếng Việt (/) và tiếng Anh (/en)
      i18n: { defaultLocale: 'vi', locales: { vi: 'vi-VN', en: 'en-US' } },
    }),
  ],
  // Đường dẫn thống nhất một dạng, không có "/" ở cuối: /gioi-thieu (A.18). Mỗi trang build thành một file .html;
  // Cloudflare phục vụ /gioi-thieu và chuyển /gioi-thieu/ về /gioi-thieu (htmlHandling trong cloudflare.config.ts).
  trailingSlash: 'never',
  build: { format: 'file' },
  prefetch: { prefetchAll: true },
  // Chuyển hướng 301: bộ chuyển đổi Cloudflare tự ghi danh sách này vào file _redirects lúc build (Cloudflare đọc trước
  // khi tới trang). Không viết thêm public/_redirects: trùng quy tắc thì Cloudflare từ chối deploy.
  redirects: Object.fromEntries(REDIRECTS.map(([from, to]) => [from.replace(':slug', '[slug]'), to.replace(':slug', '[slug]')])),
});
