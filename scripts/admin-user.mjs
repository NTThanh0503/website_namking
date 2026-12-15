// Tạo tài khoản admin đầu tiên (hoặc đặt lại mật khẩu khi quên), chạy trên máy có quyền vào database.
// Chạy:  node scripts/admin-user.mjs <tên-đăng-nhập> "<Họ tên>"
// Mật khẩu được hỏi khi chạy (không ghi vào lịch sử lệnh). Tài khoản tạo ra có quyền Quản trị.
//
// Database ở máy chủ khác, máy này không nối tới được: thêm --sql. Script không kết nối database mà in ra một câu SQL
// (chỉ chứa bản băm của mật khẩu, không chứa mật khẩu) để dán vào pgAdmin trên máy chủ.
//   node scripts/admin-user.mjs --sql <tên-đăng-nhập> "<Họ tên>"
import { createInterface } from 'node:readline/promises';
import pg from 'pg';
import { databaseUrl } from './db-env.mjs';

const args = process.argv.slice(2);
const sqlOnly = args.includes('--sql');
const [username, displayName] = args.filter((a) => a !== '--sql');
if (!username || !/^[a-z0-9._-]{3,32}$/.test(username)) {
  console.error('Cách dùng: node scripts/admin-user.mjs [--sql] <tên-đăng-nhập> "<Họ tên>"   (tên đăng nhập: chữ thường không dấu, số, . _ -)');
  process.exit(1);
}

// Hỏi mật khẩu, không hiện ký tự gõ ra màn hình
async function askPassword(q) {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  rl._writeToOutput = (s) => { if (s.includes(q)) rl.output.write(s); };
  const p = await rl.question(q);
  rl.close();
  process.stdout.write('\n');
  return p;
}
const password = process.env.ADMIN_PASSWORD ?? (await askPassword('Mật khẩu (ít nhất 10 ký tự): '));
if (password.length < 10) { console.error('Mật khẩu cần ít nhất 10 ký tự.'); process.exit(1); }
if (!process.env.ADMIN_PASSWORD && (await askPassword('Nhập lại mật khẩu: ')) !== password) {
  console.error('Hai lần nhập không khớp.');
  process.exit(1);
}

// Cùng dạng băm với src/lib/server/auth.ts
const ITER = 100_000;
const b64 = (b) => Buffer.from(b).toString('base64');
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITER }, key, 256);
const hash = `pbkdf2$${ITER}$${b64(salt)}$${b64(bits)}`;

if (sqlOnly) {
  const lit = (v) => `'${String(v).replace(/'/g, "''")}'`;
  console.log(`\n-- Dán vào pgAdmin (database của website) rồi chạy. Câu này chỉ có bản băm, không có mật khẩu.
INSERT INTO users (username, display_name, password_hash, role) VALUES (${lit(username)}, ${lit(displayName || username)}, ${lit(hash)}, 'admin')
  ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash, active = true, failed_logins = 0, locked_until = NULL;\n`);
  process.exit(0);
}

const db = new pg.Client({ connectionString: databaseUrl() });
await db.connect();
try {
  const r = await db.query(
    `INSERT INTO users (username, display_name, password_hash, role) VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash, active = true, failed_logins = 0, locked_until = NULL
     RETURNING (xmax = 0) AS created`,
    [username, displayName || username, hash],
  );
  console.log(r.rows[0].created ? `✓ Đã tạo tài khoản quản trị "${username}".` : `✓ Đã đặt lại mật khẩu cho "${username}".`);
} finally {
  await db.end();
}
