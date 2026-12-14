// =============================================================
//  ẢNH CỦA WEBSITE – khai báo tập trung tại đây
//  Ảnh di sản lấy từ hai cổng di sản số Bình Minh, Đại Xuyên (public/images/du-an)
//  và ảnh chụp màn hình sản phẩm (public/images/san-pham). Không dùng ảnh stock (yêu cầu 12/2026),
//  trừ ảnh đầu trang chủ (yêu cầu 11/12/2026: ảnh du lịch trên mạng). Khi có ảnh thật của công ty: chép ảnh vào
//  public/images/... rồi thay giá trị src bằng '/images/ten-anh.jpg'.
//  Ngoại lệ thứ hai (14/12/2026): ảnh công nghệ từ Unsplash cho ba thẻ giải pháp trang chủ, trang Giải pháp, trang Giới thiệu.
// =============================================================
import type { Lang } from '../i18n';

type Pic = { src: string; vi: string; en: string; pos?: string };

export const photos = {
  // Ảnh bên phải phần đầu trang chủ: tàu leo núi Fansipan, Sa Pa (chọn 11/12/2026; trước đó Ngọ Môn, Tràng An).
  // Ảnh Unsplash miễn phí của Vivu Vietnam (unsplash.com/photos/W6ynUCrM_24), lưu bản nén ở /images/trang-chu.
  // Đã cắt bớt phần trời và mép phải (giữ 74% bề ngang bên trái, bỏ 25% phía trên) để đoàn tàu và tượng Phật
  // nằm ở vùng ảnh rõ, không lọt vào vùng mờ dần bên trái.
  homeHero: { src: '/images/trang-chu/tau-fansipan.webp', vi: 'Tàu leo núi lên đỉnh Fansipan, Sa Pa, giữa biển mây lúc bình minh', en: 'The mountain railway to the Fansipan summit in Sa Pa, above a sea of clouds at dawn', pos: '55% 50%' },
  // Ảnh phần Năng lực triển khai (trước đây: Công nghệ và con người) trên trang chủ
  homeTech: { src: '/images/du-an/dai-xuyen-san-dinh-co-che.webp', vi: 'Sân Đình Cổ Chế lát gạch đỏ lúc hoàng hôn', en: 'The red-brick yard of Co Che communal house at sunset', pos: '70% 55%' },

  // Dải chữ lớn "digital" ở trang chủ: ảnh tối để chữ trắng nổi rõ
  wordBand: { src: '/images/du-an/dai-xuyen-cham-khac.webp', vi: 'Cốn gỗ chạm rồng và hoành phi sơn son thếp vàng trong Đình Cổ Chế', en: 'Carved dragon beams and a gilded lacquer panel inside Co Che communal house', pos: '50% 40%' },

  // Ảnh menu Giới thiệu (và nền phần đầu trang Liên hệ): khung hình từ video giới thiệu công ty (giây 20.2), cắt bỏ biển chữ và logo đóng trong video
  team: { src: '/images/gioi-thieu/nam-kinh-van-phong.webp', vi: 'Đội ngũ Nam Kinh làm việc tại văn phòng', en: 'The Nam Kinh team at work in the office' },
  // Ảnh đầu trang Giới thiệu: khung hình cắt từ video giới thiệu công ty (Nam Kinh Group 30s, giây 2.6), đã cắt bỏ logo đóng trong video
  meeting: { src: '/images/gioi-thieu/nam-kinh-hop-nhom.webp', vi: 'Đội ngũ Nam Kinh họp nhóm trước bảng thành tích và màn hình số liệu', en: 'The Nam Kinh team in a meeting in front of a results board and a live data screen', pos: '55% 50%' },

  // Ba nhóm giải pháp (khóa = slug của giải pháp): ảnh thẻ giải pháp trên trang chủ.
  // Yêu cầu 14/12/2026: ảnh thiên hướng công nghệ lấy trên mạng (Unsplash, giấy phép Unsplash: dùng thương mại miễn phí);
  // thẻ hạ tầng dữ liệu là ảnh thuần công nghệ (3D), hai thẻ còn lại có người trong môi trường công nghệ.
  // Tác giả: Zack Walker (unsplash.com/photos/GM-FgNYBuo0), Sara Kurig (A2BIY-TUjuA), Sandisk (udRj4qXyAPs).
  'du-lieu-di-san': { src: '/images/trang-chu/giai-phap-ha-tang-3d.webp', vi: 'Hình dựng 3D các khối dữ liệu đỏ và đen xếp tầng', en: 'A 3D render of stacked red and black data blocks', pos: '50% 50%' },
  'trai-nghiem-so': { src: '/images/trang-chu/giai-phap-trai-nghiem-vr.webp', vi: 'Người xem đeo kính thực tế ảo trước màn hình dữ liệu', en: 'A visitor wearing a VR headset in front of a data display', pos: '50% 35%' },
  'kinh-te-di-san': { src: '/images/trang-chu/giai-phap-dung-phim.webp', vi: 'Biên tập viên dựng phim trên nhiều màn hình', en: 'An editor cutting video across several monitors', pos: '60% 50%' },
  // Trang Giải pháp (yêu cầu 14/12/2026: thêm ảnh công nghệ từ Unsplash): phần đầu trang và khối 05 giai đoạn.
  // svChain: Christina @ wocintechchat.com (unsplash.com/photos/glRqyWJgUeY). svHero: note thanun
  // (unsplash.com/photos/zNzzulArQdc). Đã loại: hai bức tượng đeo kính thực tế ảo; nhóm kỹ sư trước màn hình (chưa đủ chất công nghệ).
  svHero: { src: '/images/giai-phap/phong-trinh-chieu-so.webp', vi: 'Khách tham quan trong không gian trình chiếu số nhập vai', en: 'Visitors inside an immersive digital projection space', pos: '50% 50%' },
  svChain: { src: '/images/giai-phap/van-hanh-phong-may-chu.webp', vi: 'Kỹ sư làm việc với máy tính trong phòng máy chủ', en: 'An engineer working on a laptop in a server room', pos: '50% 40%' },
  // Trang Giới thiệu, phần Khác biệt (yêu cầu 14/12/2026): hạ tầng dữ liệu chung.
  // Ảnh Unsplash của Taylor Vick (unsplash.com/photos/M5tzZtFCOfs).
  aboutDiff: { src: '/images/gioi-thieu/ha-tang-du-lieu-cap-mang.webp', vi: 'Tủ mạng với dây cáp dữ liệu đấu nối gọn', en: 'A network cabinet with neatly patched data cables', pos: '50% 50%' },
  // Trang Giới thiệu, phần 3 giá trị mang lại (yêu cầu 14/12/2026): ảnh Unsplash của
  // Karen Grigorean (unsplash.com/photos/9D6UlCW38Ss)
  aboutValues: { src: '/images/gioi-thieu/gia-tri-man-hinh-cham.webp', vi: 'Người xem chạm vào màn hình lớn tra cứu kho ảnh số', en: 'A visitor browsing a digital image archive on a large touch screen', pos: '50% 50%' },
  // Ảnh bên cạnh bản minh họa trợ lý thuyết minh (components/AiDemo.astro)
  aiDemo: { src: '/images/du-an/binh-minh-phu-dieu.webp', vi: 'Bức giá tượng gỗ sơn son thếp vàng khắc Lạc Long Quân trong Hậu cung Đình Nội', en: 'The gilded wooden relief of Lac Long Quan in Dinh Noi’s inner sanctum', pos: '50% 30%' },

  // Phần đầu trang chi tiết ba nhóm giải pháp: ảnh thật từ dự án (yêu cầu 12/2026: không dùng ảnh stock).
  // Khác ảnh thẻ ở trên để thẻ giải pháp trên trang chủ và đầu trang chi tiết không trùng ảnh.
  'hero-du-lieu-di-san': { src: '/images/san-pham/binh-minh-ban-do.webp', vi: 'Bản đồ số 72 di tích xã Bình Minh với ranh giới xã và bộ lọc', en: 'The digital map of 72 sites in Binh Minh commune with boundary and filters', pos: '0% 0%' },
  'hero-trai-nghiem-so': { src: '/images/du-an/dai-xuyen-dinh-co-che.webp', vi: 'Toàn cảnh Đình Cổ Chế nhìn từ trên cao, ảnh flycam của tour tham quan ảo', en: 'Co Che communal house from above, drone imagery from the virtual tour' },
  'hero-kinh-te-di-san': { src: '/images/du-an/dai-xuyen-trong-quan.webp', vi: 'Tranh minh họa một canh hát trống quân giữa sân đình đêm trăng, nội dung trên cổng di sản Đại Xuyên', en: 'An illustration of a trong quan singing night in a communal-house yard, from the Dai Xuyen portal' },

  // Bốn nhóm khách hàng (trang Giải pháp): ảnh thật từ dự án
  audHeritage: { src: '/images/du-an/binh-minh-le-hoi.webp', vi: 'Lễ hội làng Bình Đà, xã Bình Minh', en: 'The Binh Da village festival, Binh Minh commune' },
  audCraft: { src: '/images/du-an/dai-xuyen-cham-khac.webp', vi: 'Cốn gỗ chạm rồng và hoành phi sơn son thếp vàng trong Đình Cổ Chế', en: 'Carved dragon beams and a gilded lacquer panel inside Co Che communal house' },
  audAuthority: { src: '/images/san-pham/dai-xuyen-danh-muc.webp', vi: 'Màn hình danh mục 74 di tích trên cổng di sản số Đại Xuyên', en: 'The 74-site register screen on the Dai Xuyen heritage portal', pos: '0% 0%' },
  // Ảnh đại diện các mục ở trang Dịch vụ (14/12/2026, theo yêu cầu: ảnh mới, chưa dùng ở đâu trên web).
  // Nguồn: Unsplash (giấy phép Unsplash: dùng miễn phí cả thương mại, không bắt buộc ghi nguồn), mã ảnh ghi ở cuối dòng.
  // Mục Đội ngũ & hợp tác giữ ảnh của công ty (aboutTalk).
  svcHero: { src: '/images/dich-vu/dich-vu-tong-quan.webp', vi: 'Hình 3D quả địa cầu bạc với các vòng quỹ đạo kết nối', en: 'A 3D silver globe circled by connecting orbit rings' }, // photo-1675015989084-f26c082c3bd3
  svcDestination: { src: '/images/dich-vu/diem-den-so.webp', vi: 'Du khách dùng điện thoại chụp những chiếc đèn lồng', en: 'A visitor photographing lanterns with a phone', pos: '50% 45%' }, // photo-1761150283855-9375ab7306b7
  svcConnect: { src: '/images/dich-vu/ket-noi-du-lich.webp', vi: 'Bàn tay cầm điện thoại đang mở một ứng dụng', en: 'A hand holding a phone with an app open' }, // photo-1770368787756-c02439ce475f
  svcSmart: { src: '/images/dich-vu/trai-nghiem-thong-minh.webp', vi: 'Bốn người đeo kính thực tế ảo trong phòng trưng bày', en: 'Four people wearing VR headsets in an exhibition room', pos: '50% 60%' }, // photo-1538388149542-5e24932d11a8
  svcManage: { src: '/images/dich-vu/quan-tri-bao-cao.webp', vi: 'Máy tính xách tay hiển thị bảng điều khiển với biểu đồ số liệu', en: 'A laptop showing a dashboard with data charts' }, // photo-1460925895917-afdab827c52f
  svcCommunity: { src: '/images/dich-vu/ke-mien-di-san.webp', vi: 'Cổng một công trình cổ giữa hàng cây', en: 'The gate of an old building among trees' }, // photo-1785144519481-bcfd37a710d8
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
