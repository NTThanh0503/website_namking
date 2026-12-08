// =============================================================
//  ẢNH CỦA WEBSITE – khai báo tập trung tại đây
//  Hiện là ảnh minh họa từ Unsplash (giấy phép Unsplash: dùng miễn phí,
//  kể cả mục đích thương mại). Khi có ảnh thật của công ty: chép ảnh vào
//  public/images/... rồi thay giá trị src bằng '/images/ten-anh.jpg'.
// =============================================================
import type { Lang } from '../i18n';

type Pic = { src: string; vi: string; en: string; pos?: string };
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  // Ba ô ảnh phần đầu trang chủ (theo khẩu hiệu)
  heroPlace: { src: u('1748102289437-ce4aa1888675'), vi: 'Vịnh biển Việt Nam xanh ngọc với những đảo đá vôi nhìn từ trên cao', en: 'A turquoise Vietnamese bay with limestone islands, seen from above', pos: '50% 60%' },
  heroGuest: { src: u('1595986630530-969786b19b4d'), vi: 'Một du khách mỉm cười khi xem điện thoại', en: 'A traveller smiling at her phone', pos: '50% 30%' },
  heroCraft: { src: u('1760894192884-37a7037200ba'), vi: 'Nghệ nhân làng gốm đang tạo hình trên bàn xoay', en: 'A potter shaping clay on a wheel', pos: '50% 50%' },

  // Hệ sinh thái: dữ liệu du lịch & kinh tế đêm
  nightCity: { src: u('1589394857527-07c9c14fc87f'), vi: 'Một thành phố Việt Nam về đêm nhìn từ trên cao, vệt đèn xe sáng trên cầu', en: 'A Vietnamese city at night from above, with light trails across a bridge' },

  // Dải chữ lớn "digital" ở trang chủ: ảnh tối để chữ trắng nổi rõ
  wordBand: { src: u('1748271151446-0013c0bc7061'), vi: 'Sông Hoài ở phố cổ Hội An về đêm với đèn hoa đăng', en: 'The Hoai River in Hoi An at night, dotted with floating lanterns', pos: '50% 70%' },

  // Giới thiệu
  team: { src: u('1531538512164-e6c51ea63d20'), vi: 'Nhóm làm việc trao đổi quanh máy tính xách tay', en: 'A team discussing work around a laptop' },
  teamWork: { src: u('1785902082866-384f1df89285'), vi: 'Đồng nghiệp cùng xem kế hoạch dự án', en: 'Colleagues reviewing a project plan' },
  meeting: { src: u('1758691737278-3af15b37af48'), vi: 'Buổi làm việc với đối tác', en: 'A working session with a partner' },
  laptop: { src: u('1531538606174-0f90ff5dce83'), vi: 'Hai người cùng làm việc trên máy tính', en: 'Two people working on a laptop' },

  // Ba giải pháp
  'diem-den-so': { src: u('1767603087616-b7620d39a42f'), vi: 'Nhóm du khách mặc áo dài trước một công trình cổ', en: 'Visitors in ao dai in front of a historic building', pos: '50% 35%' },
  'ket-noi-du-lich': { src: u('1683014645709-947d8b0a2b54'), vi: 'Du khách đội nón dùng điện thoại để đặt trải nghiệm', en: 'A traveller in a hat booking on her phone', pos: '50% 30%' },
  'trai-nghiem-so': { src: u('1637578035851-c5b169722de1'), vi: 'Khách tham quan trong một bảo tàng', en: 'Visitors inside a museum' },

  // Bốn nhóm khách hàng
  audHeritage: { src: u('1744364488201-8c4f61482814'), vi: 'Du khách đi vào cổng một ngôi đền', en: 'Visitors walking towards a temple entrance' },
  audCraft: { src: u('1795016479669-f34248336598'), vi: 'Người thợ kiểm tra bình gốm trong xưởng', en: 'A craftsman checking a ceramic vase in his workshop' },
  audStay: { src: u('1735704070885-6e0d1506ed1a'), vi: 'Chủ nhà đứng ở cửa một ngôi nhà truyền thống', en: 'A host standing in the doorway of a traditional house', pos: '50% 30%' },
  audAuthority: { src: u('1758691737083-0e7fdbde0f05'), vi: 'Hai người cùng rà soát tài liệu', en: 'Two people reviewing documents together' },
  travellers: { src: u('1701397955184-a65af828f90a'), vi: 'Du khách dạo phố cổ', en: 'Travellers walking through an old town' },

  // Mô hình triển khai mẫu
  projHeritage: { src: u('1653610484519-9ff7517001d4'), vi: 'Du khách trước một di tích', en: 'Visitors in front of a historic site' },
  projCraft: { src: u('1635320155108-d72c728418fa'), vi: 'Nghệ nhân bên chồng sản phẩm đan lát thủ công', en: 'An artisan beside stacks of handwoven baskets' },
  projMuseum: { src: u('1680869839348-4c76c37ce0e0'), vi: 'Khách tham quan đi qua phòng trưng bày', en: 'Visitors walking through a gallery' },
  projStay: { src: u('1746292871713-c119100ac830'), vi: 'Du khách dạo qua một cửa hàng phủ hoa ở phố cổ', en: 'People strolling past a flower-covered shop in an old town' },
  projEco: { src: u('1722987170598-556327f43fc7'), vi: 'Du khách trải nghiệm thuyền thúng trên sông', en: 'Travellers riding basket boats on a river' },
  projMap: { src: u('1722706202511-8743d7b34794'), vi: 'Phố cổ treo đèn lồng', en: 'An old town street hung with lanterns' },

  // Tin tức
  newsPhone: { src: u('1573911932098-5e3e90f59f15'), vi: 'Du khách chụp ảnh bằng điện thoại', en: 'A traveller taking a photo with her phone' },
  newsCommunity: { src: u('1772210512850-8e22b3e523ea'), vi: 'Người mặc trang phục truyền thống đi dạo trước tường cổ', en: 'People in traditional dress walking by an old wall' },

  // Kêu gọi liên hệ, trang Liên hệ
  cta: { src: u('1531539427495-97c44a449837'), vi: 'Đồng nghiệp trao đổi và cười vui trong văn phòng', en: 'Colleagues talking and laughing in the office' },
  contact: { src: u('1790597035289-15317670b9f7'), vi: 'Chuyên viên tư vấn nghe điện thoại tại bàn làm việc', en: 'A consultant on the phone at her desk' },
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
