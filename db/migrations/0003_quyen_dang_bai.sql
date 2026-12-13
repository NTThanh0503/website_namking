-- Quyền đăng bài theo từng khóa kết nối AI: mặc định tắt (AI chỉ viết nháp, người duyệt đăng trong admin)
ALTER TABLE api_tokens ADD COLUMN can_publish boolean NOT NULL DEFAULT false;
