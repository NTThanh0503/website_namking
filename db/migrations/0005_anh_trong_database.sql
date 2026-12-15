-- Ảnh tải lên từ admin lưu ngay trong database (15/12/2026), không dùng Cloudflare R2.
-- Ảnh đã được trình duyệt thu nhỏ (cạnh dài tối đa 2000px, WebP) nên mỗi ảnh chỉ vài trăm KB.
ALTER TABLE media ADD COLUMN IF NOT EXISTS data bytea;
