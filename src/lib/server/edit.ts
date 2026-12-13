// Các thao tác sửa nội dung dùng chung cho trang admin (sửa tay qua form) và cổng MCP (AI kết nối vào):
// cùng một bước kiểm tra, cùng cách ghi lịch sử, nên sửa tay hay qua AI đều được chặn lỗi và khôi phục được như nhau.
import { withDb, tx } from './db';
import { CATEGORIES, COMPANY_FIELDS, WHO_SQL, saveRevision, slugify, type Actor } from './admin';
import { fileItems, linkTargets, parseList, type Item, type ListDef, type PageDef } from './pages';
import { VIDEO_PLACES } from '../../data/videos';
import * as viFile from '../../data/site';
import * as enFile from '../../data/site.en';

type Lang = 'vi' | 'en';
export type PageData = Record<string, Item[]>;
export type PageBoth = Record<Lang, PageData>;
export type HistoryRow = { id?: number; created_at: Date; at: string; who: string | null };

const upsertContent = `INSERT INTO content (key, lang, data, updated_by) VALUES ($1, $2, $3, $4)
  ON CONFLICT (key, lang) DO UPDATE SET data = EXCLUDED.data, updated_by = EXCLUDED.updated_by, updated_at = now()`;

/** Lịch sử lưu của một khối nội dung (mỗi dòng: bản ngay trước một lần lưu) */
export const contentHistory = (entityKey: string, limit = 15) =>
  withDb(async (db) =>
    (await db.query(
      `SELECT r.created_at, r.created_at::text AS at, ${WHO_SQL} AS who FROM revisions r LEFT JOIN users u ON u.id = r.created_by
       WHERE r.entity_key = $1 ORDER BY r.created_at DESC LIMIT ${limit}`,
      [entityKey],
    )).rows as HistoryRow[],
  );

// ───────────── Trang Giới thiệu, Dự án, Giải pháp, Thư viện video ─────────────

/** saved: phần đã lưu trong database; data: nội dung đang hiện trên website (danh sách chưa lưu lần nào lấy từ code) */
export async function loadPage(page: PageDef) {
  const saved = await withDb(async (db) => {
    const { rows } = await db.query(`SELECT lang, data FROM content WHERE key = $1`, [page.key]);
    let by = Object.fromEntries(rows.map((r) => [r.lang, r.data as PageData]));
    // Thư viện video chưa lưu lần nào: lấy video từng sửa trong trang Dự án (trước khi tách thành thư viện riêng)
    if (page.key === 'videos' && !rows.length) {
      const old = await db.query(`SELECT lang, data FROM content WHERE key = 'projects' AND data ? 'videos'`);
      // Video cũ chưa có "Hiện ở" thì đang hiện ở mọi nơi: tick sẵn cả ba
      const all = VIDEO_PLACES.map((x) => x.value);
      by = Object.fromEntries(old.rows.map((r) => [r.lang, { videos: r.data.videos.map((v: Item) => ({ ...v, show: v.show ?? all })) } as PageData]));
    }
    return { vi: by.vi ?? {}, en: by.en ?? {} } as PageBoth;
  });
  const data: PageBoth = { vi: {}, en: {} };
  for (const l of page.lists) for (const lang of ['vi', 'en'] as const) data[lang][l.key] = saved[lang][l.key] ?? fileItems(l.key, lang);
  return { saved, data };
}

/** Ghi cả trang (vi + en), giữ bản trước vào lịch sử, trong một giao dịch */
export const writePage = (page: PageDef, before: PageBoth, next: PageBoth, actor: Actor) =>
  tx(async (db) => {
    for (const lang of ['vi', 'en'] as const) {
      await saveRevision(db, `content:${page.key}:${lang}`, 'update', before[lang], actor);
      await db.query(upsertContent, [page.key, lang, JSON.stringify(next[lang]), actor.id]);
    }
  });

/** Mục bị xóa (dự án, hạng mục) mà bài tin tức đang gõ liên kết tới */
export type Linked = { label: string; posts: { id: number; title: string; lang: string }[] }[];
export async function linkedPosts(page: PageDef, beforeVi: PageData, nextVi: PageData): Promise<Linked> {
  const keep = new Set(linkTargets(page.key, nextVi).map((x) => x.key));
  const gone = linkTargets(page.key, beforeVi).filter((x) => !keep.has(x.key));
  if (!gone.length) return [];
  const found = await withDb((db) =>
    Promise.all(gone.map(async (g) => ({
      label: g.label,
      posts: (await db.query(`SELECT id, title, lang FROM posts WHERE body ~ $1 ORDER BY lang, title`, [g.re])).rows,
    }))),
  );
  return found.filter((x) => x.posts.length);
}

/** Khôi phục trang về bản trước lần lưu lúc `at` (hai thứ tiếng lưu cùng lúc nên tìm theo thời điểm). Trả về thời điểm, hoặc null nếu không thấy. */
export async function restorePage(page: PageDef, at: string, actor: Actor): Promise<Date | null> {
  const { data } = await loadPage(page);
  const { rows } = await withDb((db) =>
    db.query(`SELECT entity_key, data, created_at FROM revisions WHERE entity_key = ANY($1) AND created_at = $2::timestamptz`, [
      [`content:${page.key}:vi`, `content:${page.key}:en`], at,
    ]),
  );
  const vi = rows.find((r) => r.entity_key.endsWith(':vi'))?.data;
  const en = rows.find((r) => r.entity_key.endsWith(':en'))?.data;
  if (!vi || !en) return null;
  await writePage(page, data, { vi, en }, actor);
  return rows[0].created_at;
}

/** Chuyển nội dung dạng JSON ({vi: [...], en: [...]}) thành đúng các ô của form sửa trang, để kiểm tra bằng đúng parseList như khi sửa tay */
function toForm(f: FormData, list: ListDef, vi: Item[], en: Item[], prefix = list.key) {
  const s = (v: unknown) => (v === undefined || v === null ? '' : Array.isArray(v) ? v.join('\n') : String(v));
  vi.forEach((a, i) => {
    const b = en[i] ?? {};
    const id = String(i);
    f.append(`${prefix}.__id`, id);
    const name = (lang: Lang, key: string, shared?: boolean) => (shared ? `${prefix}.${id}.${key}` : `${lang}.${prefix}.${id}.${key}`);
    for (const fd of list.fields) {
      const va = a[fd.key];
      if (fd.kind === 'list') { toForm(f, fd.list!, (va as Item[]) ?? [], (b[fd.key] as Item[]) ?? [], `${prefix}.${id}.${fd.key}`); continue; }
      if (fd.kind === 'bool') { if (va === true || va === 'true') f.append(name('vi', fd.key, true), 'on'); continue; }
      if (fd.kind === 'multi') { for (const x of Array.isArray(va) ? va : []) f.append(name('vi', fd.key, true), String(x)); continue; }
      if (fd.kind === 'zip') {
        for (const p of fd.parts!) {
          const col = (rows: unknown) => (Array.isArray(rows) ? rows.map((r) => s((r as Item)?.[p.key]).replace(/\s*\n\s*/g, ' ')).join('\n') : '');
          if (p.shared) f.append(name('vi', `${fd.key}.${p.key}`, true), col(va));
          else { f.append(name('vi', `${fd.key}.${p.key}`), col(va)); f.append(name('en', `${fd.key}.${p.key}`), col(b[fd.key])); }
        }
        continue;
      }
      if (fd.shared) f.append(name('vi', fd.key, true), s(va));
      else { f.append(name('vi', fd.key), s(va)); f.append(name('en', fd.key), s(b[fd.key])); }
    }
  });
}

/** Đọc nội dung mới gửi dạng JSON cho các danh sách được nêu; danh sách không nêu giữ nguyên. Lỗi ghi vào errors. */
export function pageFromJson(page: PageDef, current: PageBoth, input: Record<string, { vi?: Item[]; en?: Item[] }>, errors: string[]): PageBoth {
  const next: PageBoth = { vi: { ...current.vi }, en: { ...current.en } };
  for (const key of Object.keys(input)) if (!page.lists.some((l) => l.key === key)) errors.push(`Trang này không có danh sách "${key}".`);
  for (const l of page.lists) {
    const x = input[l.key];
    if (!x) continue;
    if (!Array.isArray(x.vi)) { errors.push(`${l.label}: thiếu mảng "vi".`); continue; }
    const en = Array.isArray(x.en) ? x.en : [];
    if (en.length && en.length !== x.vi.length) errors.push(`${l.label}: "vi" có ${x.vi.length} mục nhưng "en" có ${en.length} mục; hai mảng phải cùng số mục, cùng thứ tự.`);
    const f = new FormData();
    toForm(f, l, x.vi, en);
    const r = parseList(f, l, errors);
    next.vi[l.key] = r.vi;
    next.en[l.key] = r.en;
  }
  return next;
}

// ───────────── Thông tin công ty ─────────────

export type Rec = Record<string, string>;
export type CompanyAll = { all: Rec; vi: Rec; en: Rec };
const companyBase = { vi: viFile.company as unknown as Rec, en: enFile.company as unknown as Rec };

/** Phần đã lưu trong database (all: dùng chung hai thứ tiếng) */
export const loadCompany = () =>
  withDb(async (db) => {
    const { rows } = await db.query(`SELECT lang, data FROM content WHERE key = 'company'`);
    const by = Object.fromEntries(rows.map((r) => [r.lang, r.data as Rec]));
    return { all: by.all ?? {}, vi: by.vi ?? {}, en: by.en ?? {} } as CompanyAll;
  });

/** Giá trị đang hiện trên website của một ô (database, chưa có thì lấy từ code) */
export const companyValue = (saved: CompanyAll, lang: Lang, key: string, shared?: boolean) =>
  String((shared ? saved.all[key] : saved[lang][key]) ?? companyBase[lang][key] ?? '');

/** Toàn bộ các ô đang hiện, theo đúng dạng lưu */
export function companyCurrent(saved: CompanyAll): CompanyAll {
  const out: CompanyAll = { all: {}, vi: {}, en: {} };
  for (const fd of COMPANY_FIELDS) {
    if (fd.shared) out.all[fd.key] = companyValue(saved, 'vi', fd.key, true);
    else for (const l of ['vi', 'en'] as const) out[l][fd.key] = companyValue(saved, l, fd.key);
  }
  return out;
}

/** Kiểm tra trước khi lưu; trả về lời báo lỗi, rỗng nếu hợp lệ */
export function checkCompany(next: CompanyAll): string {
  if (!next.all.phone) return 'Cần nhập số điện thoại.';
  if (next.all.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.all.email)) return 'Email không đúng định dạng.';
  return '';
}

/** Ghi cả ba phần (dùng chung, Việt, Anh); bản trước luôn được giữ vào lịch sử (rỗng = đang dùng nội dung trong code) */
export const writeCompany = (before: CompanyAll, next: CompanyAll, actor: Actor) =>
  tx(async (db) => {
    for (const l of ['all', 'vi', 'en'] as const) {
      await saveRevision(db, `content:company:${l}`, 'update', before[l], actor);
      await db.query(upsertContent, ['company', l, JSON.stringify(next[l]), actor.id]);
    }
  });

export async function restoreCompany(at: string, actor: Actor): Promise<Date | null> {
  const { rows } = await withDb((db) =>
    db.query(`SELECT entity_key, data, created_at FROM revisions WHERE entity_key LIKE 'content:company:%' AND created_at = $1::timestamptz`, [at]),
  );
  if (!rows.length) return null;
  const pick = (l: string) => (rows.find((r) => r.entity_key === `content:company:${l}`)?.data ?? {}) as Rec;
  await writeCompany(await loadCompany(), { all: pick('all'), vi: pick('vi'), en: pick('en') }, actor);
  return rows[0].created_at;
}

// ───────────── Tin tức ─────────────

export type Post = {
  id?: number; slug: string; lang: string; title: string; description: string; category: string;
  author: string; image: string; body: string; status: string; published_on: string;
};
export const DEFAULT_AUTHOR = { vi: 'Ban biên tập Nam Kinh Digital', en: 'Nam Kinh Digital editorial team' };
export const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });

/** Chuẩn hóa và kiểm tra một bài trước khi lưu (giống nhau cho form và AI) */
export function checkPost(next: Post): string[] {
  const errors: string[] = [];
  next.slug = slugify(next.slug || next.title);
  next.body = next.body.replace(/\r\n?/g, '\n').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(next.published_on)) next.published_on = today();
  if (!next.title) errors.push('Cần nhập tiêu đề.');
  if (!next.description) errors.push('Cần nhập mô tả ngắn.');
  if (!next.slug) errors.push('Đường dẫn không hợp lệ.');
  if (!CATEGORIES.some((c) => c.value === next.category)) errors.push('Chọn chuyên mục.');
  if (next.image && !/^\/(images|media)\//.test(next.image)) errors.push('Ảnh đại diện phải là ảnh trong thư viện (bắt đầu bằng /media/ hoặc /images/).');
  if (next.status === 'published' && !next.image) errors.push('Cần chọn ảnh đại diện trước khi đăng bài (bài nháp thì chưa cần).');
  return errors;
}

const dupSlug = (p: Post) => `Đã có bài ${p.lang === 'vi' ? 'tiếng Việt' : 'tiếng Anh'} với đường dẫn "${p.slug}". Đổi đường dẫn khác.`;

/** Lưu bài (before = null: bài mới). Bài cũ được giữ vào lịch sử. Trả về mã bài, hoặc lỗi trùng đường dẫn. */
export async function savePost(before: Post | null, next: Post, actor: Actor): Promise<{ id: number } | { error: string }> {
  try {
    return await tx(async (db) => {
      if (!before) {
        const r = await db.query(
          `INSERT INTO posts (slug, lang, title, description, category, author, image, body, status, published_on, updated_by)
           VALUES ($1,$2,$3,$4,$5,$6,NULLIF($7,''),$8,$9,$10,$11) RETURNING id`,
          [next.slug, next.lang, next.title, next.description, next.category, next.author, next.image, next.body, next.status, next.published_on, actor.id],
        );
        return { id: r.rows[0].id as number };
      }
      await saveRevision(db, `post:${before.slug}:${before.lang}`, 'update', before, actor);
      await db.query(
        `UPDATE posts SET slug=$2, lang=$3, title=$4, description=$5, category=$6, author=$7, image=NULLIF($8,''), body=$9,
           status=$10, published_on=$11, updated_by=$12, updated_at=now() WHERE id=$1`,
        [before.id, next.slug, next.lang, next.title, next.description, next.category, next.author, next.image ?? '', next.body, next.status, next.published_on, actor.id],
      );
      return { id: before.id! };
    });
  } catch (e: any) {
    if (e?.code === '23505') return { error: dupSlug(next) };
    throw e;
  }
}

export const loadPost = (id: number) =>
  withDb(async (db) => {
    const r = (await db.query('SELECT * FROM posts WHERE id = $1', [id])).rows[0];
    return r ? ({ ...r, image: r.image ?? '' } as Post) : null;
  });

/** Lịch sử của một bài (theo mã bài, vì đường dẫn có thể đổi) */
export const postHistory = (id: number) =>
  withDb(async (db) =>
    (await db.query(
      `SELECT r.id, r.created_at, r.created_at::text AS at, ${WHO_SQL} AS who, r.data->>'title' AS title, r.data->>'status' AS status
       FROM revisions r LEFT JOIN users u ON u.id = r.created_by
       WHERE r.entity = 'post' AND r.action = 'update' AND (r.data->>'id')::int = $1 ORDER BY r.created_at DESC LIMIT 15`,
      [id],
    )).rows as (HistoryRow & { id: number; title: string; status: string })[],
  );

/** Khôi phục bài về một bản trong lịch sử (mã bản lưu phải đúng của bài này) */
export async function restorePost(current: Post, revId: number, actor: Actor): Promise<{ at: Date } | { error: string }> {
  const rev = (await withDb((db) =>
    db.query(`SELECT data, created_at FROM revisions WHERE id = $1 AND entity = 'post' AND (data->>'id')::int = $2`, [revId, current.id]),
  )).rows[0];
  if (!rev) return { error: 'Không tìm thấy bản cần khôi phục.' };
  const d = rev.data as Post;
  const r = await savePost(current, { ...d, image: d.image ?? '' }, actor);
  return 'error' in r ? { error: `Không khôi phục được: ${r.error}` } : { at: rev.created_at };
}
