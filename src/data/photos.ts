// =============================================================
//  ẢNH CỦA WEBSITE – khai báo tập trung tại đây
//  Ảnh di sản lấy từ hai cổng di sản số Bình Minh, Đại Xuyên (public/images/du-an)
//  và ảnh chụp màn hình sản phẩm (public/images/san-pham). Không dùng ảnh stock (yêu cầu 12/2026),
//  trừ ảnh đầu trang chủ (yêu cầu 11/12/2026: ảnh du lịch trên mạng). Khi có ảnh thật của công ty: chép ảnh vào
//  public/images/... rồi thay giá trị src bằng '/images/ten-anh.jpg'.
// =============================================================
import type { Lang } from '../i18n';

type Pic = { src: string; vi: string; en: string; pos?: string };

export const photos = {
  // Ảnh bên phải phần đầu trang chủ: tàu leo núi Fansipan, Sa Pa (chọn 11/12/2026; trước đó Ngọ Môn, Tràng An).
  // Ảnh Unsplash miễn phí của Vivu Vietnam (unsplash.com/photos/W6ynUCrM_24), lưu bản nén ở /images/trang-chu.
  // Đã cắt bớt phần trời và mép phải (giữ 74% bề ngang bên trái, bỏ 25% phía trên) để đoàn tàu và tượng Phật
  // nằm ở vùng ảnh rõ, không lọt vào vùng mờ dần bên trái.
  homeHero: { src: '/images/trang-chu/tau-fansipan.webp', vi: 'Tàu leo núi lên đỉnh Fansipan, Sa Pa, giữa biển mây lúc bình minh', en: 'The mountain railway to the Fansipan summit in Sa Pa, above a sea of clouds at dawn', pos: '55% 50%' },
  // Ảnh phần Công nghệ và con người trên trang chủ
  homeTech: { src: '/images/du-an/dai-xuyen-san-dinh-co-che.webp', vi: 'Sân Đình Cổ Chế lát gạch đỏ lúc hoàng hôn', en: 'The red-brick yard of Co Che communal house at sunset', pos: '70% 55%' },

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
  'tri-tue-nhan-tao': { src: '/images/du-an/binh-minh-phu-dieu.webp', vi: 'Bức giá tượng gỗ sơn son thếp vàng khắc Lạc Long Quân trong Hậu cung Đình Nội', en: 'The gilded wooden relief of Lac Long Quan in Dinh Noi’s inner sanctum', pos: '50% 30%' },
  'noi-dung-van-hoa': { src: '/images/du-an/dai-xuyen-trong-quan.webp', vi: 'Tranh minh họa một canh hát trống quân giữa sân đình đêm trăng, nội dung trên cổng di sản Đại Xuyên', en: 'An illustration of a trong quan singing night in a communal-house yard, from the Dai Xuyen portal' },
  'du-lich-di-san': { src: '/images/du-an/dai-xuyen-san-dinh-co-che.webp', vi: 'Sân Đình Cổ Chế lát gạch đỏ lúc hoàng hôn', en: 'The red-brick yard of Co Che communal house at sunset' },

  // Phần đầu trang chi tiết bảy nhóm giải pháp: ảnh thật từ dự án (yêu cầu 12/2026: không dùng ảnh stock).
  // Tách khỏi khóa theo slug ở trên để thẻ giải pháp trên trang chủ và đầu trang chi tiết không trùng ảnh.
  'hero-so-hoa-di-san': { src: '/images/du-an/binh-minh-dinh-noi.webp', vi: 'Đình Nội và ao sen nhìn từ trên cao, ảnh flycam chụp khi số hóa di tích xã Bình Minh', en: 'Dinh Noi communal house and its lotus pond from above, a drone shot taken while digitizing Binh Minh’s heritage' },
  'hero-co-so-du-lieu': { src: '/images/san-pham/binh-minh-ban-do.webp', vi: 'Bản đồ số 72 di tích xã Bình Minh với ranh giới xã và bộ lọc', en: 'The digital map of 72 sites in Binh Minh commune with boundary and filters', pos: '0% 0%' },
  'hero-trai-nghiem-360-3d': { src: '/images/du-an/dai-xuyen-dinh-co-che.webp', vi: 'Toàn cảnh Đình Cổ Chế nhìn từ trên cao, ảnh flycam của tour tham quan ảo', en: 'Co Che communal house from above, drone imagery from the virtual tour' },
  'hero-ban-sao-so': { src: '/images/du-an/dai-xuyen-dinh-co-che-quet.webp', vi: 'Bản quét dạng nét Đình Cổ Chế trên lưới số', en: 'A line scan of Co Che communal house on a digital grid' },
  'hero-tri-tue-nhan-tao': { src: '/images/video/phim-ai-le-mat.webp', vi: 'Khung hình phim minh họa dựng bằng AI về truyền thuyết giao long Lệ Mật', en: 'A frame from the AI-made illustrative film about the Le Mat water-dragon legend' },
  'hero-noi-dung-van-hoa': { src: '/images/video/cam-nang-di-san-binh-minh.webp', vi: 'Khung hình video Cẩm nang di sản xã Bình Minh', en: 'A frame from the Binh Minh heritage handbook video' },
  'hero-du-lich-di-san': { src: '/images/du-an/binh-minh-le-hoi.webp', vi: 'Lễ hội làng Bình Đà, xã Bình Minh', en: 'The Binh Da village festival, Binh Minh commune' },

  // Bốn nhóm khách hàng (trang Giải pháp): ảnh thật từ dự án
  audHeritage: { src: '/images/du-an/binh-minh-le-hoi.webp', vi: 'Lễ hội làng Bình Đà, xã Bình Minh', en: 'The Binh Da village festival, Binh Minh commune' },
  audCraft: { src: '/images/du-an/dai-xuyen-cham-khac.webp', vi: 'Cốn gỗ chạm rồng và hoành phi sơn son thếp vàng trong Đình Cổ Chế', en: 'Carved dragon beams and a gilded lacquer panel inside Co Che communal house' },
  audAuthority: { src: '/images/san-pham/dai-xuyen-danh-muc.webp', vi: 'Màn hình danh mục 74 di tích trên cổng di sản số Đại Xuyên', en: 'The 74-site register screen on the Dai Xuyen heritage portal', pos: '0% 0%' },
  travellers: { src: '/images/du-an/dai-xuyen-dinh-kim-quy.webp', vi: 'Mặt chính Đình Kim Quy lúc hoàng hôn', en: 'The front of Kim Quy communal house at sunset' },

  // Trang Giới thiệu: khung hình từ video giới thiệu công ty (giây 7.8, 21.6, 7, 6), đã cắt bỏ logo đóng trong video
  aboutRoom: { src: '/images/gioi-thieu/phong-hop-nam-kinh-2.webp', vi: 'Phòng họp của Nam Kinh, các thành viên trao đổi bên bàn làm việc', en: 'Nam Kinh team members talking around the meeting table', pos: '0% 50%' },
  aboutOffice: { src: '/images/gioi-thieu/nam-kinh-thuyet-trinh.webp', vi: 'Một buổi trình bày số liệu tại phòng họp Nam Kinh', en: 'A data presentation in the Nam Kinh meeting room' },
  aboutMember: { src: '/images/gioi-thieu/doi-ngu-thanh-vien.webp', vi: 'Một thành viên Nam Kinh trong buổi họp', en: 'A Nam Kinh team member in a meeting', pos: '45% 40%' },
  aboutTalk: { src: '/images/gioi-thieu/doi-ngu-trao-doi.webp', vi: 'Hai thành viên Nam Kinh trao đổi công việc', en: 'Two Nam Kinh team members discussing work' },
  // Nền phần đầu trang Dự án: văn phòng Namkinh Work Space (video giới thiệu công ty, giây 19.5; cắt dưới biển và logo đóng trong video)
  projectsBg: { src: '/images/gioi-thieu/nam-kinh-lap-trinh.webp', vi: 'Nhóm lập trình Nam Kinh làm việc tại văn phòng', en: 'The Nam Kinh development team at work in the office', pos: '50% 40%' },
  // Ảnh menu Dự án và Tin tức: khung hình từ video giới thiệu công ty (giây 11.6 và 5), cắt bỏ logo đóng trong video
  menuProjects: { src: '/images/gioi-thieu/nam-kinh-du-an-ban-ve.webp', vi: 'Kỹ sư xem bản vẽ công trình dạng 3D nổi tại công trường', en: 'An engineer viewing a floating 3D site plan at a construction site' },
  menuNews: { src: '/images/gioi-thieu/nam-kinh-tin-tuc.webp', vi: 'Nhân viên Nam Kinh làm việc với máy tính xách tay tại văn phòng', en: 'A Nam Kinh team member working on a laptop in the office', pos: '35% 25%' },

  // Ảnh đầu trang Tin tức và cột ảnh trang Liên hệ: khung hình từ video gốc của công ty (Drive "Source": C0055, C0022), đã chỉnh màu
  newsHero: { src: '/images/gioi-thieu/nam-kinh-lam-viec.webp', vi: 'Thành viên Nam Kinh làm việc với máy tính xách tay trong phòng họp', en: 'A Nam Kinh team member working on a laptop in the meeting room', pos: '55% 35%' },
  contactSide: { src: '/images/gioi-thieu/nam-kinh-bang-thanh-tich.webp', vi: 'Bên bảng thành tích tại văn phòng Nam Kinh', en: 'Beside the results board at the Nam Kinh office', pos: '45% 30%' },

  // Dải kêu gọi liên hệ cuối trang
  // (yêu cầu 12/2026: ảnh Đình Cổ Chế chỉ dùng ở nơi liên quan, không lặp ở cuối mọi trang)
  cta: { src: '/images/gioi-thieu/nam-kinh-ban-phim.webp', vi: 'Đôi tay gõ bàn phím tại bàn làm việc của Nam Kinh', en: 'Hands typing on a keyboard at a Nam Kinh desk' },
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
