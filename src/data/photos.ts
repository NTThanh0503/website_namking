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
  // Ảnh nền phần Hệ sinh thái (trang chủ, tô xám bằng CSS): dãy tủ máy chủ trong trung tâm dữ liệu, gợi "nền tảng dữ liệu dùng chung"
  ecoTech: { src: u('1584169417032-d34e8d805e8b'), vi: 'Dãy tủ máy chủ trong một trung tâm dữ liệu', en: 'Rows of server racks in a data centre', pos: '50% 50%' },
  // Đồ họa kỹ thuật số nền trắng (gợn sóng điểm xanh, gợi đám mây điểm số hóa), John Sin / Unsplash
  heroTech: { src: u('1792592781953-8a6004b224d9'), vi: 'Đồ họa 3D: lớp điểm màu xanh gợn sóng trên nền trắng, gợi đám mây điểm khi số hóa', en: '3D graphic of a rippling layer of blue dots on white, evoking a digitization point cloud', pos: '50% 5%' },
  // Ảnh di tích thật (Đình Cổ Chế, Đại Xuyên)
  heroPlace: { src: '/images/du-an/dai-xuyen-dinh-co-che.webp', vi: 'Toàn cảnh Đình Cổ Chế bên hồ, mái ngói đỏ giữa làng và đồng ruộng, nhìn từ trên cao', en: 'Co Che communal house beside its lake, red tile roofs among the village and fields, from above', pos: '50% 50%' },
  heroGuest: { src: u('1595986630530-969786b19b4d'), vi: 'Một du khách mỉm cười khi xem điện thoại', en: 'A traveller smiling at her phone', pos: '50% 30%' },
  heroCraft: { src: u('1760894192884-37a7037200ba'), vi: 'Nghệ nhân làng gốm đang tạo hình trên bàn xoay', en: 'A potter shaping clay on a wheel', pos: '50% 50%' },

  // Hệ sinh thái: dữ liệu du lịch & kinh tế đêm
  nightCity: { src: u('1589394857527-07c9c14fc87f'), vi: 'Một thành phố Việt Nam về đêm nhìn từ trên cao, vệt đèn xe sáng trên cầu', en: 'A Vietnamese city at night from above, with light trails across a bridge' },

  // Dải chữ lớn "digital" ở trang chủ: ảnh tối để chữ trắng nổi rõ
  wordBand: { src: '/images/du-an/dai-xuyen-cham-khac.webp', vi: 'Cốn gỗ chạm rồng và hoành phi sơn son thếp vàng trong Đình Cổ Chế', en: 'Carved dragon beams and a gilded lacquer panel inside Co Che communal house', pos: '50% 40%' },

  // Giới thiệu
  // Ảnh menu Giới thiệu: khung hình từ video giới thiệu công ty (giây 20.2), cắt bỏ biển chữ và logo đóng trong video
  team: { src: '/images/gioi-thieu/nam-kinh-van-phong.webp', vi: 'Đội ngũ Nam Kinh làm việc tại văn phòng', en: 'The Nam Kinh team at work in the office' },
  teamWork: { src: u('1785902082866-384f1df89285'), vi: 'Đồng nghiệp cùng xem kế hoạch dự án', en: 'Colleagues reviewing a project plan' },
  // Ảnh đầu trang Giới thiệu: khung hình cắt từ video giới thiệu công ty (Nam Kinh Group 30s, giây 2.6), đã cắt bỏ logo đóng trong video
  meeting: { src: '/images/gioi-thieu/nam-kinh-hop-nhom.webp', vi: 'Đội ngũ Nam Kinh họp nhóm trước bảng thành tích và màn hình số liệu', en: 'The Nam Kinh team in a meeting in front of a results board and a live data screen', pos: '55% 50%' },
  laptop: { src: '/images/du-an/dai-xuyen-cham-khac.webp', vi: 'Cốn gỗ chạm rồng và hoành phi sơn son thếp vàng trong Đình Cổ Chế', en: 'Carved dragon beams and a gilded lacquer panel inside Co Che communal house', pos: '40% 50%' },

  // Phần đầu trang Dự án: bản đồ số 72 di tích (ảnh chụp giao diện)
  projectsHero: { src: '/images/san-pham/binh-minh-ban-do.webp', vi: 'Bản đồ số 72 di tích xã Bình Minh với ranh giới xã và bộ lọc', en: 'The digital map of 72 sites in Binh Minh commune with boundary and filters', pos: '0% 0%' },

  // Bảy nhóm giải pháp (khóa = slug của giải pháp). Ảnh trong /images là ảnh thật từ dự án.
  'so-hoa-di-san': { src: '/images/du-an/binh-minh-dai-bai.webp', vi: 'Hương án gian giữa Đại bái Đình Nội, trích từ ảnh panorama số hóa', en: 'The central altar of Dinh Noi’s worship hall, taken from the digitized panorama' },
  'co-so-du-lieu': { src: '/images/san-pham/dai-xuyen-danh-muc.webp', vi: 'Màn hình danh mục 74 di tích trên cổng di sản số Đại Xuyên', en: 'The 74-site register screen on the Dai Xuyen heritage portal', pos: '0% 0%' },
  'trai-nghiem-360-3d': { src: '/images/san-pham/dai-xuyen-tour-360.webp', vi: 'Màn hình bắt đầu tour 360° Đình Cổ Chế, chọn tham quan theo lộ trình hoặc tự do', en: 'The start screen of the Co Che 360° tour: guided route or free exploration' },
  'ban-sao-so': { src: '/images/du-an/binh-minh-den-vi.webp', vi: 'Tòa Tiền tế Đền Vĩ nhìn từ sân đền', en: 'The front hall of Vi Temple seen from the courtyard' },
  'tri-tue-nhan-tao': { src: '/images/du-an/binh-minh-phu-dieu.webp', vi: 'Bức giá tượng gỗ sơn son thếp vàng khắc Lạc Long Quân trong Hậu cung Đình Nội, Bảo vật quốc gia', en: 'The gilded wooden relief of Lac Long Quan in Dinh Noi’s inner sanctum, a National Treasure', pos: '50% 30%' },
  'noi-dung-van-hoa': { src: '/images/du-an/dai-xuyen-trong-quan.webp', vi: 'Tranh minh họa một canh hát trống quân giữa sân đình đêm trăng, nội dung trên cổng di sản Đại Xuyên', en: 'An illustration of a trong quan singing night in a communal-house yard, from the Dai Xuyen portal' },
  'du-lich-di-san': { src: '/images/du-an/dai-xuyen-san-dinh-co-che.webp', vi: 'Sân Đình Cổ Chế lát gạch đỏ lúc hoàng hôn', en: 'The red-brick yard of Co Che communal house at sunset' },

  // Bốn nhóm khách hàng
  audHeritage: { src: '/images/du-an/binh-minh-le-hoi.webp', vi: 'Đoàn rước kiệu trong lễ hội Bình Đà', en: 'A palanquin procession at the Binh Da festival' },
  audCraft: { src: u('1795016479669-f34248336598'), vi: 'Người thợ kiểm tra bình gốm trong xưởng', en: 'A craftsman checking a ceramic vase in his workshop' },
  audStay: { src: u('1735704070885-6e0d1506ed1a'), vi: 'Chủ nhà đứng ở cửa một ngôi nhà truyền thống', en: 'A host standing in the doorway of a traditional house', pos: '50% 30%' },
  audAuthority: { src: u('1758691737083-0e7fdbde0f05'), vi: 'Hai người cùng rà soát tài liệu', en: 'Two people reviewing documents together' },
  travellers: { src: u('1701397955184-a65af828f90a'), vi: 'Du khách dạo phố cổ', en: 'Travellers walking through an old town' },

  // Mô hình triển khai mẫu
  // Ảnh menu Dự án và Tin tức: khung hình từ video giới thiệu công ty (giây 11.6 và 5), cắt bỏ logo đóng trong video
  // Trang Giới thiệu: khung hình từ video giới thiệu công ty (giây 7.8, 21.6, 7, 6), đã cắt bỏ logo đóng trong video
  aboutRoom: { src: '/images/gioi-thieu/phong-hop-nam-kinh-2.webp', vi: 'Phòng họp của Nam Kinh, các thành viên trao đổi bên bàn làm việc', en: 'Nam Kinh team members talking around the meeting table', pos: '0% 50%' },
  aboutOffice: { src: '/images/gioi-thieu/doi-ngu-van-phong.webp', vi: 'Đội ngũ Nam Kinh làm việc tại văn phòng', en: 'The Nam Kinh team at work in the office' },
  aboutMember: { src: '/images/gioi-thieu/doi-ngu-thanh-vien.webp', vi: 'Một thành viên Nam Kinh trong buổi họp', en: 'A Nam Kinh team member in a meeting', pos: '45% 40%' },
  aboutTalk: { src: '/images/gioi-thieu/doi-ngu-trao-doi.webp', vi: 'Hai thành viên Nam Kinh trao đổi công việc', en: 'Two Nam Kinh team members discussing work' },
  // Nền phần đầu trang Dự án: văn phòng Namkinh Work Space (video giới thiệu công ty, giây 19.5; cắt dưới biển và logo đóng trong video)
  projectsBg: { src: '/images/gioi-thieu/nam-kinh-work-space.webp', vi: 'Đội ngũ Nam Kinh làm việc tại văn phòng Namkinh Work Space', en: 'The Nam Kinh team at work in the Namkinh Work Space office', pos: '50% 40%' },
  menuProjects: { src: '/images/gioi-thieu/nam-kinh-du-an-ban-ve.webp', vi: 'Kỹ sư xem bản vẽ công trình dạng 3D nổi tại công trường', en: 'An engineer viewing a floating 3D site plan at a construction site' },
  menuNews: { src: '/images/gioi-thieu/nam-kinh-tin-tuc.webp', vi: 'Nhân viên Nam Kinh làm việc với máy tính xách tay tại văn phòng', en: 'A Nam Kinh team member working on a laptop in the office' },
  projHeritage: { src: '/images/du-an/binh-minh-dinh-ngoai.webp', vi: 'Đình Ngoại Bình Đà nhìn từ trên cao', en: 'Dinh Ngoai communal house in Binh Da, from above' },
  projCraft: { src: u('1635320155108-d72c728418fa'), vi: 'Nghệ nhân bên chồng sản phẩm đan lát thủ công', en: 'An artisan beside stacks of handwoven baskets' },
  projMuseum: { src: u('1680869839348-4c76c37ce0e0'), vi: 'Khách tham quan đi qua phòng trưng bày', en: 'Visitors walking through a gallery' },
  projStay: { src: u('1746292871713-c119100ac830'), vi: 'Du khách dạo qua một cửa hàng phủ hoa ở phố cổ', en: 'People strolling past a flower-covered shop in an old town' },
  projEco: { src: u('1722987170598-556327f43fc7'), vi: 'Du khách trải nghiệm thuyền thúng trên sông', en: 'Travellers riding basket boats on a river' },
  projMap: { src: '/images/san-pham/binh-minh-ban-do.webp', vi: 'Màn hình bản đồ số 72 di tích xã Bình Minh với ranh giới xã', en: 'The digital map of 72 heritage sites in Binh Minh commune with its boundary', pos: '0% 0%' },

  // Tin tức
  newsPhone: { src: '/images/du-an/binh-minh-le-hoi.webp', vi: 'Đoàn rước kiệu trong lễ hội Bình Đà', en: 'A palanquin procession at the Binh Da festival' },
  newsCommunity: { src: u('1772210512850-8e22b3e523ea'), vi: 'Người mặc trang phục truyền thống đi dạo trước tường cổ', en: 'People in traditional dress walking by an old wall' },

  // Kêu gọi liên hệ, trang Liên hệ
  cta: { src: '/images/du-an/dai-xuyen-dinh-co-che-quet.webp', vi: 'Bản quét dạng nét Đình Cổ Chế trên lưới số', en: 'A line scan of Co Che communal house on a digital grid' },
  contact: { src: '/images/du-an/dai-xuyen-dinh-kim-quy.webp', vi: 'Mặt chính Đình Kim Quy mái ngói, hai đèn đá trước thềm, lúc hoàng hôn', en: 'The front of Kim Quy communal house with two stone lanterns, at sunset' },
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
