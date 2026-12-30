-- Tạo toàn bộ bảng cho database website (gộp db/migrations 0001–0006), chạy MỘT lần trên database trống.
-- Chạy khi đang kết nối vào database webnamkinh bằng tài khoản của website (để tài khoản đó sở hữu các bảng).
BEGIN;

-- ===== 0001_khoi_tao.sql
-- Cấu trúc database cho trang admin Nam Kinh Digital (PostgreSQL 15+).
--

-- Tài khoản quản trị. Mật khẩu lưu dạng băm PBKDF2-SHA256 (không lưu mật khẩu gốc).
CREATE TABLE users (
  id             serial PRIMARY KEY,
  username       text NOT NULL UNIQUE,
  display_name   text NOT NULL,
  password_hash  text NOT NULL,
  role           text NOT NULL DEFAULT 'editor' CHECK (role IN ('admin', 'editor')), -- admin: mọi quyền; editor: chỉ tin tức
  active         boolean NOT NULL DEFAULT true,
  failed_logins  integer NOT NULL DEFAULT 0,
  locked_until   timestamptz,           -- khóa tạm sau nhiều lần nhập sai mật khẩu
  last_login_at  timestamptz,
  created_at     timestamptz NOT NULL DEFAULT now()
);

-- Phiên đăng nhập. Trình duyệt giữ mã ngẫu nhiên trong cookie; database chỉ lưu bản băm của mã.
CREATE TABLE sessions (
  token_hash  text PRIMARY KEY,
  user_id     integer NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at  timestamptz NOT NULL DEFAULT now(),
  expires_at  timestamptz NOT NULL
);
CREATE INDEX sessions_user_idx ON sessions (user_id);

-- Bài Tin tức. Bản tiếng Việt và tiếng Anh của cùng một bài dùng chung slug.
CREATE TABLE posts (
  id            serial PRIMARY KEY,
  slug          text NOT NULL CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  lang          text NOT NULL CHECK (lang IN ('vi', 'en')),
  title         text NOT NULL,
  description   text NOT NULL,
  category      text NOT NULL CHECK (category IN ('du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san', 'ke-mien-di-san')),
  author        text NOT NULL DEFAULT 'Ban biên tập Nam Kinh Digital',
  image         text,
  body          text NOT NULL DEFAULT '',   -- nội dung Markdown
  status        text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_on  date NOT NULL DEFAULT current_date,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  updated_by    integer REFERENCES users (id) ON DELETE SET NULL,
  UNIQUE (slug, lang)
);
CREATE INDEX posts_list_idx ON posts (lang, status, published_on DESC);

-- Nội dung dạng khối: mỗi dòng ghi đè một phần dữ liệu trong src/data/site.ts (vd. key 'company', lang 'vi').
-- lang 'all' dùng cho dữ liệu chung hai thứ tiếng (vd. 'photos' có sẵn mô tả vi/en bên trong).
CREATE TABLE content (
  key         text NOT NULL,
  lang        text NOT NULL CHECK (lang IN ('vi', 'en', 'all')),
  data        jsonb NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  integer REFERENCES users (id) ON DELETE SET NULL,
  PRIMARY KEY (key, lang)
);

-- Ảnh đã tải lên (file nằm trên Cloudflare R2; bảng này giữ thông tin để chọn ảnh trong admin).
CREATE TABLE media (
  id          serial PRIMARY KEY,
  path        text NOT NULL UNIQUE,     -- đường dẫn công khai, vd. /media/2026/12/anh-dinh.webp
  filename    text NOT NULL,
  mime        text NOT NULL,
  size        integer NOT NULL,
  alt_vi      text NOT NULL DEFAULT '',
  alt_en      text NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now(),
  created_by  integer REFERENCES users (id) ON DELETE SET NULL
);

-- Lịch sử chỉnh sửa: lưu bản trước mỗi lần sửa hoặc xóa, để xem lại và khôi phục.
CREATE TABLE revisions (
  id          bigserial PRIMARY KEY,
  entity      text NOT NULL,            -- 'post' | 'content'
  entity_key  text NOT NULL,            -- vd. 'post:5-ly-do-nen-co-tour-360:vi' hoặc 'content:company:vi'
  action      text NOT NULL CHECK (action IN ('update', 'delete')),
  data        jsonb NOT NULL,           -- dữ liệu TRƯỚC khi sửa
  created_at  timestamptz NOT NULL DEFAULT now(),
  created_by  integer REFERENCES users (id) ON DELETE SET NULL
);
CREATE INDEX revisions_entity_idx ON revisions (entity_key, created_at DESC);

-- ===== 0002_ket_noi_ai.sql
-- Kết nối AI qua cổng MCP (/api/mcp): khóa truy cập riêng cho từng kết nối, và ghi lại lần lưu nào do AI làm.

-- Khóa truy cập: chỉ lưu bản băm SHA-256 (khóa gốc chỉ hiện một lần lúc tạo). Mỗi khóa gắn với một người quản trị,
-- AI sửa nội dung dưới tên người đó; thu hồi khóa hoặc khóa tài khoản là AI mất quyền ngay.
CREATE TABLE api_tokens (
  id            serial PRIMARY KEY,
  name          text NOT NULL,                 -- vd. "Claude trên máy anh Nam"
  token_hash    text NOT NULL UNIQUE,
  user_id       integer NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  last_used_at  timestamptz,
  revoked_at    timestamptz
);

-- Lần lưu qua AI: ghi tên khóa đã dùng (để trống = sửa tay trong trang admin)
ALTER TABLE revisions ADD COLUMN via text;

-- ===== 0003_quyen_dang_bai.sql
-- Quyền đăng bài theo từng khóa kết nối AI: mặc định tắt (AI chỉ viết nháp, người duyệt đăng trong admin)
ALTER TABLE api_tokens ADD COLUMN can_publish boolean NOT NULL DEFAULT false;

-- ===== 0004_chuyen_muc_dich_vu.sql
-- Chuyên mục bài viết cho menu Dịch vụ (/dich-vu/<chuyên mục>), 14/12/2026:
-- sản phẩm theo chiến lược sản phẩm 2027–2029 (Kể Miền Di Sản đã có sẵn; Dữ liệu gộp vào Quản trị & dữ liệu), Đội ngũ & hợp tác
ALTER TABLE posts DROP CONSTRAINT IF EXISTS posts_category_check;
ALTER TABLE posts ADD CONSTRAINT posts_category_check CHECK (category IN (
  'du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san', 'ke-mien-di-san',
  'diem-den-so', 'ket-noi-du-lich', 'trai-nghiem-thong-minh', 'quan-tri-bao-cao', 'doi-ngu-hop-tac'
));

-- ===== 0005_anh_trong_database.sql
-- Ảnh tải lên từ admin lưu ngay trong database (15/12/2026), không dùng Cloudflare R2.
ALTER TABLE media ADD COLUMN IF NOT EXISTS data bytea;

CREATE TABLE mcp_grants (
 id serial PRIMARY KEY,
 session_hash text NOT NULL REFERENCES sessions(token_hash) ON DELETE CASCADE,
 client_id text NOT NULL,
 redirect_uri text NOT NULL,
 resource text NOT NULL,
 challenge text NOT NULL,
 code_hash text UNIQUE,
 access_hash text UNIQUE,
 expires_at timestamptz NOT NULL
);
CREATE INDEX mcp_session ON mcp_grants(session_hash);

-- Ghi lại các bước đã chạy, để sau này node scripts/db-migrate.mjs chỉ chạy file mới (0007 trở đi)
CREATE TABLE schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());
INSERT INTO schema_migrations (name) VALUES
  ('0001_khoi_tao.sql'), ('0002_ket_noi_ai.sql'), ('0003_quyen_dang_bai.sql'), ('0004_chuyen_muc_dich_vu.sql'),
  ('0005_anh_trong_database.sql'), ('0006_mcp_oauth.sql');

COMMIT;
