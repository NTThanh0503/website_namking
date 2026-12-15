# Đưa website lên Cloudflare, trang quản trị dùng PostgreSQL

Soạn ngày 15/12/2026. Thay cho Vercel: từ nay website chỉ chạy trên Cloudflare Workers (`vercel.json` đã bỏ).
Chuyển tên miền `namkinh.vn`: xem [chuyen-ten-mien-sang-cloudflare.md](chuyen-ten-mien-sang-cloudflare.md) (bước A1–A7).

> **Thứ tự quan trọng.** Vercel vẫn tự build mỗi lần push lên nhánh `main`, và bản code này không còn chạy được trên Vercel.
> Chỉ đưa code này vào `main` **sau** bước A5 (tên miền đã trỏ về Cloudflare), hoặc tắt tự build trước:
> Vercel → project `website-namking` → Settings → Git → Disconnect. Trước đó deploy lên Cloudflare từ máy (mục 4) để kiểm tra ở `*.workers.dev`.

## 1. Website chạy thế nào

```
Người xem ──► Cloudflare Worker "website-namkinh" ──► Hyperdrive ──► (Cloudflare Tunnel) ──► PostgreSQL trên máy chủ công ty
                    trang công khai, /admin, /media, /api/mcp
```

| Phần | Chạy ở đâu |
|---|---|
| Trang công khai (/, /gioi-thieu, /tin-tuc…) | `CONTENT_SOURCE=db`: Worker dựng mỗi lần tải, đọc database, nên **sửa trong admin là hiện ngay**, không cần build lại. `CONTENT_SOURCE=files`: dựng sẵn lúc build từ nội dung trong code (như cũ). |
| Trang quản trị `/admin` | Worker, đọc/ghi PostgreSQL qua Hyperdrive. Đăng nhập bằng tài khoản trong bảng `users`. |
| Ảnh tải lên (`/media/...`) | Trong PostgreSQL (bảng `media`, cột `data`). Không dùng R2. Ảnh được lưu đệm ở Cloudflare và trình duyệt, chỉ lần xem đầu mới lấy từ máy chủ công ty |
| Ảnh có sẵn của website (`/images/...`) | Trong code (`public/images/`), lên GitHub cùng code |
| Mật khẩu database | Chỉ nằm trong cấu hình Hyperdrive trên Cloudflare, **không** nằm trong code |

Hyperdrive giữ sẵn kết nối tới PostgreSQL và lưu đệm câu đọc khoảng 60 giây, nên trang vẫn nhanh dù máy chủ database ở Việt Nam.
Nếu database tạm mất kết nối, trang công khai tự dùng nội dung trong code (không báo lỗi); riêng `/admin` sẽ báo lỗi cho tới khi kết nối lại.

## 2. Chuẩn bị máy chủ PostgreSQL

Trên máy chủ công ty (Windows hoặc Linux), PostgreSQL bản 14 trở lên.

1. Tạo database và tài khoản riêng cho website (không dùng tài khoản `postgres`):
   ```sql
   CREATE ROLE namkinh LOGIN PASSWORD '<mật khẩu mạnh>';
   CREATE DATABASE namkinh OWNER namkinh;
   ```
2. Chuyển dữ liệu đang có trên máy demo (E:\postgresql-18.7) sang máy chủ:
   ```powershell
   & "E:\postgresql-18.7\bin\pg_dump.exe" -U namkinh -h localhost -Fc -f namkinh.dump namkinh
   ```
   Chép `namkinh.dump` lên máy chủ rồi:
   ```powershell
   pg_restore -U namkinh -h localhost -d namkinh --no-owner namkinh.dump
   ```
   Hoặc bắt đầu database trống: chạy `node scripts/db-migrate.mjs` (tạo bảng), rồi `/admin/nhap-du-lieu` để nhập nội dung từ code.
3. Không mở cổng 5432 ra Internet. Cloudflare vào database qua Tunnel (mục 3).

## 3. Nối Cloudflare với PostgreSQL (Tunnel + Hyperdrive)

Làm trong tài khoản Cloudflare **của công ty** (cùng tài khoản chạy Worker và giữ tên miền).

1. **Tunnel**: Zero Trust → Networks → Tunnels → Create a tunnel (loại Cloudflared), tên `namkinh-db`.
   Cài `cloudflared` trên máy chủ database theo lệnh Cloudflare đưa (chạy như dịch vụ, tự bật cùng máy).
   Public hostname: `db.namkinh.vn` → Service `TCP` → `localhost:5432`.
2. **Khóa cửa bằng Access**: Zero Trust → Access → Applications → Add (Self-hosted), tên miền `db.namkinh.vn`.
   Tạo Service Token (Access → Service Auth), thêm chính sách hành động **Service Auth** cho token đó. Ghi lại Client ID và Client Secret (chỉ hiện một lần).
3. **Hyperdrive**: Storage & Databases → Hyperdrive → Create → *Connect to private database* (qua Tunnel):
   host `db.namkinh.vn`, database `namkinh`, user `namkinh`, mật khẩu, kèm Client ID/Secret ở bước 2. Tên cấu hình: `namkinh-db`.
   Hoặc bằng lệnh:
   ```powershell
   npx wrangler hyperdrive create namkinh-db --host=db.namkinh.vn --user=namkinh --password=<mật khẩu> --database=namkinh --access-client-id=<Client ID> --access-client-secret=<Client Secret>
   ```
4. Chép **mã Hyperdrive** (32 ký tự) vào `cloudflare.config.ts`, thay `00000000000000000000000000000000`.

> Nếu sau này dùng PostgreSQL thuê ngoài có địa chỉ công khai và bật SSL (Neon, Supabase, máy chủ thuê…), bỏ qua bước 1–2:
> tạo Hyperdrive thẳng bằng chuỗi kết nối của nhà cung cấp.

## 4. Đưa website lên

```powershell
npx cf auth login
```

Lần đầu (từ máy này): đặt chế độ đọc database rồi deploy.
```powershell
$env:CONTENT_SOURCE = 'db'; npm run deploy
```

Từ đó **tự cập nhật khi push GitHub**: Workers & Pages → `website-namkinh` → Settings → Build → nối kho `website_namking`, nhánh `main`:
- Build command: để trống. Deploy command: `npx cf deploy`.
- Build variables: `CONTENT_SOURCE` = `db`. (Biến này quyết định cả lúc build lẫn lúc chạy, phải đặt ở biến **build**.)

Kiểm tra ở địa chỉ `website-namkinh.<tài khoản>.workers.dev`, rồi gắn tên miền (bước A5 trong tài liệu chuyển tên miền).

## 5. Tài khoản quản trị và cập nhật cấu trúc database

Các script trên máy đọc `DATABASE_URL` (biến môi trường hoặc `.dev.vars`). Có hai cách chạy với database thật:

- **Chạy ngay trên máy chủ database** (có Node.js và bản code): `DATABASE_URL=postgres://namkinh:<mật khẩu>@localhost:5432/namkinh`.
- **Từ máy làm việc, qua Tunnel**: mở đường hầm rồi trỏ script vào cổng tạm:
  ```powershell
  cloudflared access tcp --hostname db.namkinh.vn --url localhost:15432 --service-token-id <Client ID> --service-token-secret <Client Secret>
  ```
  Ở cửa sổ khác: `$env:DATABASE_URL = 'postgres://namkinh:<mật khẩu>@localhost:15432/namkinh'`.

Rồi:
```powershell
node scripts/db-migrate.mjs
```
```powershell
node scripts/admin-user.mjs <tên đăng nhập> "<Họ tên>"
```

Cấu trúc database **không** tự cập nhật khi push: có file mới trong `db/migrations` thì chạy lại `node scripts/db-migrate.mjs` **trước** khi push code dùng tới nó.

## 6. Kiểm tra sau khi lên

- `/` , `/tin-tuc`, một bài viết, `/giai-phap/trai-nghiem-so`, một đường dẫn cũ (vd. `/giai-phap/diem-den-so` phải chuyển hướng 301).
- Đăng nhập `/admin`, sửa một dòng thông tin công ty, mở lại trang Liên hệ: thấy ngay nội dung mới.
- Tải một ảnh trong admin, mở ảnh qua `/media/...`.
- `/sitemap-index.xml` và `/sitemap-tin-tuc.xml` (bài viết lấy từ database).

## 7. Sao lưu

Database là nơi duy nhất giữ nội dung sửa trong admin. Đặt lịch sao lưu hằng ngày trên máy chủ (Task Scheduler / cron):
```powershell
pg_dump -U namkinh -h localhost -Fc -f "D:\backup\namkinh-$(Get-Date -Format yyyyMMdd).dump" namkinh
```
Ảnh tải lên từ admin nằm trong database nên bản sao lưu này có luôn ảnh.
