import { Buffer } from 'node:buffer';
import { tx, withDb } from './db';
import { saveRevision, CATEGORIES, COMPANY_FIELDS, fmtTime } from './admin';
import { PAGES, type Field, type Item, type ListDef, type PageDef } from './pages';
import {
  DEFAULT_AUTHOR, checkCompany, checkPost, companyCurrent, contentHistory, linkedPosts, loadCompany, loadPage, loadPost,
  pageFromJson, postHistory, restoreCompany, restorePage, restorePost, savePost, writeCompany, writePage, type CompanyAll, type Post,
} from './edit';
import { tokenActor } from './tokens';

type Actor = NonNullable<Awaited<ReturnType<typeof tokenActor>>>;
type Args = Record<string, any>;
/** Lỗi dành cho AI đọc và tự sửa (không phải lỗi máy chủ) */
class Refuse extends Error {}
const refuse = (lines: string | string[]): never => {
  throw new Refuse(Array.isArray(lines) ? [lines[0], ...lines.slice(1).map((l) => `- ${l}`)].join('\n') : lines);
};

const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const INSTRUCTIONS = `Đây là phần quản trị nội dung website Nam Kinh Digital (namkinh.vn), công ty số hóa di sản và du lịch văn hóa,
phục vụ cả cơ quan nhà nước, ban quản lý di tích lẫn doanh nghiệp du lịch, cộng đồng. Website có hai thứ tiếng: tiếng Việt (vi) và tiếng Anh (en).
Quy tắc:
- Luôn xem nội dung hiện tại (xem_trang, xem_cong_ty, xem_bai) trước khi sửa; chỉ gửi những danh sách cần đổi.
- Mảng "vi" và "en" của một danh sách phải cùng số mục, cùng thứ tự. Ô tiếng Anh để trống thì website dùng tạm bản tiếng Việt.
- Ô "shared" (ảnh, link, số, mã) chỉ đọc từ bản "vi". Ảnh phải là đường dẫn có sẵn (/images/… hoặc /media/…, xem danh_sach_anh), không tự bịa.
- Mã (ô kiểu slug) của mục đã có là cố định vì có liên kết trỏ tới; không đổi mã của mục cũ.
- Thay đổi lớn: gọi trước với chi_kiem_tra=true, tóm tắt cho người dùng, được đồng ý mới lưu.
- Bị chặn vì có bài tin tức liên kết tới mục bị xóa: hỏi người dùng, chỉ gửi lại với xac_nhan_xoa_lien_ket=true khi họ đồng ý.
- Bài mới luôn tạo ở dạng nháp. Chỉ đăng (dang_bai) khi người dùng nói rõ muốn đăng bài đó; nếu không có công cụ dang_bai
  (tài khoản không có quyền đăng) thì báo người dùng mở bài trong admin và bấm "Lưu và đăng".
- Đăng bài cần đủ tiêu đề, mô tả, chuyên mục và ảnh đại diện; bản tiếng Việt và tiếng Anh là hai bài riêng, đăng từng bài.
- Văn phong: rõ ràng, ngắn gọn, đúng sự thật; không bịa số liệu hay dự án. Website cập nhật sau khoảng 1 phút.`;

// ───────────── Mô tả các ô cho AI ─────────────
const describeField = (fd: Field): Item => ({
  key: fd.key, label: fd.label, kind: fd.kind ?? 'text',
  ...(fd.shared && { shared: true }), ...(fd.required && { required: true }), ...(fd.optional && { optional: true }),
  ...(fd.hint && { hint: fd.hint }), ...(fd.options && { options: fd.options.map((o) => o.value) }),
  ...(fd.parts && { rows_of: fd.parts.map((p) => ({ key: p.key, label: p.label, ...(p.shared && { shared: true }), ...(p.image && { image: true }) })), min_rows: fd.min }),
  ...(fd.list && { list: describeList(fd.list) }),
});
const describeList = (l: ListDef): Item => ({
  key: l.key, label: l.label, ...(l.hint && { hint: l.hint }), min_items: l.min, title_field: l.title,
  ...(l.fixed && { fixed: 'Không thêm, xóa, đổi thứ tự mục; ô hidden luôn giữ theo code.' }), fields: l.fields.map(describeField),
});
const KINDS = 'kind: text (một dòng), long (đoạn văn), number, image (đường dẫn ảnh), url (https://…), bool, lines (mảng chuỗi, mỗi phần tử một dòng), select (một giá trị trong options), multi (mảng giá trị trong options), slug (mã chữ thường-gạch-nối), youtube (link hoặc mã 11 ký tự), hidden (giữ nguyên), zip (mảng đối tượng theo rows_of), list (mảng mục con theo list.fields).';

const findPage = (slug: unknown) => PAGES.find((p) => p.slug === slug) ?? refuse(`Không có trang "${slug}". Các trang: ${PAGES.map((p) => p.slug).join(', ')}.`);
const titleOf = (l: ListDef, it: Item) => String(it[l.title] ?? '').slice(0, 60);

/** So sánh không phụ thuộc thứ tự các ô trong một mục */
const canon = (v: unknown): string =>
  Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon((v as Item)[k])).join(',') + '}'
  : JSON.stringify(v);

/** Tóm tắt khác biệt từng danh sách (bản tiếng Việt) để AI báo lại cho người dùng */
function pageChanges(page: PageDef, a: Record<string, Item[]>, b: Record<string, Item[]>, ae: Record<string, Item[]>, be: Record<string, Item[]>) {
  const out: string[] = [];
  for (const l of page.lists) {
    if (canon(a[l.key]) === canon(b[l.key]) && canon(ae[l.key]) === canon(be[l.key])) continue;
    const ta = a[l.key].map((x) => titleOf(l, x));
    const tb = b[l.key].map((x) => titleOf(l, x));
    const add = tb.filter((t) => !ta.includes(t));
    const del = ta.filter((t) => !tb.includes(t));
    const bits = [`${a[l.key].length} → ${b[l.key].length} mục`];
    if (add.length) bits.push(`thêm: ${add.join('; ')}`);
    if (del.length) bits.push(`bỏ: ${del.join('; ')}`);
    if (!add.length && !del.length) bits.push(JSON.stringify(ta) === JSON.stringify(tb) ? 'sửa nội dung' : 'đổi thứ tự hoặc tên');
    out.push(`${l.label} (${l.key}): ${bits.join(', ')}`);
  }
  return out;
}

// ───────────── Các công cụ ─────────────
type Tool = { name: string; title: string; description: string; inputSchema: Item; readOnly?: boolean; run: (a: Args, actor: Actor) => Promise<unknown> };
const LANG = { type: 'string', enum: ['vi', 'en'] };
const CHECK = { type: 'boolean', description: 'true: chỉ kiểm tra và báo trước sẽ đổi gì, không lưu.' };

const editorTools = new Set(['danh_sach_bai','xem_bai','luu_bai','dang_bai','lich_su','khoi_phuc','danh_sach_anh','sua_anh','them_anh']);
const allowed = (name:string, actor:Actor) => actor.role === 'admin' || editorTools.has(name);
const tools: Tool[] = [
  {
    name:'them_anh',title:'Thêm ảnh',description:'Tải ảnh PNG, JPEG hoặc WebP dạng base64, tối đa 8 MB.',
    inputSchema:{type:'object',properties:{filename:{type:'string'},base64:{type:'string'},alt_vi:{type:'string'}},required:['filename','base64']},
    run:async(a,actor)=>{
      if (typeof a.base64!=='string' || a.base64.length>11184812) refuse('Dữ liệu ảnh không hợp lệ.');
      const bytes=Buffer.from(a.base64,'base64');
      const ext=bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'png':
        bytes.subarray(0,3).toString('hex')==='ffd8ff'?'jpeg':
        bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP'?'webp':'';
      if (!ext || bytes.length>8388608) refuse('Ảnh không hợp lệ hoặc quá lớn.');
      const path='/media/'+crypto.randomUUID()+'.'+ext;
      await withDb(db=>db.query('INSERT INTO media(path,filename,mime,size,alt_vi,created_by,data) VALUES($1,$2,$3,$4,$5,$6,$7)',
        [path,a.filename,'image/'+ext,bytes.length,a.alt_vi??'',actor.id,bytes]));
      return path;
    },
  },
  {
    name:'xoa_bai',title:'Xóa bài',description:'Xóa theo ID và lưu lịch sử.',
    inputSchema:{type:'object',properties:{id:{type:'integer'}},required:['id']},
    run:async(a,actor)=>tx(async db=>{
      const post=(await db.query('SELECT * FROM posts WHERE id=$1 FOR UPDATE',[a.id])).rows[0];
      if (!post) refuse('Không tìm thấy bài.');
      await saveRevision(db,`post:${post.slug}:${post.lang}`,'delete',post,actor);
      await db.query('DELETE FROM posts WHERE id=$1',[a.id]);
      return 'Đã xóa bài.';
    }),
  },
  {
    name:'xoa_anh',title:'Xóa ảnh',description:'Xóa ảnh chưa được sử dụng.',
    inputSchema:{type:'object',properties:{id:{type:'integer'}},required:['id']},
    run:async a=>{
      const result=await withDb(db=>db.query(`DELETE FROM media m WHERE id=$1
        AND NOT EXISTS (SELECT FROM posts WHERE image=m.path OR strpos(body,m.path)>0)
        AND NOT EXISTS (SELECT FROM content WHERE strpos(data::text,m.path)>0)`,[a.id]));
      return result.rowCount ? 'Đã xóa ảnh.' : refuse('Ảnh đang sử dụng hoặc không tồn tại.');
    },
  },
  {
    name:'sua_anh',title:'Sửa mô tả ảnh',description:'Cập nhật mô tả ảnh hai ngôn ngữ.',
    inputSchema:{type:'object',properties:{id:{type:'integer'},alt_vi:{type:'string'},alt_en:{type:'string'}},required:['id','alt_vi','alt_en']},
    run:async a=>(await withDb(db=>db.query('UPDATE media SET alt_vi=$2,alt_en=$3 WHERE id=$1',[a.id,a.alt_vi,a.alt_en]))).rowCount ? 'Đã lưu.' : refuse('Không tìm thấy ảnh.'),
  },
  {
    name: 'danh_sach_trang', title: 'Các phần sửa được', readOnly: true,
    description: 'Liệt kê các trang/khối nội dung sửa được và các danh sách trong mỗi trang. Gọi đầu tiên nếu chưa rõ nội dung nằm ở đâu.',
    inputSchema: { type: 'object', properties: {} },
    run: async () => ({
      trang: PAGES.map((p) => ({ trang: p.slug, ten: p.title, xem_tren_web: p.href, danh_sach: p.lists.map((l) => `${l.key}: ${l.label}`) })),
      khac: ['Thông tin công ty (tên, điện thoại, địa chỉ, giờ làm việc, khẩu hiệu…): xem_cong_ty / sua_cong_ty', 'Tin tức: danh_sach_bai / xem_bai / luu_bai', 'Ảnh có sẵn: danh_sach_anh'],
    }),
  },
  {
    name: 'xem_trang', title: 'Xem nội dung trang', readOnly: true,
    description: `Xem nội dung đang hiện của một trang (hai thứ tiếng) kèm mô tả từng ô. ${KINDS}`,
    inputSchema: {
      type: 'object', required: ['trang'],
      properties: {
        trang: { type: 'string', enum: PAGES.map((p) => p.slug) },
        danh_sach: { type: 'string', description: 'Chỉ lấy một danh sách (vd. caseStudies) cho gọn.' },
      },
    },
    run: async (a) => {
      const page = findPage(a.trang);
      const lists = a.danh_sach ? page.lists.filter((l) => l.key === a.danh_sach) : page.lists;
      if (!lists.length) refuse(`Trang này không có danh sách "${a.danh_sach}". Có: ${page.lists.map((l) => l.key).join(', ')}.`);
      const { data } = await loadPage(page);
      return {
        trang: page.slug, ten: page.title, xem_tren_web: page.href,
        danh_sach: lists.map((l) => ({ ...describeList(l), noi_dung: { vi: data.vi[l.key], en: data.en[l.key] } })),
      };
    },
  },
  {
    name: 'sua_trang', title: 'Sửa nội dung trang',
    description: 'Thay toàn bộ một hoặc vài danh sách của trang bằng nội dung mới (danh sách không nêu giữ nguyên). Gửi đủ mọi mục của danh sách đó, kể cả mục không đổi, đúng thứ tự mong muốn. Kiểm tra như form sửa tay; bản cũ vào lịch sử.',
    inputSchema: {
      type: 'object', required: ['trang', 'noi_dung'],
      properties: {
        trang: { type: 'string', enum: PAGES.map((p) => p.slug) },
        noi_dung: {
          type: 'object', description: 'Dạng { "<key danh sách>": { "vi": [mục…], "en": [mục…] } }, mục theo đúng các ô xem_trang mô tả.',
          additionalProperties: { type: 'object', required: ['vi'], properties: { vi: { type: 'array', items: { type: 'object' } }, en: { type: 'array', items: { type: 'object' } } } },
        },
        chi_kiem_tra: CHECK,
        xac_nhan_xoa_lien_ket: { type: 'boolean', description: 'Chỉ đặt true khi người dùng đã đồng ý xóa mục đang có bài tin tức liên kết tới.' },
      },
    },
    run: async (a, actor) => {
      const page = findPage(a.trang);
      if (!a.noi_dung || typeof a.noi_dung !== 'object') refuse('Thiếu noi_dung.');
      const { data } = await loadPage(page);
      const errors: string[] = [];
      const next = pageFromJson(page, data, a.noi_dung, errors);
      if (errors.length) refuse(['Chưa lưu, nội dung chưa hợp lệ:', ...errors]);
      const changes = pageChanges(page, data.vi, next.vi, data.en, next.en);
      if (!changes.length) return 'Không có gì thay đổi so với nội dung hiện tại, chưa lưu.';
      const linked = a.xac_nhan_xoa_lien_ket ? [] : await linkedPosts(page, data.vi, next.vi);
      if (linked.length)
        refuse(['Chưa lưu: có bài tin tức đang liên kết tới mục bị xóa. Hỏi người dùng; nếu họ đồng ý thì gửi lại với xac_nhan_xoa_lien_ket=true (liên kết trong bài sẽ chỉ mở đầu trang).',
          ...linked.map((x) => `${x.label}: ${x.posts.map((p) => `"${p.title}" (bài ${p.id}, ${p.lang})`).join(', ')}`)]);
      if (a.chi_kiem_tra) return ['Hợp lệ (chưa lưu). Sẽ thay đổi:', ...changes.map((c) => `- ${c}`)].join('\n');
      await writePage(page, data, next, actor);
      return ['Đã lưu ' + page.title.toLowerCase() + '. Thay đổi:', ...changes.map((c) => `- ${c}`),
        `Bản trước đã vào lịch sử (khôi phục được). Xem trang: ${page.href}`].join('\n');
    },
  },
  {
    name: 'xem_cong_ty', title: 'Xem thông tin công ty', readOnly: true,
    description: 'Thông tin công ty đang hiện: phần "chung" (dùng cho cả hai thứ tiếng: điện thoại, email, mã số thuế…) và phần "vi"/"en".',
    inputSchema: { type: 'object', properties: {} },
    run: async () => {
      const cur = companyCurrent(await loadCompany());
      return {
        o: COMPANY_FIELDS.map((f) => ({ key: f.key, label: f.label, nhom: f.shared ? 'chung' : 'vi/en', ...(f.hint && { hint: f.hint }) })),
        gia_tri: { chung: cur.all, vi: cur.vi, en: cur.en },
      };
    },
  },
  {
    name: 'sua_cong_ty', title: 'Sửa thông tin công ty',
    description: 'Sửa các ô thông tin công ty; chỉ cần gửi ô muốn đổi, ô khác giữ nguyên. Ô nhóm "chung" gửi trong chung, ô còn lại trong vi/en.',
    inputSchema: {
      type: 'object',
      properties: {
        chung: { type: 'object', additionalProperties: { type: 'string' } },
        vi: { type: 'object', additionalProperties: { type: 'string' } },
        en: { type: 'object', additionalProperties: { type: 'string' } },
        chi_kiem_tra: CHECK,
      },
    },
    run: async (a, actor) => {
      const saved = await loadCompany();
      const cur = companyCurrent(saved);
      const next: CompanyAll = { all: { ...cur.all }, vi: { ...cur.vi }, en: { ...cur.en } };
      const errors: string[] = [];
      const changes: string[] = [];
      for (const [group, part] of [['chung', 'all'], ['vi', 'vi'], ['en', 'en']] as const) {
        for (const [k, v] of Object.entries((a[group] ?? {}) as Record<string, unknown>)) {
          const fd = COMPANY_FIELDS.find((f) => f.key === k);
          if (!fd) { errors.push(`Không có ô "${k}".`); continue; }
          if (!!fd.shared !== (part === 'all')) { errors.push(`Ô "${k}" thuộc nhóm ${fd.shared ? 'chung' : 'vi/en'}.`); continue; }
          const val = String(v ?? '').trim();
          if (next[part][k] !== val) changes.push(`${fd.label}${part === 'all' ? '' : ` (${part})`}: "${next[part][k]}" → "${val}"`);
          next[part][k] = val;
        }
      }
      const err = checkCompany(next);
      if (err) errors.push(err);
      if (errors.length) refuse(['Chưa lưu:', ...errors]);
      if (!changes.length) return 'Không có gì thay đổi, chưa lưu.';
      if (a.chi_kiem_tra) return ['Hợp lệ (chưa lưu). Sẽ thay đổi:', ...changes.map((c) => `- ${c}`)].join('\n');
      await writeCompany(saved, next, actor);
      return ['Đã lưu thông tin công ty:', ...changes.map((c) => `- ${c}`), 'Bản trước đã vào lịch sử (khôi phục được).'].join('\n');
    },
  },
  {
    name: 'danh_sach_bai', title: 'Danh sách bài tin tức', readOnly: true,
    description: 'Liệt kê bài tin tức (mới nhất trước). Bản tiếng Việt và tiếng Anh của cùng một bài dùng chung slug.',
    inputSchema: { type: 'object', properties: { ngon_ngu: LANG, trang_thai: { type: 'string', enum: ['published', 'draft'] }, tim: { type: 'string', description: 'Tìm trong tiêu đề hoặc slug.' } } },
    run: async (a) => {
      const where: string[] = [];
      const args: unknown[] = [];
      if (a.ngon_ngu) where.push(`lang = $${args.push(a.ngon_ngu)}`);
      if (a.trang_thai) where.push(`status = $${args.push(a.trang_thai)}`);
      if (a.tim) where.push(`(title ILIKE $${args.push(`%${a.tim}%`)} OR slug ILIKE $${args.length})`);
      const { rows } = await withDb((db) =>
        db.query(`SELECT id, slug, lang, title, category, status, published_on FROM posts ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY published_on DESC, slug, lang LIMIT 100`, args),
      );
      return { bai: rows, chuyen_muc: CATEGORIES.map((c) => `${c.value}: ${c.label}`) };
    },
  },
  {
    name: 'xem_bai', title: 'Xem bài tin tức', readOnly: true,
    description: 'Xem đầy đủ một bài (nội dung body viết bằng Markdown).',
    inputSchema: { type: 'object', required: ['id'], properties: { id: { type: 'integer' } } },
    run: async (a) => (await loadPost(Number(a.id))) ?? refuse(`Không có bài ${a.id}.`),
  },
  {
    name: 'luu_bai', title: 'Viết hoặc sửa bài tin tức',
    description: 'Không có id: tạo bài mới, luôn là bản nháp (đăng bằng dang_bai nếu được phép, không thì người duyệt đăng trong admin). Có id: sửa bài đó, chỉ gửi ô muốn đổi, giữ nguyên trạng thái đăng/nháp. Bản dịch: tạo bài cùng slug với ngôn ngữ kia. Body viết Markdown.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'integer' }, lang: LANG,
        slug: { type: 'string', description: 'Để trống thì tạo từ tiêu đề.' },
        title: { type: 'string' }, description: { type: 'string', description: 'Mô tả ngắn 1–2 câu (hiện ở danh sách và Google).' },
        category: { type: 'string', enum: CATEGORIES.map((c) => c.value) },
        author: { type: 'string' }, image: { type: 'string', description: 'Ảnh đại diện: đường dẫn trong danh_sach_anh.' },
        body: { type: 'string' }, published_on: { type: 'string', description: 'YYYY-MM-DD' },
        chi_kiem_tra: CHECK,
      },
    },
    run: async (a, actor) => {
      const keys = ['slug', 'lang', 'title', 'description', 'category', 'author', 'image', 'body', 'published_on'] as const;
      const pick = Object.fromEntries(keys.filter((k) => a[k] !== undefined).map((k) => [k, String(a[k])]));
      const before = a.id ? (await loadPost(Number(a.id))) ?? refuse(`Không có bài ${a.id}.`) : null;
      const lang = (pick.lang ?? before?.lang ?? 'vi') === 'en' ? 'en' : 'vi';
      const next: Post = before
        ? { ...before, ...pick, lang, status: before.status }
        : { slug: '', title: '', description: '', category: '', image: '', body: '', published_on: '', ...pick, lang, author: pick.author || DEFAULT_AUTHOR[lang], status: 'draft' };
      delete next.id;
      const errors = checkPost(next);
      if (errors.length) refuse(['Chưa lưu:', ...errors]);
      const where = `${next.lang === 'en' ? '/en/news/' : '/tin-tuc/'}${next.slug}`;
      if (a.chi_kiem_tra) return `Hợp lệ (chưa lưu). ${before ? `Sẽ sửa bài ${before.id}` : 'Sẽ tạo bài nháp mới'}: "${next.title}" (${next.lang}), đường dẫn ${where}.`;
      const r = await savePost(before, next, actor);
      if ('error' in r) refuse(r.error);
      const id = (r as { id: number }).id;
      return before
        ? `Đã sửa bài ${id} "${next.title}" (${next.status === 'published' ? 'đang đăng' : 'nháp'}). Bản trước đã vào lịch sử. Sửa trong admin: /admin/tin-tuc/${id}`
        : `Đã tạo bài nháp ${id} "${next.title}". Người duyệt xem và đăng tại /admin/tin-tuc/${id}`;
    },
  },
  {
    name: 'dang_bai', title: 'Đăng bài / chuyển về nháp',
    description: 'Đăng một bài lên website (trang_thai=published) hoặc gỡ xuống thành nháp (draft). Chỉ dùng khi người dùng nói rõ muốn đăng/gỡ bài đó. Bài phải đủ tiêu đề, mô tả, chuyên mục, ảnh đại diện. Trạng thái trước được giữ vào lịch sử.',
    inputSchema: { type: 'object', required: ['id'], properties: { id: { type: 'integer' }, trang_thai: { type: 'string', enum: ['published', 'draft'], description: 'Mặc định published.' } } },
    run: async (a, actor) => {
      const before = (await loadPost(Number(a.id))) ?? refuse(`Không có bài ${a.id}.`);
      const status = a.trang_thai === 'draft' ? 'draft' : 'published';
      const url = `${before.lang === 'en' ? '/en/news/' : '/tin-tuc/'}${before.slug}`;
      if (before.status === status) return status === 'published' ? `Bài ${before.id} đã đăng sẵn: ${url}` : `Bài ${before.id} đang là nháp sẵn.`;
      const next: Post = { ...before, status };
      delete next.id;
      const errors = checkPost(next);
      if (errors.length) refuse([`Chưa ${status === 'published' ? 'đăng' : 'gỡ'} bài ${before.id}:`, ...errors]);
      const r = await savePost(before, next, actor);
      if ('error' in r) refuse(r.error);
      return status === 'published'
        ? `Đã đăng bài ${before.id} "${before.title}". Bài hiện ở ${url} sau khoảng 1 phút. Gỡ xuống: dang_bai với trang_thai=draft.`
        : `Đã chuyển bài ${before.id} "${before.title}" về nháp; bài không còn hiện trên website sau khoảng 1 phút.`;
    },
  },
  {
    name: 'danh_sach_anh', title: 'Ảnh trong thư viện', readOnly: true,
    description: 'Ảnh đã tải lên Thư viện ảnh (đường dẫn /media/…). Ảnh có sẵn của website (/images/…) thấy trong nội dung các trang.',
    inputSchema: { type: 'object', properties: { tim: { type: 'string' } } },
    run: async (a) =>
      (await withDb((db) =>
        db.query(`SELECT id, path, filename, alt_vi, alt_en, created_at FROM media WHERE $1 = '' OR filename ILIKE $2 OR alt_vi ILIKE $2 ORDER BY created_at DESC LIMIT 200`, [a.tim ?? '', `%${a.tim ?? ''}%`]),
      )).rows,
  },
  {
    name: 'lich_su', title: 'Lịch sử lưu', readOnly: true,
    description: 'Các lần lưu gần đây (mỗi dòng là nội dung ngay TRƯỚC lần lưu đó) của một trang, thông tin công ty, hoặc một bài. Dùng ma_ban để khôi phục.',
    inputSchema: {
      type: 'object', required: ['loai'],
      properties: { loai: { type: 'string', enum: ['trang', 'cong_ty', 'bai'] }, trang: { type: 'string', enum: PAGES.map((p) => p.slug) }, id: { type: 'integer', description: 'Mã bài, khi loai=bai.' } },
    },
    run: async (a) => {
      const rows =
        a.loai === 'bai' ? (await postHistory(Number(a.id))).map((h) => ({ ma_ban: String(h.id), luc: fmtTime(h.created_at), nguoi: h.who, tieu_de: h.title, trang_thai: h.status }))
        : (await contentHistory(a.loai === 'cong_ty' ? 'content:company:vi' : `content:${findPage(a.trang).key}:vi`)).map((h) => ({ ma_ban: h.at, luc: fmtTime(h.created_at), nguoi: h.who }));
      return rows.length ? rows : 'Chưa có lần lưu nào.';
    },
  },
  {
    name: 'khoi_phuc', title: 'Khôi phục bản cũ',
    description: 'Đưa nội dung về bản ma_ban (lấy từ lich_su). Nội dung hiện tại được giữ vào lịch sử nên vẫn quay lại được. Chỉ làm khi người dùng yêu cầu.',
    inputSchema: {
      type: 'object', required: ['loai', 'ma_ban'],
      properties: { loai: { type: 'string', enum: ['trang', 'cong_ty', 'bai'] }, trang: { type: 'string', enum: PAGES.map((p) => p.slug) }, id: { type: 'integer' }, ma_ban: { type: 'string' } },
    },
    run: async (a, actor) => {
      if (a.loai === 'bai') {
        const post = (await loadPost(Number(a.id))) ?? refuse(`Không có bài ${a.id}.`);
        const r = await restorePost(post, Number(a.ma_ban), actor);
        if ('error' in r) refuse(r.error);
        return `Đã khôi phục bài ${a.id} về bản trước lần lưu lúc ${fmtTime((r as { at: Date }).at)}.`;
      }
      const at = a.loai === 'cong_ty' ? await restoreCompany(String(a.ma_ban), actor) : await restorePage(findPage(a.trang), String(a.ma_ban), actor);
      if (!at) refuse('Không tìm thấy bản cần khôi phục; lấy ma_ban từ lich_su.');
      return `Đã khôi phục về bản trước lần lưu lúc ${fmtTime(at!)}.`;
    },
  },
];

// ───────────── JSON-RPC ─────────────
type Msg = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Args };

async function handle(m: Msg, actor: Actor): Promise<Item | null> {
  if (m === null || typeof m !== 'object' || typeof m.method !== 'string') return { jsonrpc: '2.0', id: m?.id ?? null, error: { code: -32600, message: 'Invalid Request' } };
  if (m.id === undefined || m.id === null) return null; // thông báo (notifications/initialized…): không cần trả lời
  const ok = (result: unknown) => ({ jsonrpc: '2.0', id: m.id, result });
  switch (m.method) {
    case 'initialize': {
      const want = m.params?.protocolVersion;
      return ok({
        protocolVersion: VERSIONS.includes(want) ? want : VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'namkinh-admin', title: 'Quản trị nội dung Nam Kinh Digital', version: '1.0.0' },
        instructions: INSTRUCTIONS,
      });
    }
    case 'ping':
      return ok({});
    case 'tools/list':
      return ok({
        tools: tools.filter((t) => allowed(t.name, actor)).map((t) => ({
          name: t.name, title: t.title, description: t.description, inputSchema: t.inputSchema,
          annotations: { title: t.title, readOnlyHint: !!t.readOnly, destructiveHint: !t.readOnly && t.name !== 'luu_bai', idempotentHint: !!t.readOnly, openWorldHint: false },
        })),
      });
    case 'tools/call': {
      const tool = tools.find((t) => t.name === m.params?.name); // dang_bai không quyền: tự báo lý do rõ ràng
      if (!tool) return { jsonrpc: '2.0', id: m.id, error: { code: -32602, message: `Unknown tool: ${m.params?.name}` } };
      if (!allowed(tool.name,actor) || (actor.role !== 'admin' && ['lich_su','khoi_phuc'].includes(tool.name) && m.params?.arguments?.loai !== 'bai'))
        return ok({content:[{type:'text',text:'Tài khoản không có quyền này.'}],isError:true});
      try {
        const r = await tool.run((m.params?.arguments ?? {}) as Args, actor);
        return ok({ content: [{ type: 'text', text: typeof r === 'string' ? r : JSON.stringify(r) }] });
      } catch (e) {
        if (e instanceof Refuse) return ok({ content: [{ type: 'text', text: e.message }], isError: true });
        console.error('MCP', tool.name, e);
        return ok({ content: [{ type: 'text', text: 'Lỗi máy chủ khi chạy công cụ, chưa lưu gì. Thử lại sau hoặc báo người quản trị.' }], isError: true });
      }
    }
    default:
      return { jsonrpc: '2.0', id: m.id, error: { code: -32601, message: `Method not found: ${m.method}` } };
  }
}

const HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' };
const reply = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(body === null ? null : JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } });

export async function mcpPost(request: Request, url: URL): Promise<Response> {
  // Chặn trang web lạ gọi vào từ trình duyệt (DNS rebinding); các ứng dụng AI không gửi Origin
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return reply({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Origin not allowed' } }, 403);
  const actor = await tokenActor(request.headers.get('authorization'), url.origin+'/api/mcp');
  if (!actor)
    return reply({ jsonrpc: '2.0', id: null, error: { code: -32001, message: 'Vui lòng đăng nhập lại qua OAuth.' } }, 401, { 'WWW-Authenticate': 'Bearer resource_metadata="'+url.origin+'/.well-known/oauth-protected-resource/api/mcp"' });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400);
  }
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map((m) => handle(m, actor)))).filter(Boolean);
    return out.length ? reply(out) : reply(null, 202);
  }
  const out = await handle(body as Msg, actor);
  return out ? reply(out) : reply(null, 202);
}

// Không mở luồng sự kiện riêng (máy chủ không chủ động gửi gì), không giữ phiên
export const mcpNotAllowed = () => new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
