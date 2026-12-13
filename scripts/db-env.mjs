// Lấy chuỗi kết nối database cho các script chạy trên máy: biến môi trường DATABASE_URL, hoặc dòng DATABASE_URL trong .dev.vars
import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

export function databaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  if (existsSync('.dev.vars')) {
    const url = parseEnv(readFileSync('.dev.vars', 'utf8')).DATABASE_URL;
    if (url) return url;
  }
  console.error('Chưa có DATABASE_URL. Chép .dev.vars.example thành .dev.vars rồi điền chuỗi kết nối PostgreSQL.');
  process.exit(1);
}
