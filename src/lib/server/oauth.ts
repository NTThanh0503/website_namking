import { sha256 } from './auth';
export const nonce = () => crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', '');
export const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
export const pkce = async (v: string) => (await sha256(v)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
export function validUri(s: string) {
  try {
    const u = new URL(s);
    return u.href === s && !u.username && !u.password && !s.includes('#') &&
      (u.protocol === 'https:' || (u.protocol === 'http:' && ['localhost','127.0.0.1','[::1]'].includes(u.hostname)));
  } catch { return false; }
}
// Public clients have no secret. Their immutable ID encodes their exact callback list.
export function matches(id: string, uri: string) {
  try {
    const list = JSON.parse(atob(id.replaceAll('-','+').replaceAll('_','/')));
    return Array.isArray(list) && list.includes(uri) && validUri(uri);
  } catch { return false; }
}
