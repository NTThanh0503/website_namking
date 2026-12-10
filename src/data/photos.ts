// =============================================================
//  ẢNH CỦA WEBSITE – khai báo tập trung tại đây
//  Ảnh di sản lấy từ hai cổng di sản số Bình Minh, Đại Xuyên (public/images/du-an)
//  và ảnh chụp màn hình sản phẩm (public/images/san-pham); phần còn lại là ảnh minh họa từ Unsplash (giấy phép Unsplash: dùng miễn phí,
//  kể cả mục đích thương mại). Khi có ảnh thật của công ty: chép ảnh vào
//  public/images/... rồi thay giá trị src bằng '/images/ten-anh.jpg'.
// =============================================================
import type { Lang } from '../i18n';

type Pic = { src: string; vi: string; en: string; pos?: string };
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  // Dải chữ lớn "digital" ở trang chủ: ảnh tối để chữ trắng nổi rõ
  wordBand: { src: '/images/du-an/dai-xuyen-cham-khac.webp', vi: 'Cốn gỗ chạm rồng và hoành phi sơn son thếp vàng trong Đình Cổ Chế', en: 'Carved dragon beams and a gilded lacquer panel inside Co Che communal house', pos: '50% 40%' },

  // Ảnh menu Giới thiệu (và nền phần đầu trang Liên hệ): khung hình từ video giới thiệu công ty (giây 20.2), cắt bỏ biển chữ và logo đóng trong video
  team: { src: '/images/gioi-thieu/nam-kinh-van-phong.webp', vi: 'Đội ngũ Nam Kinh làm việc tại văn phòng', en: 'The Nam Kinh team at work in the office' },
  // Ảnh đầu trang Giới thiệu: khung hình cắt từ video giới thiệu công ty (Nam Kinh Group 30s, giây 2.6), đã cắt bỏ logo đóng trong video
  meeting: { src: '/images/gioi-thieu/nam-kinh-hop-nhom.webp', vi: 'Đội ngũ Nam Kinh họp nhóm trước bảng thành tích và màn hình số liệu', en: 'The Nam Kinh team in a meeting in front of a results board and a live data screen', pos: '55% 50%' },

  // Bảy nhóm giải pháp (khóa = slug của giải pháp). Ảnh trong /images là ảnh thật từ dự án.
  'so-hoa-di-san': { src: '/images/du-an/binh-minh-dai-bai.webp', vi: 'Hương án gian giữa Đại bái Đình Nội, trích từ ảnh panorama số hóa', en: 'The central altar of Dinh Noi’s worship hall, taken from the digitized panorama' },
  'co-so-du-lieu': { src: '/images/san-pham/dai-xuyen-danh-muc.webp', vi: 'Màn hình danh mục 74 di tích trên cổng di sản số Đại Xuyên', en: 'The 74-site register screen on the Dai Xuyen heritage portal', pos: '0% 0%' },
  'trai-nghiem-360-3d': { src: '/images/san-pham/dai-xuyen-tour-360.webp', vi: 'Màn hình bắt đầu tour 360° Đình Cổ Chế, chọn tham quan theo lộ trình hoặc tự do', en: 'The start screen of the Co Che 360° tour: guided route or free exploration' },
  'ban-sao-so': { src: '/images/du-an/binh-minh-den-vi.webp', vi: 'Tòa Tiền tế Đền Vĩ nhìn từ sân đền', en: 'The front hall of Vi Temple seen from the courtyard' },
  'tri-tue-nhan-tao': { src: '/images/du-an/binh-minh-phu-dieu.webp', vi: 'Bức giá tượng gỗ sơn son thếp vàng khắc Lạc Long Quân trong Hậu cung Đình Nội, Bảo vật quốc gia', en: 'The gilded wooden relief of Lac Long Quan in Dinh Noi’s inner sanctum, a National Treasure', pos: '50% 30%' },
  'noi-dung-van-hoa': { src: '/images/du-an/dai-xuyen-trong-quan.webp', vi: 'Tranh minh họa một canh hát trống quân giữa sân đình đêm trăng, nội dung trên cổng di sản Đại Xuyên', en: 'An illustration of a trong quan singing night in a communal-house yard, from the Dai Xuyen portal' },
  'du-lich-di-san': { src: '/images/du-an/dai-xuyen-san-dinh-co-che.webp', vi: 'Sân Đình Cổ Chế lát gạch đỏ lúc hoàng hôn', en: 'The red-brick yard of Co Che communal house at sunset' },

  // Phần đầu trang chi tiết bảy nhóm giải pháp: ảnh thiên về công nghệ (Unsplash, giấy phép miễn phí).
  // Tách khỏi khóa theo slug ở trên để thẻ giải pháp trên trang chủ giữ ảnh di tích thật.
  'hero-so-hoa-di-san': { src: u('1612888077748-00e3a1bd7aad'), vi: 'Người cầm máy tính bảng xem bản quét 3D của một vật thể', en: 'A person holding a tablet showing a 3D scan of an object' },
  'hero-co-so-du-lieu': { src: u('1564457461758-8ff96e439e83'), vi: 'Phòng máy chủ sáng sủa với các dãy tủ đen và hệ thống cáp phía trên', en: 'A bright server room with rows of black cabinets and overhead cabling' },
  'hero-trai-nghiem-360-3d': { src: u('1554474051-0256b98c36f8'), vi: 'Khách tham quan đeo kính thực tế ảo tại một không gian trưng bày', en: 'Visitors wearing virtual reality headsets at an exhibition' },
  'hero-ban-sao-so': { src: u('1644158767445-79390e879319'), vi: 'Mô hình khung dây 3D của các công trình trên nền tối', en: 'A 3D wireframe model of buildings on a dark background' },
  'hero-tri-tue-nhan-tao': { src: u('1677442135703-1787eea5ce01'), vi: 'Hình minh họa bộ não ghép từ mạch điện tử, tượng trưng cho trí tuệ nhân tạo', en: 'An illustration of a brain made of circuits, symbolising artificial intelligence' },
  'hero-noi-dung-van-hoa': { src: u('1757845524683-611470b2d7ce'), vi: 'Bàn dựng phim với máy quay, ống kính và màn hình', en: 'A film editing desk with cameras, lenses and monitors' },
  'hero-du-lich-di-san': { src: u('1548345680-f5475ea5df84'), vi: 'Tay cầm điện thoại mở bản đồ chỉ đường', en: 'A hand holding a phone showing a map with directions' },

  // Bốn nhóm khách hàng
  audHeritage: { src: '/images/du-an/binh-minh-le-hoi.webp', vi: 'Đoàn rước kiệu trong lễ hội Bình Đà', en: 'A palanquin procession at the Binh Da festival' },
  audCraft: { src: u('1795016479669-f34248336598'), vi: 'Người thợ kiểm tra bình gốm trong xưởng', en: 'A craftsman checking a ceramic vase in his workshop' },
  audAuthority: { src: u('1758691737083-0e7fdbde0f05'), vi: 'Hai người cùng rà soát tài liệu', en: 'Two people reviewing documents together' },
  travellers: { src: u('1701397955184-a65af828f90a'), vi: 'Du khách dạo phố cổ', en: 'Travellers walking through an old town' },

  // Trang Giới thiệu: khung hình từ video giới thiệu công ty (giây 7.8, 21.6, 7, 6), đã cắt bỏ logo đóng trong video
  aboutRoom: { src: '/images/gioi-thieu/phong-hop-nam-kinh-2.webp', vi: 'Phòng họp của Nam Kinh, các thành viên trao đổi bên bàn làm việc', en: 'Nam Kinh team members talking around the meeting table', pos: '0% 50%' },
  aboutOffice: { src: '/images/gioi-thieu/doi-ngu-van-phong.webp', vi: 'Đội ngũ Nam Kinh làm việc tại văn phòng', en: 'The Nam Kinh team at work in the office' },
  aboutMember: { src: '/images/gioi-thieu/doi-ngu-thanh-vien.webp', vi: 'Một thành viên Nam Kinh trong buổi họp', en: 'A Nam Kinh team member in a meeting', pos: '45% 40%' },
  aboutTalk: { src: '/images/gioi-thieu/doi-ngu-trao-doi.webp', vi: 'Hai thành viên Nam Kinh trao đổi công việc', en: 'Two Nam Kinh team members discussing work' },
  // Nền phần đầu trang Dự án: văn phòng Namkinh Work Space (video giới thiệu công ty, giây 19.5; cắt dưới biển và logo đóng trong video)
  projectsBg: { src: '/images/gioi-thieu/nam-kinh-work-space.webp', vi: 'Đội ngũ Nam Kinh làm việc tại văn phòng Namkinh Work Space', en: 'The Nam Kinh team at work in the Namkinh Work Space office', pos: '50% 40%' },
  // Ảnh menu Dự án và Tin tức: khung hình từ video giới thiệu công ty (giây 11.6 và 5), cắt bỏ logo đóng trong video
  menuProjects: { src: '/images/gioi-thieu/nam-kinh-du-an-ban-ve.webp', vi: 'Kỹ sư xem bản vẽ công trình dạng 3D nổi tại công trường', en: 'An engineer viewing a floating 3D site plan at a construction site' },
  menuNews: { src: '/images/gioi-thieu/nam-kinh-tin-tuc.webp', vi: 'Nhân viên Nam Kinh làm việc với máy tính xách tay tại văn phòng', en: 'A Nam Kinh team member working on a laptop in the office' },

  // Dải kêu gọi liên hệ cuối trang
  cta: { src: '/images/du-an/dai-xuyen-dinh-co-che-quet.webp', vi: 'Bản quét dạng nét Đình Cổ Chế trên lưới số', en: 'A line scan of Co Che communal house on a digital grid' },
} satisfies Record<string, Pic>;

export type PhotoKey = keyof typeof photos;

/** Ảnh theo khóa, kèm mô tả (alt) đúng ngôn ngữ */
export function pic(key: PhotoKey, lang: Lang) {
  const p: Pic = photos[key];
  return { src: p.src, alt: p[lang], pos: p.pos };
}

/** Đường dẫn ảnh ở chiều rộng w (ảnh Unsplash được cắt và nén sẵn theo kích thước) */
export function sized(src: string, w: number) {
  return src.startsWith('https://images.unsplash.com/') ? `${src}?w=${w}&q=72&auto=format&fit=crop` : src;
}

/** srcset cho ảnh Unsplash; ảnh nội bộ trả về undefined */
export function srcset(src: string, widths = [480, 800, 1200, 1800]) {
  return src.startsWith('https://images.unsplash.com/') ? widths.map((w) => `${sized(src, w)} ${w}w`).join(', ') : undefined;
}
