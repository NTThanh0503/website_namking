// Tạo/cập nhật cấu trúc bảng: chạy lần lượt các file db/migrations/*.sql chưa chạy.
// Chạy:  node scripts/db-migrate.mjs   (đọc DATABASE_URL trong .dev.vars hoặc biến môi trường)
import { readdirSync, readFileSync } from 'node:fs';
import pg from 'pg';
import { databaseUrl } from './db-env.mjs';

const db = new pg.Client({ connectionString: databaseUrl() });
await db.connect();
try {
  await db.query(`CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
  const done = new Set((await db.query('SELECT name FROM schema_migrations')).rows.map((r) => r.name));
  const files = readdirSync('db/migrations').filter((f) => f.endsWith('.sql')).sort();
  let n = 0;
  for (const file of files) {
    if (done.has(file)) continue;
    await db.query('BEGIN');
    try {
      await db.query(readFileSync(`db/migrations/${file}`, 'utf8'));
      await db.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
      await db.query('COMMIT');
      console.log(`✓ ${file}`);
      n++;
    } catch (e) {
      await db.query('ROLLBACK');
      console.error(`✗ ${file}: ${e.message}`);
      process.exitCode = 1;
      break;
    }
  }
  if (!n && !process.exitCode) console.log('Database đã ở phiên bản mới nhất.');
} finally {
  await db.end();
}
