// Lấy dữ liệu website theo ngôn ngữ: getData('vi') hoặc getData('en')
// Khi CONTENT_SOURCE=db, phần sửa được trong admin (thông tin công ty, nội dung trang Giới thiệu và Dự án) lấy từ database
// và ghi đè lên file; middleware nạp sẵn dữ liệu database trước khi dựng trang (setDbOverrides), nên getData vẫn dùng đồng bộ như cũ.
import * as vi from './site';
import * as en from './site.en';
import { productVideos, SHOW_VIDEOS, type ProductVideo, type VideoPlace } from './videos';
import type { Lang } from '../i18n';

export type SiteData = typeof vi;
type CompanyOverrides = { all: Record<string, string>; vi: Record<string, string>; en: Record<string, string> };
/** Các danh sách sửa trong admin (stats, values, milestones, caseStudies, videos…), theo ngôn ngữ */
type PageOverrides = Record<Lang, Record<string, Record<string, unknown>[]>>;
export type DbOverrides = { company: CompanyOverrides; pages: PageOverrides };

let db: DbOverrides | null = null;
export function setDbOverrides(o: DbOverrides | null) {
  db = o;
}

/** "0946 142 888" → "tel:+84946142888" */
const telHref = (phone: string) => `tel:+84${phone.replace(/\D/g, '').replace(/^84/, '').replace(/^0/, '')}`;

export function getData(lang: Lang): SiteData {
  const base = lang === 'en' ? en : vi;
  if (!db) return base;
  const { company: c, pages } = db;
  const company = { ...base.company, ...c.all, ...c[lang] };
  if (c.all.phone) company.phoneHref = telHref(c.all.phone);
  const out: Record<string, unknown> = { ...base, company };
  const p = pages[lang] ?? {};
  for (const [key, items] of Object.entries(p)) {
    if (key === 'videos' || key === 'dataStandards' || key === 'dataPromise') continue; // xử lý riêng bên dưới
    out[key] = key === 'differences' ? { ...base.differences, items } : items;
  }
  // Tiêu chí dữ liệu đạt chuẩn: hai danh sách (tiêu chí, dòng cam kết) ghép lại thành một khối như trong code
  if (p.dataStandards || p.dataPromise)
    out.dataStandards = {
      items: p.dataStandards ?? base.dataStandards.items,
      promise: p.dataPromise ? p.dataPromise.map((x) => String(x.text)) : base.dataStandards.promise,
    };
  return out as SiteData;
}

/** Video sản phẩm (Thư viện video trong admin): từ database nếu đã sửa, nếu không thì từ data/videos.ts.
 *  place: chỉ lấy video được chọn hiện ở nơi đó (trang Dự án, trang Giải pháp, trang chi tiết nhóm giải pháp). */
export function getVideos(place?: VideoPlace): ProductVideo[] {
  if (!SHOW_VIDEOS) return [];
  const v = db?.pages.vi?.videos;
  const e = db?.pages.en?.videos;
  const all: ProductVideo[] = !v || !e ? productVideos : v.map((x, i) => {
    const y = e[i] ?? x;
    return {
      service: x.service, yt: x.yt, poster: x.poster, len: x.len, show: x.show,
      vi: [x.place, x.title, x.text],
      en: [y.place, y.title, y.text],
    } as ProductVideo;
  });
  return place ? all.filter((x) => !x.show || x.show.includes(place)) : all;
}
export type { Service, ServiceSlug, Status } from './site';

import { defaults, type View } from './pageText';
export function pageText<V extends View>(view: V, lang: Lang) {
  const original = defaults(getData(lang))[view][lang];
  const rows = db?.pages[lang]['copy'+view];
  if (rows) {
    const changes = new Map(rows.map(r=>[r.path,r.text]));
    function apply(obj: Record<string,unknown>, prefix='') {
      for (const [key,value] of Object.entries(obj)) {
        const path = prefix ? prefix+'.'+key : key;
        const text = changes.get(path);
        if (typeof value === 'string' && typeof text === 'string' && text.trim()) obj[key]=text;
        else if (value && typeof value === 'object') apply(value as Record<string,unknown>,path);
      }
    }
    apply(original);
  }
  return original;
}
