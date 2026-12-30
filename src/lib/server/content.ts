// Đọc nội dung trang công khai từ database (khi CONTENT_SOURCE=db).
// Trang công khai vẫn dựng sẵn thành file tĩnh: các hàm này chạy lúc build (và mỗi lần tải trang khi chạy thử trên máy).
import { cfEnv, withDb } from './db';
import { markdownToHtml } from '../markdown';
import type { DbOverrides } from '../../data';

// Database vừa lỗi: trong 30 giây sau đó trang công khai dùng luôn nội dung trong code, không thử lại từng lượt xem
let dbDownUntil = 0;
export const contentFromDb = () => cfEnv.CONTENT_SOURCE === 'db' && Date.now() >= dbDownUntil;
export function markDbDown(e: unknown) {
  console.error('Không đọc được database, tạm dùng nội dung trong code:', e);
  dbDownUntil = Date.now() + 30_000;
}
const FALLBACK_IMAGE = '/images/trang-chu/ngo-mon-hue.webp';

/** Thông tin công ty (key 'company') và nội dung trang Giới thiệu, Dự án, Giải pháp, Thư viện video (key 'about', 'projects', 'solutions', 'videos') đã sửa trong admin */
export async function loadOverrides(): Promise<DbOverrides> {
  const { rows } = await withDb((db) => db.query(`SELECT key, lang, data FROM content WHERE key IN ('company','shared','home','contact','news','missing','topics', 'about', 'projects', 'solutions', 'videos')
     ORDER BY key = 'videos'`)); // Thư viện video đọc sau cùng: thắng bản video cũ từng lưu trong trang Dự án
  const company = { all: {}, vi: {}, en: {} } as DbOverrides['company'];
  const pages = { vi: {}, en: {} } as DbOverrides['pages'];
  for (const r of rows) {
    if (r.key === 'company') company[r.lang as 'all' | 'vi' | 'en'] = r.data;
    else if (r.lang === 'vi' || r.lang === 'en') Object.assign(pages[r.lang as 'vi' | 'en'], r.data);
  }
  return { company, pages };
}

/** Bài đã đăng, cùng dạng với bài Markdown (id, data, body) để các trang dùng chung; html đã dựng sẵn */
export type DbPost = {
  id: string;
  data: { title: string; description: string; date: Date; category: string; author: string; image?: string };
  body: string;
  html: string;
};

export async function loadPosts(lang: 'vi' | 'en'): Promise<DbPost[]> {
  const { rows } = await withDb((db) =>
    db.query(
      `SELECT slug, title, description, category, author, image, body, published_on FROM posts
       WHERE lang = $1 AND status = 'published' ORDER BY published_on DESC, id DESC`,
      [lang],
    ),
  );
  return rows.map((r) => ({
    id: r.slug,
    // Ảnh dự phòng nếu bài đăng thiếu ảnh (admin đã bắt buộc chọn ảnh khi đăng; đây chỉ để trang không lỗi)
    data: { title: r.title, description: r.description, date: new Date(r.published_on), category: r.category, author: r.author, image: r.image ?? FALLBACK_IMAGE },
    body: r.body,
    html: markdownToHtml(r.body),
  }));
}
