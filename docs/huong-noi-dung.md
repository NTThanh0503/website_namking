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

## 2. Ba nhóm giải pháp (dữ liệu: `services` trong `src/data/site.ts`)

Yêu cầu 12/2026 (mục B.4) gộp bảy nhóm cũ thành ba. Mỗi nhóm chia thành các mục con (`parts`), mỗi mục con có neo riêng trên trang chi tiết.

| # | Nhóm | Đường dẫn | Mục con (gộp từ nhóm cũ) |
|---|---|---|---|
| 1 | Dữ liệu di sản | `/giai-phap/du-lieu-di-san` | Kiểm kê và hồ sơ số (`so-hoa-di-san`) · Kho dữ liệu và kết nối (`co-so-du-lieu`) |
| 2 | Trải nghiệm số | `/giai-phap/trai-nghiem-so` | Cổng di sản số, bản đồ, mã QR · Tham quan ảo 360° và 3D (`trai-nghiem-360-3d`) · Bản sao số (`ban-sao-so`) · Trợ lý thuyết minh, định hướng (`tri-tue-nhan-tao`) |
| 3 | Kinh tế di sản và kinh tế đêm | `/giai-phap/kinh-te-di-san` | Nội dung và sản phẩm văn hóa (`noi-dung-van-hoa`) · Tuyến tham quan và trải nghiệm (`du-lich-di-san`) · Kinh tế đêm, định hướng |

Bảy đường dẫn cũ (và bản `/en/solutions/...`) chuyển hướng 301 sang nhóm mới: danh sách giống nhau ở `astro.config.mjs`, `vercel.json`, `public/_redirects`.

**Tình trạng** (`status` của từng chức năng, chỉ dùng nội bộ, không hiện nhãn): `live`, `custom` = đã làm được, liệt kê trong ô mục con; `pilot`, `dev` = định hướng, gom vào dòng "Định hướng phát triển". Mục con chưa có chức năng nào làm được thì tên ghi "(định hướng)".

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

- Thay tên pháp lý, đội ngũ trong `src/data/site.ts` (email: info@namkinh.vn).
- Xác nhận tình trạng từng chức năng và các con số trang chủ: 146 di tích trong danh mục số (72 + 74), 28 di tích quốc gia (14 + 14), 5+ tour 360°, 21 điểm nhìn tour Đình Cổ Chế.
- Ảnh di sản lấy từ hai cổng Bình Minh, Đại Xuyên (`public/images/du-an`); ảnh chụp giao diện ở `public/images/san-pham`. Khi giao diện cổng thay đổi, chụp lại ảnh màn hình.
- Phần đầu trang chủ: mô hình 3D minh họa một ngôi đình làng Bắc Bộ dạng nét khung, vẽ bằng code (`src/scripts/model3d.ts`), không dùng ảnh. Nền đỏ đô theo logo. Ghi rõ "minh họa" vì không phải bản quét của di tích cụ thể.
- Quy chuẩn giao diện ở `src/styles/global.css` (`:root`): chỉ dùng cỡ chữ `--fs-*`, bóng `--shadow-1/2`, góc vuông, phông Inter Tight / Inter / JetBrains Mono. Không thêm cỡ chữ, bóng hay bo góc lẻ trong từng thành phần.
- Bản minh họa hỏi đáp AI (`src/components/AiDemo.astro`) dùng câu trả lời soạn sẵn từ hồ sơ Đình Nội; thay bằng demo thật khi trợ lý sẵn sàng.
- Bổ sung demo: sơ đồ kho dữ liệu, màn hình quản trị, demo AI có kiểm duyệt, mô hình 3D, bản sao số mẫu.
- Quyết định giữ, thu gọn hay bỏ phần Kể Miền Di Sản (tài liệu 2027 chỉ vận hành nội dung dưới thương hiệu Nam Kinh Digital).
