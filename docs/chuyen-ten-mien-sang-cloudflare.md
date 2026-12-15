# Chuyển namkinh.vn từ Vercel sang Cloudflare (bước 2)

Soạn ngày 13/12/2026. Hạn bỏ Vercel: khoảng 25/12/2026.

## 1. Bản ghi DNS hiện tại (tra công khai ngày 13/12/2026)

Máy chủ tên miền: `ursula.ns.cloudflare.com`, `yisroel.ns.cloudflare.com` (tài khoản Cloudflare của người quản lý). Nơi đăng ký tên miền: Long Vân.

| Tên | Loại | Giá trị | Dùng cho | Khi chuyển |
|---|---|---|---|---|
| `namkinh.vn` | A | `216.198.79.1` | Website (Vercel) | **Thay** bằng Cloudflare Workers |
| `namkinh.vn` | A | `64.29.17.1` | Website (Vercel) | **Thay** bằng Cloudflare Workers |
| `www` | CNAME | `fd015042314e115c.vercel-dns-017.com` | Website (Vercel) | **Thay** bằng Cloudflare Workers |
| `namkinh.vn` | MX | `10 smtp.google.com` | Email Google Workspace | **Giữ nguyên** |
| `namkinh.vn` | TXT | `v=spf1 include:_spf.google.com ~all` | Email (SPF) | **Giữ nguyên** |
| `google._domainkey` | TXT | `v=DKIM1;k=rsa;p=MIIBIjAN…` (khóa dài) | Email (DKIM) | **Giữ nguyên** |
| `_dmarc` | TXT | `v=DMARC1; p=none; rua=mailto:…@dmarc-reports.cloudflare.net` | Email (DMARC) | **Giữ nguyên** |
| `namkinh.vn` | TXT | `google-site-verification=vmGg2dOz…` (2 bản) | Xác minh Google | **Giữ nguyên** |

Ghi chú: hai bản ghi `google-site-verification` gần giống nhau, chỉ khác vài ký tự dễ nhầm (`I`/`l`, `0`/`O`). Có thể một bản bị gõ nhầm. Không xóa khi chưa kiểm tra trong Google Search Console hoặc Google Workspace bản nào đang dùng.

## 2. Điều kiện của Cloudflare

Muốn gắn `namkinh.vn` vào website chạy trên Cloudflare Workers, **tên miền (zone) phải nằm cùng tài khoản Cloudflare với Workers**. Hiện tên miền ở tài khoản người quản lý, còn dự kiến chạy website ở tài khoản công ty, nên cần chọn một trong hai cách:

### Cách A: chuyển tên miền về tài khoản Cloudflare của công ty (ĐÃ CHỌN 13/12/2026)

Cloudflare chỉ cho gắn tên miền vào Workers khi tên miền đã **hoạt động** trong tài khoản công ty. Vì vậy website vẫn chạy trên Vercel suốt lúc đổi máy chủ tên miền, và chỉ chuyển sang Workers ở bước cuối. Người xem không bị gián đoạn.

Cần trước: người quản lý đồng ý; tài khoản quản trị tên miền ở Long Vân; tài khoản Cloudflare của công ty.

| # | Việc | Ai làm | Website lúc này chạy ở |
|---|---|---|---|
| A1 | Tài khoản công ty: **Add a domain** → `namkinh.vn` → gói **Free**. Ở bước quét bản ghi, nhập file [`namkinh.vn.zone`](namkinh.vn.zone) (DNS → Records → Import and Export). Đối chiếu đủ 9 bản ghi ở mục 1. Để các bản ghi ở chế độ **DNS only** (mây xám). | Bạn | Vercel |
| A2 | Đưa website lên Workers ở tài khoản công ty: `npx cf auth login`, rồi `npm run deploy` (tức `cf deploy`, tự build rồi tải lên). Kiểm tra ở địa chỉ `*.workers.dev`. Về sau nối với GitHub để tự cập nhật: xem mục 4. | Mình chạy lệnh, bạn đăng nhập | Vercel |
| A3 | Tại Long Vân: đổi máy chủ tên miền sang **cặp mới** do tài khoản công ty cấp (hiện ở trang Overview của tên miền). | Bạn hoặc người quản lý | Vercel |
| A4 | Chờ Cloudflare báo tên miền **Active** (thường vài giờ, tối đa 24–48 giờ). Gửi và nhận thử email @namkinh.vn. | Bạn | Vercel |
| A5 | Workers → `website-namkinh` → Settings → Domains & Routes → **Add Custom Domain**: `namkinh.vn` và `www.namkinh.vn`. Cloudflare tự thay bản ghi trỏ Vercel. | Bạn hoặc mình qua wrangler | **Cloudflare** |
| A6 | Kiểm tra toàn bộ website, chuyển hướng, ảnh chia sẻ. Làm mới ảnh chia sẻ trên Zalo và Facebook nếu cần. | Mình | Cloudflare |
| A7 | Sau vài ngày ổn định: xóa `namkinh.vn` khỏi tài khoản người quản lý, gỡ tên miền và xóa project trên Vercel. | Người quản lý, bạn | Cloudflare |

Lưu ý:
- **Bước A1 không ảnh hưởng gì** tới website và email đang chạy: tên miền chỉ ở trạng thái chờ cho tới khi đổi máy chủ ở bước A3.
- Nếu Cloudflare báo tên miền đã được "giữ" (Zone Hold) ở tài khoản khác, người quản lý cần tắt Zone Hold trong tài khoản của họ trước.
- Bản ghi `_dmarc` đang gửi báo cáo về địa chỉ của tài khoản Cloudflare người quản lý. Sau khi chuyển, nên bật lại tính năng DMARC Management trong tài khoản công ty để nhận báo cáo ở đó.

### Cách B: đưa website lên tài khoản Cloudflare của người quản lý

1. Người quản lý thêm tài khoản công ty làm thành viên (Members) với quyền Workers và DNS.
2. Đưa website lên Workers trong tài khoản đó, gắn tên miền. Cloudflare tự thay bản ghi A/CNAME của website, không động tới email.

Nhanh hơn, không phải đổi máy chủ tên miền, nhưng website, admin và database sau này đều nằm trong tài khoản người quản lý.

## 3. Quay lại nếu có sự cố

- Cách B: xóa Custom Domain trên Workers, thêm lại 3 bản ghi Vercel ở bảng mục 1 (2 bản ghi A, 1 CNAME `www`). Website về Vercel trong vài phút.
- Cách A, trước bước A5: chưa có gì thay đổi với website. Có sự cố email thì tại Long Vân đổi máy chủ tên miền về `ursula` và `yisroel`.
- Cách A, sau bước A5: xóa Custom Domain trên Workers, thêm lại 3 bản ghi Vercel (2 bản ghi A, 1 CNAME `www`) trong tài khoản công ty. Website về Vercel trong vài phút.
- Tên miền vẫn còn trong tài khoản người quản lý cho tới bước A7, nên luôn quay lại được cấu hình cũ.
- Không xóa project trên Vercel cho tới khi Cloudflare chạy ổn ít nhất vài ngày.
- Từ 15/12/2026 code đã bỏ `vercel.json`: quay về Vercel nghĩa là dùng bản deploy cũ còn trên Vercel (Deployments → Promote/Instant Rollback), không build lại từ code mới.

## 4. Đưa website lên Cloudflare: lệnh và tự cập nhật từ GitHub

Website dùng bộ chuyển đổi `@astrojs/cloudflare` bản 15: cấu hình nằm trong `cloudflare.config.ts`, bản build nằm ở `.cloudflare/output`. **Không dùng `wrangler deploy`**: Wrangler không đọc được kiểu build này và báo phải dùng công cụ `cf` của Cloudflare (gói `cf` trên npm, đã có trong devDependencies).

| Lệnh | Làm gì |
|---|---|
| `npx cf auth login` | Đăng nhập tài khoản Cloudflare (mở trình duyệt) |
| `npm run deploy:check` | Build và kiểm tra, **không tải lên** (`cf deploy --dry-run`) |
| `npm run deploy` | Build rồi tải lên Workers (`cf deploy`) |

**Tự cập nhật khi push lên GitHub** (máy chủ công ty không cần code): Workers & Pages → Create → Import a repository → chọn kho `website_namking`, nhánh `main`.
- Build command: để trống (lệnh deploy tự build).
- Deploy command: `npx cf deploy` (thay cho mặc định `npx wrangler deploy`).
- Biến build: `CONTENT_SOURCE` = `db` (trang công khai đọc database mỗi lần tải, nội dung sửa trong admin hiện ngay). Chi tiết: [trien-khai-cloudflare-postgresql.md](trien-khai-cloudflare-postgresql.md).

Từ đó mỗi lần push lên `main`, Cloudflare tự build và cập nhật website.

**Trước lần deploy thật đầu tiên:**
- Thay mã Hyperdrive giả (`00000000…`) trong `cloudflare.config.ts` bằng mã thật (Hyperdrive nối PostgreSQL trên máy chủ công ty qua Cloudflare Tunnel; tài khoản và mật khẩu database nằm trong Hyperdrive, không nằm trong code). Các bước: [trien-khai-cloudflare-postgresql.md](trien-khai-cloudflare-postgresql.md) mục 2–3.
- Không dùng R2: ảnh tải lên từ admin nằm trong PostgreSQL. Bộ chuyển đổi tự thêm kho KV `SESSION` (code không dùng); lần deploy đầu sẽ biết `cf` tự tạo hay phải tạo tay.
- Cấu trúc database **không** tự cập nhật khi push: có file mới trong `db/migrations` thì chạy `node scripts/db-migrate.mjs` (từ máy có quyền vào database).
