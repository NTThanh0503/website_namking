// Phục vụ ảnh tải lên từ admin (lưu trên Cloudflare R2): /media/2026/12/anh-dinh-ab12cd.webp
import type { APIRoute } from 'astro';
import { cfEnv } from '../../lib/server/db';

export const prerender = false;

export const GET: APIRoute = async ({ params, request }) => {
  const key = params.path ?? '';
  if (!/^[\w\-/.]+$/.test(key) || key.includes('..')) return new Response('Không tìm thấy', { status: 404 });
  const obj = await cfEnv.MEDIA.get(key);
  if (!obj) return new Response('Không tìm thấy', { status: 404 });
  if (request.headers.get('if-none-match') === obj.httpEtag) return new Response(null, { status: 304 });
  return new Response(obj.body, {
    headers: {
      'Content-Type': obj.httpMetadata?.contentType ?? 'application/octet-stream',
      // Tên file có mã ngẫu nhiên, không bao giờ ghi đè: cho lưu lâu
      'Cache-Control': 'public, max-age=31536000, immutable',
      ETag: obj.httpEtag,
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
