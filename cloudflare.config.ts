// Cấu hình Cloudflare Workers cho website Nam Kinh Digital (12/2026; không còn dùng Vercel).
// - Trang công khai: dựng sẵn thành file tĩnh (dist/client), Cloudflare phục vụ thẳng.
// - Trang /admin và /media: chạy trên máy chủ Worker, đọc/ghi PostgreSQL qua Hyperdrive (ảnh tải lên cũng nằm trong PostgreSQL).
//
// Chạy thử trên máy:  npm run dev  (cần PostgreSQL và file .dev.vars, xem .dev.vars.example)
import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { bindings, defineConfig } from '@cloudflare/config/public';

// Biến chạy thử trên máy: .dev.vars (không đưa lên GitHub), ưu tiên biến môi trường nếu có
const local = existsSync('.dev.vars') ? parseEnv(readFileSync('.dev.vars', 'utf8')) : {};
const DATABASE_URL = process.env.DATABASE_URL ?? local.DATABASE_URL;
const CONTENT_SOURCE = process.env.CONTENT_SOURCE ?? local.CONTENT_SOURCE ?? 'files';

export default defineConfig(() => ({
  worker: {
    name: 'website-namkinh',
    domains: ['namkinh.vn', 'www.namkinh.vn', 'superadmin.namkinh.vn'],
    compatibilityDate: '2026-12-01',
    // pg (thư viện PostgreSQL) cần các module Node.js
    compatibilityFlags: ['nodejs_compat'],
    assets: {
      // /gioi-thieu phục vụ gioi-thieu.html; /gioi-thieu/ và /gioi-thieu.html chuyển về /gioi-thieu
      htmlHandling: 'auto-trailing-slash',
      // Đường dẫn không tồn tại: trang 404.html với mã 404
      notFoundHandling: '404-page',
    },
    env: {
      // Kết nối PostgreSQL. Trên Cloudflare: Hyperdrive "namkinh-db" (15/12/2026) đi qua Workers VPC và tunnel "namkinh-db"
      // tới database webnamkinh trên máy chủ công ty; tài khoản, mật khẩu nằm trong Hyperdrive, không nằm trong code.
      // Trên máy: dùng chuỗi kết nối DATABASE_URL trong .dev.vars.
      HYPERDRIVE: bindings.hyperdrive({
        id: 'c6947acee5ce40ccb4f366895e7143c9',
        dev: { connectionString: DATABASE_URL ?? 'postgres://namkinh:namkinh@localhost:5432/namkinh' },
      }),
      // Kho KV cho session của Astro (bộ chuyển đổi tự đòi; code không dùng). Gắn kho đã tạo để lần deploy sau không tạo trùng.
      SESSION: bindings.kv({ id: '7f72ca32dc6049d8b82ca90ba1e6ebf7' }),
      // Nguồn nội dung trang công khai: 'files' (code, như hiện tại) hoặc 'db' (database)
      CONTENT_SOURCE: bindings.text(CONTENT_SOURCE),
    },
  },
}));
