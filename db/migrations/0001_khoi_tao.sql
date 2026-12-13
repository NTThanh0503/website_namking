-- Cấu trúc database cho trang admin Nam Kinh Digital (PostgreSQL 15+).
-- Chạy bằng: node scripts/db-migrate.mjs  (tự ghi lại file đã chạy trong bảng schema_migrations)
--
-- Database nên tạo với bộ sắp xếp ICU để chuyển giữa Windows và Linux không lỗi, ví dụ:
--   CREATE DATABASE namkinh ENCODING 'UTF8' LOCALE_PROVIDER icu ICU_LOCALE 'vi-VN' TEMPLATE template0;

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
