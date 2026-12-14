-- Chuyên mục bài viết cho menu Dịch vụ (/dich-vu/<chuyên mục>), 14/12/2026:
-- sản phẩm theo chiến lược sản phẩm 2027–2029 (Kể Miền Di Sản đã có sẵn; Dữ liệu gộp vào Quản trị & dữ liệu), Đội ngũ & hợp tác
ALTER TABLE posts DROP CONSTRAINT IF EXISTS posts_category_check;
ALTER TABLE posts ADD CONSTRAINT posts_category_check CHECK (category IN (
  'du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san', 'ke-mien-di-san',
  'diem-den-so', 'ket-noi-du-lich', 'trai-nghiem-thong-minh', 'quan-tri-bao-cao', 'doi-ngu-hop-tac'
));
