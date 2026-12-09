// Khai báo bộ sưu tập bài viết Tin tức (file Markdown trong src/content/tin-tuc)
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Bài tiếng Anh nằm ở src/content/tin-tuc-en, đặt CÙNG TÊN FILE với bài tiếng Việt
// để nút chuyển ngôn ngữ dẫn đúng sang bản dịch.
const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  // Tạm dùng nhóm giải pháp làm chuyên mục (sẽ thay bằng chuyên mục tin tức riêng)
  category: z.enum(['so-hoa-di-san', 'co-so-du-lieu', 'trai-nghiem-360-3d', 'ban-sao-so', 'tri-tue-nhan-tao', 'noi-dung-van-hoa', 'du-lich-di-san']),
  author: z.string().default('Ban biên tập'),
  image: z.string().optional(),
});

const tinTuc = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tin-tuc' }),
  schema,
});

const tinTucEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tin-tuc-en' }),
  schema,
});

export const collections = { 'tin-tuc': tinTuc, 'tin-tuc-en': tinTucEn };
