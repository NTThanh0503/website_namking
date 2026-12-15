# Hướng nội dung website NAM KINH GROUP

Viết theo tài liệu *Kế hoạch định hướng thương hiệu – sản phẩm – truyền thông Nam Kinh Digital, giai đoạn 2027*, cập nhật theo **Bộ nội dung chuẩn 12/2026** của quản lý (định vị 1 · 5 nhóm đối tượng · 3 nhóm giải pháp · 8 nhóm công nghệ · 5 giai đoạn · 3 giá trị). Khi hai tài liệu khác nhau, theo Bộ nội dung chuẩn; giữ đúng số lượng và tên gọi các nhóm trên mọi kênh.

## 1. Định vị

- **Website thuộc**: NAM KINH GROUP. Thương hiệu công nghệ đứng tên giải pháp là **Nam Kinh Digital**.
- **Định vị**: Công nghệ cho di sản và công nghiệp văn hóa (Technology for Heritage & Cultural Industries).
- **Khẩu hiệu**: Số hóa một lần – Phát huy nhiều lần.
- **5 giai đoạn triển khai** (bộ duy nhất, `roadmap` trong `src/data/site.ts`, thay "chuỗi giá trị" và "lộ trình số hóa" cũ): Khảo sát và kiến tạo dữ liệu → Số hóa và mô hình hóa → Phát triển nền tảng và tích hợp công nghệ → Phát triển trải nghiệm và khai thác giá trị → Vận hành thông minh và mở rộng. Mỗi giai đoạn có dòng "Bàn giao" (`output`).
- **Đối tượng** (ngôn ngữ hướng đến tổ chức; trải nghiệm của du khách dùng để minh họa hiệu quả):
  1. Cơ quan quản lý; xã, phường; ban quản lý di tích; bảo tàng
  2. Khu du lịch, làng cổ, điểm đến, doanh nghiệp du lịch
  3. Làng nghề, hợp tác xã, đơn vị văn hóa
  4. Du khách, học sinh, cộng đồng

## 2. Ba nhóm giải pháp (dữ liệu: `services` trong `src/data/site.ts`)

Yêu cầu 12/2026 (mục B.4) gộp bảy nhóm cũ thành ba. Mỗi nhóm chia thành các mục con (`parts`), mỗi mục con có neo riêng trên trang chi tiết.

| # | Nhóm | Đường dẫn | Mục con (gộp từ nhóm cũ) |
|---|---|---|---|
| 1 | Hạ tầng dữ liệu và quản trị số | `/giai-phap/du-lieu-di-san` | Kiểm kê và hồ sơ số (`so-hoa-di-san`) · Kho dữ liệu và kết nối (`co-so-du-lieu`) |
| 2 | Công nghệ không gian và trải nghiệm thông minh | `/giai-phap/trai-nghiem-so` | Cổng di sản số, bản đồ, mã QR · Tham quan ảo 360° và 3D (`trai-nghiem-360-3d`) · Bản sao số (`ban-sao-so`) · Trợ lý thuyết minh, định hướng (`tri-tue-nhan-tao`) |
| 3 | Công nghệ công nghiệp văn hóa và kinh tế di sản | `/giai-phap/kinh-te-di-san` | Nội dung và sản phẩm văn hóa (`noi-dung-van-hoa`) · Tuyến tham quan và trải nghiệm (`du-lich-di-san`) · Kinh tế đêm, định hướng |

Bảy đường dẫn cũ (và bản `/en/solutions/...`) chuyển hướng 301 sang nhóm mới: danh sách nằm ở `REDIRECTS` trong `astro.config.mjs` (lúc build tự sinh file `_redirects` cho Cloudflare).

**Tình trạng** (`status` của từng chức năng, chỉ dùng nội bộ, không hiện nhãn): `live`, `custom` = đã làm được, liệt kê trong ô mục con; `pilot`, `dev` = định hướng, gom vào dòng "Định hướng phát triển". Mục con chưa có chức năng nào làm được thì tên ghi "(định hướng)".

## 3. Cấu trúc trang

| Trang | Nội dung chính |
|---|---|
| Trang chủ | Giữ bố cục 6 phần (thử thứ tự 8 khối của Bộ nội dung chuẩn ngày 14/12/2026 rồi trả lại): màn hình đầu · 5 nhóm đối tượng (sơ đồ lõi dữ liệu) · Công nghệ và con người (4 con số) · 3 nhóm giải pháp · dự án nổi bật · 5 giai đoạn triển khai |
| Giới thiệu | Chúng tôi là ai · tầm nhìn, triết lý phát triển, 4 ý sứ mệnh · bảng 5 nhóm đối tượng (nỗi đau → giải pháp) · khác biệt · hai thương hiệu · 3 giá trị mang lại (Bảo tồn – Phát huy – Phát triển) · lộ trình |
| Giải pháp | 3 nhóm giải pháp · 8 nhóm công nghệ nền tảng (lưới 4 × 2, mỗi ô ghi nhóm giải pháp áp dụng) · phân biệt 360°/3D/bản sao số · 5 giai đoạn · 5 nhóm đối tượng (nỗi đau, giải pháp phù hợp) |
| Dự án | Cổng di sản số Bình Minh, Đại Xuyên, mỗi dự án có hồ sơ theo chuẩn case study (bối cảnh, nhóm giải pháp, công nghệ, đầu ra; tiến độ và hiệu quả chỉ hiện khi có) · mô hình mẫu (ghi rõ là minh họa) |
| Tin tức | Bài viết (chuyên mục tạm dùng nhóm giải pháp) |

## 4. Nguyên tắc viết

- **Chính xác, không phóng đại**: không dùng con số, kết quả hay tên đối tác khi chưa xác minh. Mô hình mẫu không phải dự án đã nghiệm thu.
- **Ngoài phạm vi**: không đưa bán hàng, giá, chi phí, doanh thu, thuê bao, chỉ tiêu hợp đồng lên website.
- **AI và công nghệ đang phát triển**: không trình bày như năng lực đã hoàn tất; AI chỉ trả lời trên dữ liệu đã duyệt, có người kiểm duyệt.
- **Dữ liệu**: nói rõ quyền sở hữu, quyền sử dụng, sao lưu, xuất dữ liệu; không dùng dữ liệu di sản của cơ quan khác khi chưa được phép. Lượt quét QR không phải lượt khách thực tế.
- **Nội dung văn hóa**: phân biệt dữ kiện lịch sử, truyền tích và sáng tạo.
- **Giọng văn**: xưng "chúng tôi", rõ ràng, tôn trọng di sản, ưu tiên hình ảnh thật.

**Một bộ dữ liệu, dùng chung** (`src/data/site.ts` / `site.en.ts`):
- `audiences`: 5 nhóm đối tượng (role, title, pain, fit, solutions). Mục "Ai sử dụng" ở trang chi tiết giải pháp lấy từ đây.
- `technologies`: 8 nhóm công nghệ (tên tiếng Anh gốc giữ nguyên). Mục "Công nghệ ứng dụng" ở trang chi tiết lấy từ đây.
- `capabilities`: chỉ số năng lực và dự án (7 nhóm của mục 07). Hiện chưa hiện trên website (đã thử khối trên trang chủ và dòng số liệu ở màn hình đầu, cả hai được gỡ ngày 14/12/2026); lưu sẵn để dùng sau. Nhân sự, kỹ sư, khách hàng, sản phẩm có demo, nghiên cứu: đang để trống, chờ số thật. Sửa trong admin: Trang Giới thiệu → Chỉ số năng lực.
- `values`: 3 giá trị mang lại. `testimonials`: 5 thông điệp theo 5 nhóm đối tượng.
- Trạng thái chức năng `partner` = hợp tác triển khai (quét 3D, LiDAR, bản sao số): vẫn liệt kê, kèm chữ "hợp tác triển khai".

**Video**: tạm gỡ toàn bộ (`SHOW_VIDEOS = false` trong `src/data/videos.ts`) cho đến khi clip tổng quan khoảng 2 phút được duyệt; dữ liệu video vẫn giữ trong file và Thư viện video của admin.

## 5. Hình ảnh và hiệu ứng

- Hướng "Sơn mài": đỏ đô #680A12, son đen #2B0A0D, vàng lá #A8834A (rất ít), nền trắng và ngà #F3EFEC. Chi tiết: docs/danh-gia-va-thiet-ke-lai.md.
- Ảnh khai báo tập trung ở `src/data/photos.ts`. Ảnh đầu trang chủ và một số ảnh giải pháp là ảnh thật từ dự án Bình Minh, Đại Xuyên; phần còn lại là ảnh Unsplash, thay dần bằng ảnh thật có ghi nguồn và quyền sử dụng.

## 6. Việc cần làm khi có dữ liệu thật

- Thay tên pháp lý, đội ngũ trong `src/data/site.ts` (email: info@namkinh.vn).
- Xác nhận tình trạng từng chức năng và các con số trang chủ: 146 di tích trong danh mục số (72 + 74), 28 di tích quốc gia (14 + 14), 5+ tour 360°, 21 điểm nhìn tour Đình Cổ Chế.
- Ảnh di sản lấy từ hai cổng Bình Minh, Đại Xuyên (`public/images/du-an`); ảnh chụp giao diện ở `public/images/san-pham`. Khi giao diện cổng thay đổi, chụp lại ảnh màn hình.
- Phần đầu trang chủ: mô hình 3D minh họa một ngôi đình làng Bắc Bộ dạng nét khung, vẽ bằng code (`src/scripts/model3d.ts`), không dùng ảnh. Nền đỏ đô theo logo. Ghi rõ "minh họa" vì không phải bản quét của di tích cụ thể.
- Quy chuẩn giao diện ở `src/styles/global.css` (`:root`): chỉ dùng cỡ chữ `--fs-*`, bóng `--shadow-1/2`, góc vuông, phông Inter Tight / Inter / JetBrains Mono. Không thêm cỡ chữ, bóng hay bo góc lẻ trong từng thành phần.
- Bản minh họa hỏi đáp AI (`src/components/AiDemo.astro`) dùng câu trả lời soạn sẵn từ hồ sơ Đình Nội; thay bằng demo thật khi trợ lý sẵn sàng.
- Bổ sung demo: sơ đồ kho dữ liệu, màn hình quản trị, demo AI có kiểm duyệt, mô hình 3D, bản sao số mẫu.
- Quyết định giữ, thu gọn hay bỏ phần Kể Miền Di Sản (tài liệu 2027 chỉ vận hành nội dung dưới thương hiệu Nam Kinh Digital).

## 7. Minh chứng năng lực: chưa làm, chờ số liệu (ghi chú 14/12/2026)

Đối chiếu Bộ nội dung chuẩn 12/2026 (mục 07) và nhận xét của quản lý: "cách trình bày số liệu, quy mô nhân sự, dự án và năng lực triển khai chưa đủ chuyên nghiệp, chưa tạo được ấn tượng về quy mô doanh nghiệp". Tạm thời **giữ nguyên khối con số trang chủ** (Năng lực triển khai: 140+ · 28 · 5+ · 2); phần dưới đây làm sau.

**Cần công ty cung cấp và xác nhận trước khi đăng (không nâng khống):**
- Nhân sự Nam Kinh Digital (tách nhân sự tập đoàn, chuyên gia, đối tác).
- Kỹ sư, chuyên gia công nghệ theo vai trò, hình thức hợp tác.
- Dự án: số đã hoàn thành / đang triển khai, căn cứ hợp đồng, hồ sơ bàn giao.
- Khách hàng, đối tác, địa phương: đếm đơn vị riêng biệt; quyền công bố tên và logo.
- Sản phẩm, nền tảng có demo hoặc bản vận hành; nghiên cứu và chuyển giao.
- Case study Bình Minh, Đại Xuyên: tiến độ (`timeline`) và hiệu quả đo lường (`results`) trong `caseStudies`.
- Clip tổng quan doanh nghiệp khoảng 2 phút đã duyệt.

**Việc web khi có số liệu:**
- Điền vào `capabilities` (`src/data/site.ts`, đã có đủ 7 nhóm chỉ số, ô trống không hiện).
- Làm lại khối con số thành thẻ số lớn kiểu protontech.vn, chỉ hiện ô đã xác nhận.
- Dải logo đối tác (trong khối Dự án hoặc khối con số, không thêm khối mới).
- Nếu chạy CONTENT_SOURCE=db: số liệu `stats` lấy từ bảng `content` (key `about`), sửa cả trong admin.
