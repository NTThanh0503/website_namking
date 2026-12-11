# Đề xuất 5 ảnh thay ảnh đầu trang chủ (12/2026)

Xem trước từng ảnh đặt đúng vào phần đầu trang: `de-xuat-anh-hero.jpg` (cùng thư mục).
Cả 5 ảnh đều miễn phí theo Unsplash License (không phải Unsplash+). Ảnh hiện tại: Tràng An, Rowan Heuvel (PgSxHidgJHQ).

| Số | Địa danh | Tác giả | Trang ảnh | Mã ảnh gốc |
|---|---|---|---|---|
| 1 | Ngọ Môn, Đại Nội Huế | Hau Nguyen | unsplash.com/photos/c49_D1jw9l4 | photo-1705823637026-92c0ef6d6222 |
| 2 | Chùa Cầu, phố cổ Hội An | Phú Nguyễn Đạt | unsplash.com/photos/TguuCt67ark | photo-1635777957702-3d39b9bdfde0 |
| 3 | Vịnh Hạ Long | Lewis J Goetz | unsplash.com/photos/p3zbb3Efczw | photo-1573270689103-d7a4e42b609a |
| 4 | Chùa Trấn Quốc, Hà Nội | BehindTheTmuna | unsplash.com/photos/yLaHki5JhUw | photo-1712432144397-aa3da9dede31 |
| 5 | Thung lũng Ninh Bình trong sương | Minh Nhat Doan | unsplash.com/photos/rShcaifkXFA | photo-1689669565085-74dd62e93690 |

Cách thay: tải ảnh về `public/images/trang-chu/`, sửa `homeHero` trong `src/data/photos.ts`
(đường dẫn, chú thích, nguồn), sửa `JOBS[0].src` trong `tools/lam-anh-dau-trang.mjs`, rồi chạy
`node tools/lam-anh-dau-trang.mjs` để sinh lại `dau-trang.webp` (bản máy tính đã gộp sẵn hiệu ứng mờ → rõ).
