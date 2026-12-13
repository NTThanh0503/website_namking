// Đăng nhập trang admin: mật khẩu băm PBKDF2-SHA256, phiên đăng nhập lưu bản băm của mã trong cookie.
import type { AstroCookies } from 'astro';
import type pg from 'pg';
import { withDb } from './db';

export type Role = 'admin' | 'editor';
export type AdminUser = { id: number; username: string; display_name: string; role: Role };

const COOKIE = 'nk_admin';
const SESSION_HOURS = 8;
const MAX_FAILS = 5;          // sai 5 lần liên tiếp thì khóa tạm
const LOCK_MINUTES = 15;
const ITERATIONS = 100_000;   // mức tối đa Cloudflare Workers cho phép với PBKDF2

const enc = new TextEncoder();
const b64 = (buf: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function pbkdf2(password: string, salt: Uint8Array, iterations: number) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256);
}

/** Dạng lưu: pbkdf2$<số vòng>$<muối base64>$<băm base64> (scripts/admin-user.mjs tạo cùng dạng) */
export async function hashPassword(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `pbkdf2$${ITERATIONS}$${b64(salt)}$${b64(await pbkdf2(password, salt, ITERATIONS))}`;
}

async function verifyPassword(password: string, stored: string) {
  const [kind, iter, salt, hash] = stored.split('$');
  if (kind !== 'pbkdf2') return false;
  const got = new Uint8Array(await pbkdf2(password, unb64(salt), Number(iter)));
  const want = unb64(hash);
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < got.length; i++) diff |= got[i] ^ want[i]; // so sánh không lộ thời gian
  return diff === 0;
}

export async function sha256(s: string) {
  return b64(await crypto.subtle.digest('SHA-256', enc.encode(s)));
}

export const passwordRule = 'Mật khẩu cần ít nhất 10 ký tự.';
export const passwordOk = (p: string) => p.length >= 10;

export type LoginResult = { ok: true } | { ok: false; message: string };

export async function login(cookies: AstroCookies, secure: boolean, username: string, password: string): Promise<LoginResult> {
  const fail = { ok: false as const, message: 'Tên đăng nhập hoặc mật khẩu không đúng.' };
  return withDb(async (db) => {
    const { rows } = await db.query(
      'SELECT id, password_hash, active, failed_logins, locked_until FROM users WHERE username = $1',
      [username.trim().toLowerCase()],
    );
    const u = rows[0];
    if (!u || !u.active) {
      await pbkdf2(password, new Uint8Array(16), ITERATIONS); // tốn thời gian như thật, không lộ tài khoản có tồn tại
      return fail;
    }
    if (u.locked_until && new Date(u.locked_until) > new Date()) {
      return { ok: false, message: `Tài khoản tạm khóa do nhập sai nhiều lần. Thử lại sau ${LOCK_MINUTES} phút.` };
    }
    if (!(await verifyPassword(password, u.password_hash))) {
      const fails = u.failed_logins + 1;
      // Đủ số lần sai: khóa tạm và đếm lại từ đầu
      await db.query(
        `UPDATE users SET failed_logins = CASE WHEN $2 >= ${MAX_FAILS} THEN 0 ELSE $2 END,
           locked_until = CASE WHEN $2 >= ${MAX_FAILS} THEN now() + interval '${LOCK_MINUTES} minutes' END
         WHERE id = $1`,
        [u.id, fails],
      );
      return fail;
    }
    await db.query('UPDATE users SET failed_logins = 0, locked_until = NULL, last_login_at = now() WHERE id = $1', [u.id]);
    await startSession(db, cookies, secure, u.id);
    return { ok: true };
  });
}

async function startSession(db: pg.Client, cookies: AstroCookies, secure: boolean, userId: number) {
  const token = b64(crypto.getRandomValues(new Uint8Array(32)));
  await db.query('DELETE FROM sessions WHERE expires_at < now()');
  await db.query(
    `INSERT INTO sessions (token_hash, user_id, expires_at) VALUES ($1, $2, now() + interval '${SESSION_HOURS} hours')`,
    [await sha256(token), userId],
  );
  cookies.set(COOKIE, token, { path: '/', httpOnly: true, secure, sameSite: 'lax', maxAge: SESSION_HOURS * 3600 });
}

export async function currentUser(cookies: AstroCookies): Promise<AdminUser | null> {
  const token = cookies.get(COOKIE)?.value;
  if (!token) return null;
  const hash = await sha256(token);
  return withDb(async (db) => {
    const { rows } = await db.query(
      `SELECT u.id, u.username, u.display_name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > now() AND u.active`,
      [hash],
    );
    return (rows[0] as AdminUser) ?? null;
  });
}

export async function logout(cookies: AstroCookies) {
  const token = cookies.get(COOKIE)?.value;
  if (token) {
    const hash = await sha256(token);
    await withDb((db) => db.query('DELETE FROM sessions WHERE token_hash = $1', [hash]));
  }
  cookies.delete(COOKIE, { path: '/' });
}

/** Đăng xuất mọi thiết bị của một người (khi đổi mật khẩu, khóa tài khoản) */
export function endAllSessions(db: pg.Client, userId: number) {
  return db.query('DELETE FROM sessions WHERE user_id = $1', [userId]);
}
