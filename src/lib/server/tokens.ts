import { withDb } from './db';
import { sha256, type AdminUser } from './auth';

export async function tokenActor(header: string | null, resource: string) {
  const token = header?.match(/^Bearer +([a-f0-9]{64})$/i)?.[1];
  if (!token) return null;
  const hash = await sha256(token);
  return withDb(async db => {
    const { rows } = await db.query<AdminUser & {via:string}>(
      `SELECT u.id,u.username,u.display_name,u.role,'MCP' AS via
       FROM mcp_grants g JOIN sessions s ON s.token_hash=g.session_hash JOIN users u ON u.id=s.user_id
       WHERE g.access_hash=$1 AND g.resource=$2 AND u.active AND g.expires_at>now() AND s.expires_at>now()`, [hash,resource]);
    return rows[0] ?? null;
  });
}
