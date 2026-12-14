// =============================================================
//  ĐA NGÔN NGỮ (Tiếng Việt / English)
//  - Tiếng Việt là ngôn ngữ mặc định, nằm ở đường dẫn gốc: /, /giai-phap, ...
//  - Tiếng Anh nằm dưới tiền tố /en, đường dẫn tiếng Anh: /en/solutions, /en/projects, ...
//    Trong mã nguồn luôn viết đường dẫn tiếng Việt ('/giai-phap'); localizePath tự đổi sang tiếng Anh.
//  - Nội dung tiếng Việt: src/data/site.ts  · tiếng Anh: src/data/site.en.ts
// =============================================================

export const languages = { vi: 'Tiếng Việt', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'vi';

/** Phần đầu đường dẫn: tiếng Việt → tiếng Anh (thư mục src/pages/en đặt theo tên tiếng Anh) */
export const enSegments: Record<string, string> = {
  'gioi-thieu': 'about',
  'giai-phap': 'solutions',
  'du-an': 'projects',
  'dich-vu': 'services',
  'tin-tuc': 'news',
  'lien-he': 'contact',
};
const viSegments: Record<string, string> = Object.fromEntries(Object.entries(enSegments).map(([vi, en]) => [en, vi]));
/** Đổi phần đầu của đường dẫn (/giai-phap/x#y → /solutions/x#y) theo bảng */
const mapFirst = (path: string, table: Record<string, string>) =>
  path.replace(/^\/([^/#?]+)/, (m, seg: string) => (table[seg] ? `/${table[seg]}` : m));

/** Mã ngôn ngữ dùng cho định dạng ngày/số và thẻ hreflang */
export const locales: Record<Lang, string> = { vi: 'vi-VN', en: 'en-US' };
/** Mã dùng cho Open Graph */
export const ogLocales: Record<Lang, string> = { vi: 'vi_VN', en: 'en_US' };

const EN_PREFIX = /^\/en(?=\/|$|#|\?)/;

/** Xác định ngôn ngữ từ đường dẫn trang */
export function getLang(url: URL | string): Lang {
  const path = typeof url === 'string' ? url : url.pathname;
  return EN_PREFIX.test(path) ? 'en' : 'vi';
}

/** Bỏ tiền tố ngôn ngữ, trả về đường dẫn tiếng Việt: /en/projects → /du-an */
export function stripLang(path: string): string {
  if (!EN_PREFIX.test(path)) return path;
  return mapFirst(path.replace(EN_PREFIX, '') || '/', viSegments);
}

/** Ngày đăng: tiếng Việt 10/11/2026 · tiếng Anh 10 Nov 2026 */
export function formatDate(d: Date, lang: Lang, long = false): string {
  if (lang === 'en') {
    // Viết tay tên tháng: tránh trình duyệt mới ra "Sept" thay vì "Sep"
    const short = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = long ? d.toLocaleDateString('en-GB', { month: 'long' }) : short[d.getMonth()];
    return `${d.getDate()} ${month} ${d.getFullYear()}`;
  }
  return d.toLocaleDateString('vi-VN', long ? { day: '2-digit', month: 'long', year: 'numeric' } : { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/** Gắn tiền tố ngôn ngữ cho đường dẫn nội bộ: ('/du-an', 'en') → '/en/projects' */
export function localizePath(href: string, lang: Lang): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href; // link ngoài, tel:, mailto:
  const base = stripLang(href);
  if (lang === defaultLang) return base;
  if (base === '/') return '/en';
  const en = mapFirst(base, enSegments);
  return `/en${en.startsWith('/#') ? en.slice(1) : en}`;
}

/** Đường dẫn trang dạng chuẩn: bỏ đuôi .html (lúc build) và "/" cuối: /giai-phap.html → /giai-phap */
export function cleanPath(pathname: string): string {
  return pathname.replace(/(\/index)?\.html$/, '').replace(/\/$/, '') || '/';
}

/** Đường dẫn của cùng trang hiện tại ở ngôn ngữ khác */
export function switchLangPath(pathname: string, target: Lang): string {
  return localizePath(stripLang(cleanPath(pathname)), target);
}
