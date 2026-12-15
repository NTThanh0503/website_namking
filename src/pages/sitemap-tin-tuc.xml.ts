// Sitemap bài viết Tin tức khi nội dung lấy từ database (CONTENT_SOURCE=db): đọc database mỗi lần tải nên có ngay bài mới.
// Khi CONTENT_SOURCE=files, bài viết đã nằm trong sitemap-index.xml nên file này để trống.
import type { APIRoute } from 'astro';
import { getPosts } from '../i18n/posts';

const SITE = 'https://namkinh.vn';

export const GET: APIRoute = async () => {
  const { contentFromDb } = await import('../lib/server/content');
  const urls: string[] = [];
  if (contentFromDb()) {
    for (const [lang, base] of [['vi', '/tin-tuc/'], ['en', '/en/news/']] as const) {
      for (const p of await getPosts(lang)) {
        const day = p.data.date instanceof Date ? p.data.date.toISOString().slice(0, 10) : String(p.data.date).slice(0, 10);
        urls.push(`<url><loc>${SITE}${base}${encodeURIComponent(p.id)}</loc><lastmod>${day}</lastmod></url>`);
      }
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
