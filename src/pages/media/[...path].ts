// Phục vụ ảnh tải lên từ admin (lưu trong PostgreSQL, cột media.data): /media/2026/12/anh-dinh-ab12cd.webp
// Tên file có mã ngẫu nhiên, không bao giờ ghi đè, nên ảnh được lưu đệm lâu ở trình duyệt và ở Cloudflare:
// chỉ lần xem đầu tiên mới phải lấy từ máy chủ công ty.
import type { APIRoute } from 'astro';
import { withDb } from '../../lib/server/db';

export const prerender = false;

const NOT_FOUND = () => new Response('Không tìm thấy', { status: 404 });

export const GET: APIRoute = async ({ params, request, locals }) => {
  const key = params.path ?? '';
  if (!/^[\w\-/.]+$/.test(key) || key.includes('..')) return NOT_FOUND();

  // Bộ đệm của Cloudflare (không có khi chạy thử trên máy thì bỏ qua)
  const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
  const cacheKey = new Request(new URL(`/media/${key}`, request.url).toString());
  const hit = await cache?.match(cacheKey).catch(() => undefined);
  if (hit) return hit;

  const r = await withDb((db) => db.query('SELECT id, mime, data FROM media WHERE path = $1', [`/media/${key}`]));
  const row = r.rows[0] as { id: number; mime: string; data: Uint8Array | null } | undefined;
  if (!row?.data) return NOT_FOUND();

  const etag = `"m${row.id}"`;
  if (request.headers.get('if-none-match') === etag) return new Response(null, { status: 304, headers: { ETag: etag } });
  const res = new Response(row.data, {
    headers: {
      'Content-Type': row.mime,
      'Cache-Control': 'public, max-age=31536000, immutable',
      ETag: etag,
      'X-Content-Type-Options': 'nosniff',
    },
  });
  const ctx = (locals as { cfContext?: { waitUntil(p: Promise<unknown>): void } }).cfContext;
  if (cache) {
    const put = cache.put(cacheKey, res.clone()).catch(() => {});
    ctx ? ctx.waitUntil(put) : await put;
  }
  return res;
};
