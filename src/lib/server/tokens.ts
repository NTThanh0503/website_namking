// Khóa truy cập cho AI kết nối qua cổng MCP (/api/mcp). Khóa gốc chỉ hiện một lần lúc tạo; database chỉ giữ bản băm.
import { withDb } from './db';
import { sha256, type AdminUser } from './auth';
import type { Actor } from './admin';

const b64url = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

/** Tạo khóa mới cho một người quản trị; trả về khóa gốc (chỉ hiện lần này) */
export async function createToken(userId: number, name: string, canPublish = false) {
  const token = 'nk_' + b64url(crypto.getRandomValues(new Uint8Array(32)));
  await withDb(async (db) => db.query('INSERT INTO api_tokens (name, token_hash, user_id, can_publish) VALUES ($1, $2, $3, $4)', [name, await sha256(token), userId, canPublish]));
  return token;
}

export const revokeToken = (id: number) => withDb((db) => db.query('UPDATE api_tokens SET revoked_at = now() WHERE id = $1 AND revoked_at IS NULL', [id]));

/** Bật / tắt quyền đăng bài của một khóa */
export const setPublish = (id: number, on: boolean) =>
  withDb((db) => db.query('UPDATE api_tokens SET can_publish = $2 WHERE id = $1 AND revoked_at IS NULL', [id, on]));

export const listTokens = () =>
  withDb(async (db) =>
    (await db.query(
      `SELECT t.id, t.name, t.can_publish, t.created_at, t.last_used_at, t.revoked_at, u.display_name AS owner
       FROM api_tokens t JOIN users u ON u.id = t.user_id ORDER BY t.revoked_at IS NOT NULL, t.created_at DESC`,
    )).rows,
  );

/** Khóa còn hiệu lực + tài khoản còn hoạt động + là người quản trị → người thực hiện (kèm tên khóa để ghi lịch sử) */
export async function tokenActor(header: string | null): Promise<(AdminUser & Actor & { can_publish: boolean }) | null> {
  const token = header?.match(/^Bearer\s+(nk_[\w-]{20,})$/)?.[1];
  if (!token) return null;
  const hash = await sha256(token);
  return withDb(async (db) => {
    const { rows } = await db.query(
      `UPDATE api_tokens t SET last_used_at = now() FROM users u
       WHERE t.token_hash = $1 AND t.revoked_at IS NULL AND u.id = t.user_id AND u.active AND u.role = 'admin'
       RETURNING u.id, u.username, u.display_name, u.role, t.name AS via, t.can_publish`,
      [hash],
    );
    return rows[0] ?? null;
  });
}
