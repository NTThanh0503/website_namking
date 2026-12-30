# Website chạy trên Cloudflare, trang quản trị dùng PostgreSQL

Cập nhật 15/12/2026, theo cấu hình đang chạy thật. Website chỉ chạy trên Cloudflare (Vercel đã xóa).
Hướng dẫn dùng trang quản trị cho người soạn nội dung: [huong-dan-trang-quan-tri.docx](huong-dan-trang-quan-tri.docx).

## 1. Website chạy thế nào

```
Người xem ──► Cloudflare Worker "website-namkinh" ──► Hyperdrive "namkinh-db" ──► Tunnel "namkinh-db" ──► PostgreSQL trên máy chủ công ty
              (namkinh.vn, www → 301 về namkinh.vn)                       (Workers VPC)            127.0.0.1:5432, database webnamkinh
```

| Phần | Chạy ở đâu |
|---|---|
| Trang công khai (/, /gioi-thieu, /tin-tuc…) | Worker dựng mỗi lần tải và đọc database (`CONTENT_SOURCE=db`), nên **sửa trong admin là hiện ngay**, không cần build lại |
| Trang quản trị `https://namkinh.vn/admin` | Worker, đọc/ghi PostgreSQL qua Hyperdrive. Tài khoản nằm trong bảng `users` |
| Ảnh tải lên (`/media/...`) | Trong PostgreSQL (bảng `media`, cột `data`). Không dùng R2. Lưu đệm ở Cloudflare và trình duyệt |
| Ảnh có sẵn của website (`/images/...`) | Trong code (`public/images/`), lên GitHub cùng code |
| Mật khẩu database | Chỉ nằm trong cấu hình Hyperdrive trên Cloudflare, **không** nằm trong code |

Hyperdrive lưu đệm câu đọc khoảng 60 giây: sửa trong admin có thể mất tới 1 phút mới thấy ở trang công khai.
Nếu database tạm mất kết nối, trang công khai tự dùng nội dung trong code (không báo lỗi); riêng `/admin` báo lỗi cho tới khi kết nối lại.

## 2. Các thành phần trên Cloudflare (tài khoản công ty)

| Thành phần | Giá trị |
|---|---|
| Worker | `website-namkinh`, tên miền `namkinh.vn` , `www.namkinh.vn` và `superadmin.namkinh.vn` (Custom Domains) |
| Tự cập nhật từ GitHub | Worker → Settings → Build: kho `NTThanh0503/website_namking`, nhánh `main`, build command để trống, deploy command `npx cf deploy`, biến build `CONTENT_SOURCE=db` |
| Hyperdrive | `namkinh-db`, mã ghi trong `cloudflare.config.ts` |
| Tunnel | `namkinh-db` (Zero Trust → Networks → Tunnels), dịch vụ `cloudflared-namkinh` trên máy chủ database. **Không gỡ** dịch vụ `Cloudflared` có sẵn trên máy chủ: nó phục vụ tên miền khác |
| KV | `website-namkinh-session` (bộ chuyển đổi Astro cần, code không dùng) |
| Quy tắc tên miền | Rules → Redirect Rules: `www` → `namkinh.vn` (301). SSL/TLS → Always Use HTTPS: bật |
| DNS email | MX `smtp.google.com`, SPF, DKIM, DMARC, google-site-verification: **không sửa** |

Mỗi lần push lên `main`, Cloudflare tự build và cập nhật website sau khoảng 1–2 phút (xem ở Worker → Deployments).
Không dùng `wrangler deploy`: bản build của `@astrojs/cloudflare` 15 chỉ deploy được bằng công cụ `cf`.

| Lệnh (trên máy làm việc) | Làm gì |
|---|---|
| `npm run deploy:check` | Build và kiểm tra, **không tải lên** |
| `npx cf auth login` rồi `npm run deploy` | Tải lên thủ công (bình thường không cần, đã tự cập nhật từ GitHub) |

## 3. Máy chủ PostgreSQL

- PostgreSQL 18, dịch vụ `postgresql-x64-18`, database `webnamkinh`, tài khoản riêng của website `webnamkinh_app`.
- Bật `ssl = on` trong `postgresql.conf` (Hyperdrive bắt buộc SSL), dùng chứng chỉ tự ký đặt trong thư mục data.
- Không mở cổng 5432 ra Internet: Cloudflare vào qua Tunnel.

### Cập nhật cấu trúc database

Cấu trúc database **không** tự cập nhật khi push. Có file mới trong `db/migrations` thì chạy nội dung file đó trong pgAdmin
(database `webnamkinh`) **trước** khi push code dùng tới nó. Từ máy có quyền vào database cũng có thể chạy `node scripts/db-migrate.mjs`
(đọc `DATABASE_URL` từ biến môi trường hoặc `.dev.vars`).

### Tạo tài khoản quản trị hoặc đổi mật khẩu

Trên máy làm việc, in câu lệnh SQL (không cần kết nối database), rồi chạy câu lệnh đó trong pgAdmin:
```powershell
node scripts/admin-user.mjs --sql <tên đăng nhập> "<Họ tên>"
```
Chạy lại với tên đăng nhập đã có là đổi mật khẩu.

## 4. Kiểm tra sau mỗi thay đổi lớn

- `/` , `/tin-tuc`, một bài viết, một đường dẫn cũ (vd. `/giai-phap/diem-den-so` phải chuyển 301), `https://www.namkinh.vn` chuyển về `namkinh.vn`.
- Đăng nhập `https://superadmin.namkinh.vn`, sửa một dòng thông tin công ty, mở lại trang Liên hệ sau khoảng 1 phút: thấy nội dung mới.
- Tải một ảnh trong admin, mở ảnh qua `/media/...`.
- `/sitemap-index.xml` và `/sitemap-tin-tuc.xml`.

## 5. Sao lưu

Database là nơi duy nhất giữ nội dung sửa trong admin, kể cả ảnh tải lên. Đặt lịch sao lưu hằng ngày trên máy chủ (Task Scheduler):
```powershell
pg_dump -U postgres -h localhost -Fc -f "D:\backup\webnamkinh-$(Get-Date -Format yyyyMMdd).dump" webnamkinh
```

## 6. Quay lại khi có sự cố

- Bản code mới bị lỗi: Worker → Deployments → chọn bản trước → Rollback (vài giây), rồi sửa code và push lại.
- Database hỏng: khôi phục bản sao lưu bằng `pg_restore -U postgres -d webnamkinh --clean <file>.dump`.

## CMS và MCP
Dùng Custom Domain của Worker cho `superadmin.namkinh.vn`. Không thêm CNAME thủ công.
URL MCP là `https://superadmin.namkinh.vn/api/mcp`. Đăng nhập lại trên tên miền mới.
Sau triển khai, kiểm tra `/admin`, `/admin/dang-nhap` và `/api/mcp` trên tên miền công khai đều trả 404.
