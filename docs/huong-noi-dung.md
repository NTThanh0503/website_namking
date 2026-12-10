# Hướng nội dung website NAM KINH GROUP

Viết theo tài liệu *Kế hoạch định hướng thương hiệu – sản phẩm – truyền thông Nam Kinh Digital, giai đoạn 2027* (thay cho tài liệu chiến lược 2027–2029 trước đây).

## 1. Định vị

- **Website thuộc**: NAM KINH GROUP. Thương hiệu công nghệ đứng tên giải pháp là **Nam Kinh Digital**.
- **Định vị**: Nền tảng công nghệ phát triển giá trị di sản.
- **Thông điệp**: Đánh thức giá trị di sản bằng công nghệ.
- **Chuỗi giá trị**: Thu thập và số hóa → Chuẩn hóa, quản lý dữ liệu → Trải nghiệm và trí tuệ nhân tạo → Sáng tạo sản phẩm → Phát huy giá trị văn hóa và du lịch.
- **Đối tượng** (ngôn ngữ hướng đến tổ chức; trải nghiệm của du khách dùng để minh họa hiệu quả):
  1. Cơ quan quản lý; xã, phường; ban quản lý di tích; bảo tàng
  2. Khu du lịch, làng cổ, điểm đến, doanh nghiệp du lịch
  3. Làng nghề, hợp tác xã, đơn vị văn hóa
  4. Du khách, học sinh, cộng đồng

## 2. Bảy nhóm giải pháp (dữ liệu: `services` trong `src/data/site.ts`)

| # | Nhóm | Đường dẫn |
|---|---|---|
| 1 | Số hóa di sản | `/giai-phap/so-hoa-di-san` |
| 2 | Cơ sở dữ liệu và quản trị dữ liệu di sản | `/giai-phap/co-so-du-lieu` |
| 3 | Trải nghiệm thực tế ảo 360° và mô hình 3D | `/giai-phap/trai-nghiem-360-3d` |
| 4 | Bản sao số công trình và hiện vật | `/giai-phap/ban-sao-so` |
| 5 | Tích hợp trí tuệ nhân tạo | `/giai-phap/tri-tue-nhan-tao` |
| 6 | Sáng tạo nội dung và sản phẩm văn hóa | `/giai-phap/noi-dung-van-hoa` |
| 7 | Phát triển du lịch và kinh tế di sản | `/giai-phap/du-lich-di-san` |

Mỗi trang giải pháp trả lời đủ bảy câu: vấn đề (`problem`), cách vận hành (`how`), chức năng (`features`), ai sử dụng (`forWho`) và đầu ra (`outputs`), hình ảnh/demo (`demo`), phạm vi và giới hạn (`limits`), tình trạng triển khai (`status`).

**Tình trạng** chỉ dùng bốn mức: `live` Đã triển khai · `pilot` Bản thử nghiệm · `dev` Đang phát triển · `custom` Theo yêu cầu. Ghi cho cả nhóm và từng chức năng; bộ phận Công nghệ/Sản phẩm xác nhận trước khi đổi.

Đường dẫn ba giải pháp cũ (`diem-den-so`, `ket-noi-du-lich`, `trai-nghiem-so`) được chuyển hướng sang nhóm gần nhất trong `astro.config.mjs`.

## 3. Cấu trúc trang

| Trang | Nội dung chính |
|---|---|
| Trang chủ | Ảnh di tích thật + thông điệp · giới thiệu ngắn và con số · hệ thẻ 7 giải pháp · chuỗi giá trị 5 bước · dự án nổi bật |
| Giới thiệu | Chúng tôi là ai · tầm nhìn, sứ mệnh · khác biệt · hai thương hiệu · giá trị cốt lõi · lộ trình · đội ngũ |
| Giải pháp | Cách đọc tình trạng · 7 thẻ giải pháp · phân biệt 360°/3D/bản sao số · chuỗi giá trị · khách hàng |
| Dự án | Cổng di sản số Bình Minh, Đại Xuyên · mô hình mẫu (ghi rõ là minh họa) |
| Tin tức | Bài viết (chuyên mục tạm dùng nhóm giải pháp) |

## 4. Nguyên tắc viết

- **Chính xác, không phóng đại**: không dùng con số, kết quả hay tên đối tác khi chưa xác minh. Mô hình mẫu không phải dự án đã nghiệm thu.
- **Ngoài phạm vi**: không đưa bán hàng, giá, chi phí, doanh thu, thuê bao, chỉ tiêu hợp đồng lên website.
- **AI và công nghệ đang phát triển**: không trình bày như năng lực đã hoàn tất; AI chỉ trả lời trên dữ liệu đã duyệt, có người kiểm duyệt.
- **Dữ liệu**: nói rõ quyền sở hữu, quyền sử dụng, sao lưu, xuất dữ liệu; không dùng dữ liệu di sản của cơ quan khác khi chưa được phép. Lượt quét QR không phải lượt khách thực tế.
- **Nội dung văn hóa**: phân biệt dữ kiện lịch sử, truyền tích và sáng tạo.
- **Giọng văn**: xưng "chúng tôi", rõ ràng, tôn trọng di sản, ưu tiên hình ảnh thật.

## 5. Hình ảnh và hiệu ứng

- Hướng "Sơn mài": đỏ đô #680A12, son đen #2B0A0D, vàng lá #A8834A (rất ít), nền trắng và ngà #F3EFEC. Chi tiết: docs/danh-gia-va-thiet-ke-lai.md.
- Ảnh khai báo tập trung ở `src/data/photos.ts`. Ảnh đầu trang chủ và một số ảnh giải pháp là ảnh thật từ dự án Bình Minh, Đại Xuyên; phần còn lại là ảnh Unsplash, thay dần bằng ảnh thật có ghi nguồn và quyền sử dụng.

## 6. Việc cần làm khi có dữ liệu thật

- Thay tên pháp lý, đội ngũ trong `src/data/site.ts` (email: info@namking.vn).
- Xác nhận tình trạng từng chức năng và các con số trang chủ: 146 di tích trong danh mục số (72 + 74), 28 di tích quốc gia (14 + 14), 5+ tour 360°, 21 điểm nhìn tour Đình Cổ Chế.
- Ảnh di sản lấy từ hai cổng Bình Minh, Đại Xuyên (`public/images/du-an`); ảnh chụp giao diện ở `public/images/san-pham`. Khi giao diện cổng thay đổi, chụp lại ảnh màn hình.
- Phần đầu trang chủ: mô hình 3D minh họa một ngôi đình làng Bắc Bộ dạng nét khung, vẽ bằng code (`src/scripts/model3d.ts`), không dùng ảnh. Nền đỏ đô theo logo. Ghi rõ "minh họa" vì không phải bản quét của di tích cụ thể.
- Quy chuẩn giao diện ở `src/styles/global.css` (`:root`): chỉ dùng cỡ chữ `--fs-*`, bóng `--shadow-1/2`, góc vuông, phông Inter Tight / Inter / JetBrains Mono. Không thêm cỡ chữ, bóng hay bo góc lẻ trong từng thành phần.
- Bản minh họa hỏi đáp AI (`src/components/AiDemo.astro`) dùng câu trả lời soạn sẵn từ hồ sơ Đình Nội; thay bằng demo thật khi trợ lý sẵn sàng.
- Bổ sung demo: sơ đồ kho dữ liệu, màn hình quản trị, demo AI có kiểm duyệt, mô hình 3D, bản sao số mẫu.
- Quyết định giữ, thu gọn hay bỏ phần Kể Miền Di Sản (tài liệu 2027 chỉ vận hành nội dung dưới thương hiệu Nam Kinh Digital).
