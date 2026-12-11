# Đề xuất ảnh thay ảnh đầu trang chủ (12/2026)

Đang dùng: **Ảnh 11 – tàu leo núi Fansipan** (chọn 11/12/2026, cắt giữ 74% bề ngang bên trái, bỏ 25% phía trên để đoàn tàu nằm vùng rõ).
Các ảnh đã dùng trước đó: Ảnh 1 Ngọ Môn; Tràng An, Rowan Heuvel (PgSxHidgJHQ).
Tất cả đều miễn phí theo Unsplash License (không phải Unsplash+).

## Đợt 1 – xem trước: `de-xuat-anh-hero.jpg`

| Số | Địa danh | Tác giả | Trang ảnh | Mã ảnh gốc |
|---|---|---|---|---|
| 1 | Ngọ Môn, Đại Nội Huế (đã dùng) | Hau Nguyen | unsplash.com/photos/c49_D1jw9l4 | photo-1705823637026-92c0ef6d6222 |
| 2 | Chùa Cầu, phố cổ Hội An | Phú Nguyễn Đạt | unsplash.com/photos/TguuCt67ark | photo-1635777957702-3d39b9bdfde0 |
| 3 | Vịnh Hạ Long | Lewis J Goetz | unsplash.com/photos/p3zbb3Efczw | photo-1573270689103-d7a4e42b609a |
| 4 | Chùa Trấn Quốc, Hà Nội | BehindTheTmuna | unsplash.com/photos/yLaHki5JhUw | photo-1712432144397-aa3da9dede31 |
| 5 | Thung lũng Ninh Bình trong sương | Minh Nhat Doan | unsplash.com/photos/rShcaifkXFA | photo-1689669565085-74dd62e93690 |

## Đợt 2 – xem trước: `de-xuat-anh-hero-2.jpg`

| Số | Địa danh | Tác giả | Trang ảnh | Mã ảnh gốc |
|---|---|---|---|---|
| 6 | Tháp Rùa, hồ Hoàn Kiếm trong sương sớm | Quang Nguyen Vinh | unsplash.com/photos/tGcIGuJMO4s | photo-1676557058640-ac6ed13a68de |
| 7 | Hoàng thành Thăng Long, Hà Nội | snap shoot | unsplash.com/photos/igyGgIy6TNg | photo-1706462223787-f78c180a9e49 |
| 8 | Sông Hoài, phố cổ Hội An | Daniel Klein | unsplash.com/photos/JjxdZZKyWq0 | photo-1571267012859-a81bae0c849b |
| 9 | Thung lũng ruộng bậc thang Sa Pa | Denis Sobnakov | unsplash.com/photos/Z2AJJGfkg_Y | photo-1694152490937-96340b5cd798 |
| 10 | Một cổng của Đại Nội Huế (trang ảnh không ghi địa danh, nhận theo kiến trúc) | vyyy dg | unsplash.com/photos/5AN4iAlePvE | photo-1751526593405-e8b2062974c7 |

## Đợt 3 – phong cảnh du lịch rực rỡ (theo ảnh mẫu tàu Sa Pa, cầu Rồng) – xem trước: `de-xuat-anh-hero-3.jpg`

| Số | Địa danh | Tác giả | Trang ảnh | Mã ảnh gốc |
|---|---|---|---|---|
| 11 | Tàu leo núi Fansipan, Sa Pa, trên biển mây (đang dùng) | Vivu Vietnam | unsplash.com/photos/W6ynUCrM_24 | photo-1732099083114-4fb49a280eec |
| 12 | Cầu Rồng, sông Hàn, Đà Nẵng (ban ngày) | Huong Ho | unsplash.com/photos/6sR0V_ZoC_s | photo-1558002890-c0b30998d1e6 |
| 13 | Cầu Vàng, Bà Nà, Đà Nẵng trên biển mây | Vivu Vietnam | unsplash.com/photos/ySzFDwSroks | photo-1793357556639-cc4f0024c15d |
| 14 | Cáp treo trên ruộng bậc thang (nhiều khả năng Sa Pa; trang ảnh không ghi địa danh) | Vivu Vietnam | unsplash.com/photos/pjzEsRQExcE | photo-1777428393760-90380753fbff |
| 15 | Núi rừng, sông Nho Quế, Hà Giang (tìm theo "Ha Giang"; trang ảnh không ghi địa danh) | Ama Journey | unsplash.com/photos/F2dHVyRghHI | photo-1761985745612-63be0f0ed2f4 |

Cách thay: tải ảnh về `public/images/trang-chu/`, sửa `homeHero` trong `src/data/photos.ts`
(đường dẫn, chú thích, nguồn), sửa `JOBS[0].src` trong `tools/lam-anh-dau-trang.mjs`, rồi chạy
`node tools/lam-anh-dau-trang.mjs` để sinh lại `dau-trang.webp` (bản máy tính đã gộp sẵn hiệu ứng mờ → rõ).
