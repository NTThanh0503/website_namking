// Đọc nội dung trang công khai từ database (khi CONTENT_SOURCE=db).
// Trang công khai vẫn dựng sẵn thành file tĩnh: các hàm này chạy lúc build (và mỗi lần tải trang khi chạy thử trên máy).
import { cfEnv, withDb } from './db';
import { markdownToHtml } from '../markdown';

export const contentFromDb = () => cfEnv.CONTENT_SOURCE === 'db';
const FALLBACK_IMAGE = '/images/trang-chu/ngo-mon-hue.webp';

export type CompanyOverrides = { all: Record<string, string>; vi: Record<string, string>; en: Record<string, string> };

export async function loadCompany(): Promise<CompanyOverrides> {
  const { rows } = await withDb((db) => db.query(`SELECT lang, data FROM content WHERE key = 'company'`));
  const by = Object.fromEntries(rows.map((r) => [r.lang, r.data]));
  return { all: by.all ?? {}, vi: by.vi ?? {}, en: by.en ?? {} };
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
