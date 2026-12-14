// Tiện ích dùng chung cho các trang admin
import type pg from 'pg';
import type { AdminUser } from './auth';

export const CATEGORIES = [
  { value: 'du-lieu-di-san', label: 'Hạ tầng dữ liệu và quản trị số' },
  { value: 'trai-nghiem-so', label: 'Công nghệ không gian và trải nghiệm thông minh' },
  { value: 'kinh-te-di-san', label: 'Công nghệ công nghiệp văn hóa và kinh tế di sản' },
  // Mục con của menu Dịch vụ (/dich-vu/<value>); Kể Miền Di Sản cũng là một mục Dịch vụ
  { value: 'diem-den-so', label: 'Dịch vụ – Điểm Đến Số' },
  { value: 'ket-noi-du-lich', label: 'Dịch vụ – Kết Nối Du Lịch' },
  { value: 'trai-nghiem-thong-minh', label: 'Dịch vụ – Trải nghiệm thông minh' },
  { value: 'quan-tri-bao-cao', label: 'Dịch vụ – Quản trị & dữ liệu' },
  { value: 'ke-mien-di-san', label: 'Dịch vụ – Kể Miền Di Sản' },
  { value: 'doi-ngu-hop-tac', label: 'Dịch vụ – Đội ngũ & hợp tác' },
] as const;

export const LANGS = [
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'en', label: 'English' },
] as const;

/** Chữ có dấu → đường dẫn: "5 lý do nên có Tour 360" → "5-ly-do-nen-co-tour-360" */
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

export const isAdmin = (u: AdminUser | null | undefined) => u?.role === 'admin';

/** Người thực hiện thay đổi. via: tên khóa kết nối AI khi sửa qua cổng MCP (trống = sửa tay trong admin) */
export type Actor = { id: number; via?: string };

/** Lưu bản TRƯỚC khi sửa/xóa vào lịch sử */
export function saveRevision(db: pg.Client, entityKey: string, action: 'update' | 'delete', data: unknown, by: number | Actor) {
  const actor = typeof by === 'number' ? { id: by } : by;
  return db.query('INSERT INTO revisions (entity, entity_key, action, data, created_by, via) VALUES ($1, $2, $3, $4, $5, $6)', [
    entityKey.split(':')[0],
    entityKey,
    action,
    JSON.stringify(data),
    actor.id,
    actor.via ?? null,
  ]);
}

/** Cột "ai lưu" trong lịch sử (bảng revisions r JOIN users u): tên người, kèm "qua AI" nếu lưu qua cổng MCP */
export const WHO_SQL = `u.display_name || coalesce(' · qua AI (' || r.via || ')', '')`;

export const fmtTime = (d: Date | string) =>
  new Date(d).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' });

// Thông tin công ty sửa được trong admin. shared: dùng chung hai thứ tiếng; còn lại có bản tiếng Việt và tiếng Anh.
export const COMPANY_FIELDS: { key: string; label: string; shared?: boolean; long?: boolean; hint?: string }[] = [
  { key: 'legalName', label: 'Tên pháp nhân (tiếng Việt)', shared: true },
  { key: 'legalNameEn', label: 'Tên pháp nhân (tiếng Anh)', shared: true },
  { key: 'taxId', label: 'Mã số thuế', shared: true },
  { key: 'phone', label: 'Số điện thoại', shared: true, hint: 'Ví dụ: 0946 142 888. Nút gọi điện tự cập nhật theo số này.' },
  { key: 'hotline', label: 'Hotline', shared: true },
  { key: 'email', label: 'Email', shared: true, hint: 'Để trống thì email được ẩn khắp website.' },
  { key: 'slogan', label: 'Khẩu hiệu' },
  { key: 'tagline', label: 'Câu giới thiệu ngắn' },
  { key: 'positioning', label: 'Câu định vị' },
  { key: 'positioningLong', label: 'Câu định vị đầy đủ', long: true },
  { key: 'description', label: 'Mô tả công ty', long: true, hint: 'Hiện trên Google và khi chia sẻ link lên Zalo, Facebook.' },
  { key: 'address', label: 'Địa chỉ' },
  { key: 'hours', label: 'Giờ làm việc' },
  { key: 'community', label: 'Tên kênh cộng đồng' },
];

/** "0946 142 888" → "tel:+84946142888" */
export const telHref = (phone: string) => {
  const d = phone.replace(/\D/g, '');
  return d ? `tel:+84${d.replace(/^84/, '').replace(/^0/, '')}` : '';
};
