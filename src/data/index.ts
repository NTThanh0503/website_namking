// Lấy dữ liệu website theo ngôn ngữ: getData('vi') hoặc getData('en')
// Khi CONTENT_SOURCE=db, phần sửa được trong admin (hiện là thông tin công ty) lấy từ database và ghi đè lên file;
// middleware nạp sẵn dữ liệu database trước khi dựng trang (setDbOverrides), nên getData vẫn dùng đồng bộ như cũ.
import * as vi from './site';
import * as en from './site.en';
import type { Lang } from '../i18n';

export type SiteData = typeof vi;
type CompanyOverrides = { all: Record<string, string>; vi: Record<string, string>; en: Record<string, string> };

let company: CompanyOverrides | null = null;
export function setDbOverrides(c: CompanyOverrides | null) {
  company = c;
}

/** "0946 142 888" → "tel:+84946142888" */
const telHref = (phone: string) => `tel:+84${phone.replace(/\D/g, '').replace(/^84/, '').replace(/^0/, '')}`;

export function getData(lang: Lang): SiteData {
  const base = lang === 'en' ? en : vi;
  if (!company) return base;
  const merged = { ...base.company, ...company.all, ...company[lang] };
  if (company.all.phone) merged.phoneHref = telHref(company.all.phone);
  return { ...base, company: merged };
}
export type { Service, ServiceSlug, Status } from './site';
