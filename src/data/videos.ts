// Video sản phẩm Nam Kinh đã làm. Video đặt trên YouTube (kênh Nam Kinh digital) để web nhẹ: trang chỉ hiện ảnh bìa
// (public/images/video, cắt từ chính video); bấm phát mới tải trình phát YouTube (youtube-nocookie).
// Dùng ở phần đầu trang Giải pháp và mục "Hình ảnh và demo" của trang chi tiết nhóm giải pháp tương ứng.
import type { ServiceSlug } from './site';

/** Tạm gỡ toàn bộ video khỏi website (Bộ nội dung chuẩn 12/2026, mục 08) cho đến khi clip tổng quan khoảng 2 phút
 *  được duyệt. Dữ liệu video vẫn giữ (ở đây và Thư viện video trong admin); đổi thành true để hiện lại. */
export const SHOW_VIDEOS = false;

/** Nơi video hiện: trang Dự án, trang Giải pháp (tổng), trang chi tiết nhóm giải pháp của video */
export const VIDEO_PLACES = [
  { value: 'du-an', label: 'Trang Dự án' },
  { value: 'giai-phap', label: 'Trang Giải pháp (khung video đầu trang)' },
  { value: 'chi-tiet', label: 'Trang chi tiết nhóm giải pháp của video (tối đa 2 video)' },
] as const;
export type VideoPlace = (typeof VIDEO_PLACES)[number]['value'];

export interface ProductVideo {
  /** nơi hiện; không ghi = hiện ở mọi nơi */
  show?: VideoPlace[];
  service: ServiceSlug;
  /** mã video YouTube (phần sau youtu.be/) */
  yt: string;
  poster: string;
  len: string;
  /** [địa điểm, tên video, mô tả] */
  vi: [string, string, string];
  en: [string, string, string];
}

export const productVideos: ProductVideo[] = [
  { service: 'kinh-te-di-san', yt: 'PUkEniYfrrQ', poster: '/images/video/cam-nang-di-san-binh-minh.webp', len: '2:11',
    vi: ['Xã Bình Minh, Hà Nội', 'Cẩm nang di sản xã Bình Minh', 'Giới thiệu di tích, lễ hội và cách tra cứu cẩm nang: sách lật trực tuyến, tour 360° và mã QR tại điểm di tích.'],
    en: ['Binh Minh commune, Hanoi', 'Binh Minh heritage handbook', 'Relics, festivals and how to use the handbook: an online flipbook, 360° tours and QR codes at each site.'] },
  { service: 'kinh-te-di-san', yt: 'WkzdEIz9BDI', poster: '/images/video/toa-dam-binh-minh.webp', len: '1:52',
    vi: ['Xã Bình Minh, Hà Nội', 'Video mở đầu tọa đàm', 'Dựng từ tư liệu và ảnh lưu trữ: 80 năm Toàn quốc kháng chiến và dấu mốc Bác Hồ về thăm Bích Hòa năm 1959.'],
    en: ['Binh Minh commune, Hanoi', 'Opening film for a seminar', 'Built from archive photos and records: 80 years since the National Resistance and President Ho Chi Minh’s 1959 visit to Bich Hoa.'] },
  { service: 'kinh-te-di-san', yt: 'VE8rOVqEd_0', poster: '/images/video/phim-ai-le-mat.webp', len: '0:32',
    vi: ['Làng Lệ Mật, Hà Nội', 'Phim ngắn AI: truyền thuyết giao long Lệ Mật', 'Phim minh họa dựng bằng AI, dựa trên truyền thuyết địa phương về chàng trai Lệ Mật xuống sông diệt giao long.'],
    en: ['Le Mat village, Hanoi', 'AI short film: the Le Mat water-dragon legend', 'An illustrative film made with AI, based on the local legend of the Le Mat youth who dived into the river to slay the water dragon.'] },
  { service: 'trai-nghiem-so', yt: 'V6IrovOkphw', poster: '/images/video/ban-sao-so-kien-thuy.webp', len: '4:55',
    vi: ['Cổ thành Kiến Thủy, Vân Nam (Trung Quốc)', 'Bản sao số cổ thành Kiến Thủy', 'Toàn bộ khu phố cổ dựng lại thành mô hình 3D, nối với nền tảng điều hành khu du lịch: lượng khách theo thời gian thực, phân tích nhóm khách, bãi đỗ xe và cảnh báo tự động.'],
    en: ['Jianshui ancient city, Yunnan (China)', 'Digital twin of Jianshui ancient city', 'The whole old town rebuilt as a 3D model and linked to a destination operations platform: live visitor counts, visitor analytics, parking and automatic alerts.'] },
];
