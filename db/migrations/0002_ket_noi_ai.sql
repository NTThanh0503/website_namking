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
