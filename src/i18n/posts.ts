// Lấy danh sách bài viết Tin tức theo ngôn ngữ (mới nhất trước).
// Nguồn: file Markdown trong src/content (mặc định), hoặc database khi CONTENT_SOURCE=db.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './index';
import { serviceTopics as viTopics } from '../data/site';
import { serviceTopics as enTopics } from '../data/site.en';

/** Bài từ database có thêm html (nội dung đã dựng); bài Markdown thì dựng bằng render() của Astro */
export type DbPost = import('../lib/server/content').DbPost;
export type Post = CollectionEntry<'tin-tuc'> | CollectionEntry<'tin-tuc-en'> | DbPost;
export const isDbPost = (p: Post): p is DbPost => 'html' in p;

/** Tên và đường dẫn của chuyên mục bài viết (nhóm giải pháp, hoặc kênh Kể Miền Di Sản) */
export function postCategory(slug: string, lang: Lang, services: { slug: string; name: string }[]) {
  // Mục con của menu Dịch vụ (kể cả Kể Miền Di Sản)
  const topic = (lang === 'en' ? enTopics : viTopics).find((x) => x.slug === slug);
  if (topic) return { name: topic.short, href: `/dich-vu/${slug}` };
  const s = services.find((x) => x.slug === slug);
  return { name: s?.name ?? '', href: `/giai-phap/${slug}` };
}

/** Thời gian đọc ước tính theo độ dài thật của bài: khoảng 200 chữ mỗi phút, làm tròn lên */
export function readingMinutes(body = '') {
  return Math.max(1, Math.ceil(body.split(/\s+/).filter(Boolean).length / 200));
}

export async function getPosts(lang: Lang): Promise<Post[]> {
  const { contentFromDb, loadPosts, markDbDown } = await import('../lib/server/content');
  if (contentFromDb()) {
    try {
      return await loadPosts(lang);
    } catch (e) {
      // Database tạm không vào được: dùng bài Markdown trong code để website không báo lỗi
      markDbDown(e);
    }
  }
  const posts: Post[] = lang === 'en' ? await getCollection('tin-tuc-en') : await getCollection('tin-tuc');
  return posts.sort((a, b) => +b.data.date - +a.data.date);
}
