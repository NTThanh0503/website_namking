// =============================================================
//  TOÀN BỘ THÔNG TIN CÔNG TY NẰM Ở FILE NÀY
//  Sửa tên, số điện thoại, dịch vụ, dự án... tại đây là cả website
//  tự cập nhật. Nội dung bám theo tài liệu "Chiến lược thương hiệu và
//  hệ sinh thái sản phẩm Nam Kinh Digital 2027–2029".
//  Dự án hiện là MÔ HÌNH TRIỂN KHAI MẪU (minh họa), chưa phải dự án đã bàn giao.
// =============================================================
import { photos } from './photos';

// Địa điểm văn phòng cho nút "Chỉ đường" (ghi giống địa chỉ Google Maps hiển thị để ghim chính xác)
const mapQuery = '158 P. Chùa Láng, Láng, Hà Nội';

export const company = {
  name: 'NAM KINH GROUP',
  // Thương hiệu công nghệ du lịch của tập đoàn
  brand: 'Nam Kinh Digital',
  // Thương hiệu cộng đồng do Nam Kinh Digital phát triển và vận hành
  community: 'Kể Miền Di Sản',
  // Tên pháp lý đầy đủ (hiện ở chân trang): sửa đúng theo giấy phép kinh doanh, vd: 'Công ty TNHH ...'
  legalName: 'NAM KINH GROUP',
  positioning: 'Nền tảng Số hóa & Kết nối Kinh doanh Du lịch',
  tagline: 'Số hóa điểm đến – Kết nối trải nghiệm – Gia tăng giá trị',
  description:
    'Nam Kinh Digital – thương hiệu công nghệ du lịch của NAM KINH GROUP – đưa điểm đến và dịch vụ du lịch lên môi trường số.',
  phone: '0900 000 000',
  phoneHref: 'tel:+84900000000',
  hotline: '1900 0000',
  email: 'lienhe@example.com',
  address: '158 Chùa Láng, Quận Ba Đình, TP. Hà Nội',
  hours: 'Thứ 2 – Thứ 7, 8:30 – 17:30',
  taxCode: '0300000000',
  // Link nhúng CHÍNH THỨC: Google Maps → tìm địa chỉ → Chia sẻ → Nhúng bản đồ → copy phần src="..."
  // (link dạng /maps?q=...&output=embed bị Google chặn trên một số điện thoại)
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.2466603034454!2d105.80055879999999!3d21.0228143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab5cbba0580d%3A0x97078b7d5e123009!2zMTU4IFAuIENow7lhIEzDoW5nLCBMw6FuZywgSMOgIE7hu5lpLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1794887977863!5m2!1svi!2s',
  // Mở Google Maps (ứng dụng trên điện thoại) và chỉ đường từ vị trí hiện tại đến văn phòng
  mapDirections: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
  socials: [
    { name: 'Facebook Nam Kinh Digital', href: 'https://facebook.com/', icon: 'facebook' },
    { name: 'Zalo', href: 'https://zalo.me/', icon: 'zalo' },
    { name: 'YouTube', href: 'https://youtube.com/', icon: 'youtube' },
    { name: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' },
  ],
  // Lấy access key miễn phí tại https://web3forms.com (nhập email nhận tin)
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
};

export const nav = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Giới thiệu', href: '/gioi-thieu' },
  { label: 'Giải pháp', href: '/giai-phap' },
  { label: 'Dự án', href: '/du-an' },
  { label: 'Tin tức', href: '/tin-tuc' },
  { label: 'Liên hệ', href: '/lien-he' },
];

export type Service = {
  slug: 'diem-den-so' | 'ket-noi-du-lich' | 'trai-nghiem-so';
  name: string;
  title: string;
  short: string;
  intro: string;
  icon: string;
  tone: 'lagoon' | 'jade' | 'lantern';
  features: { title: string; text: string }[];
  outcomes: string[];
  forWho: string[];
  proof?: string; // dự án thật đã dùng giải pháp này (hiện dưới mô tả, dẫn sang trang Dự án)
};

// Ba giải pháp thương mại chính (mỗi giải pháp có trang chi tiết /giai-phap/<slug>)
export const services: Service[] = [
  {
    slug: 'diem-den-so',
    name: 'Điểm Đến Số',
    title: 'Nam Kinh Điểm Đến Số – Số hóa điểm đến',
    short:
      'Đưa hình ảnh, không gian và câu chuyện của điểm đến lên môi trường số.',
    intro:
      'Chúng tôi số hóa không gian, tư liệu và câu chuyện của điểm đến thành ảnh 360°, website, bản đồ số và thuyết minh đa ngôn ngữ. Du khách khám phá được trước chuyến đi, ngay tại chỗ hay sau khi về; ban quản lý có một kênh chính thức để giới thiệu và tự cập nhật nội dung.',
    icon: 'scan',
    tone: 'lagoon',
    features: [
      { title: 'Ảnh 360° & tham quan ảo', text: 'Chụp và dựng tour ảo toàn bộ không gian, từ cổng vào đến từng gian thờ, kèm điểm chú thích trên ảnh. Tour nhúng được vào website, Google Maps và mạng xã hội, để du khách xem trước rồi quyết định đến.' },
      { title: 'Website & bản đồ số điểm đến', text: 'Website riêng của điểm đến, chạy tốt trên điện thoại, kèm bản đồ tương tác chỉ lối đi, điểm tham quan và tiện ích. Ban quản lý tự sửa nội dung, thêm tin bài và sự kiện mà không cần đến lập trình viên.' },
      { title: 'Thuyết minh đa ngôn ngữ qua QR/NFC', text: 'Đặt mã QR hoặc thẻ NFC tại từng điểm; du khách quét bằng điện thoại để nghe hoặc đọc thuyết minh bằng ngôn ngữ của mình. Không cần cài ứng dụng, không cần thuê thêm thuyết minh viên cho mỗi đoàn khách.' },
      { title: 'Số hóa tư liệu & mô hình 3D', text: 'Chụp, quét và hệ thống hóa sắc phong, văn bia, hiện vật thành kho tư liệu số dễ tra cứu. Với hiện vật hay công trình quan trọng, chúng tôi dựng mô hình 3D để trưng bày trực tuyến và lưu giữ lâu dài.' },
    ],
    outcomes: [
      'Du khách tìm hiểu, trải nghiệm điểm đến từ xa hoặc ngay tại chỗ',
      'Lịch sử, văn hóa được kể đầy đủ bằng nhiều ngôn ngữ',
      'Ban quản lý chủ động cập nhật nội dung và xem báo cáo tương tác',
    ],
    forWho: ['Di tích lịch sử, bảo tàng, nhà cổ', 'Làng nghề, không gian văn hóa, khu du lịch', 'Ban quản lý và cơ quan quản lý du lịch địa phương'],
    proof: 'Đã triển khai: cổng di sản số xã Bình Minh và xã Đại Xuyên',
  },
  {
    slug: 'ket-noi-du-lich',
    name: 'Kết Nối Du Lịch',
    title: 'Nam Kinh Kết Nối Du Lịch – Nền tảng kinh doanh điểm đến',
    short:
      'Phần mềm thuê bao: du khách đặt dịch vụ trực tuyến, chủ điểm đến quản lý đơn và doanh thu.',
    intro:
      'Biến sự quan tâm của du khách thành đơn đặt chỗ: du khách xem, chọn và đặt ngay trên trang của điểm đến, đơn tự chuyển đến chủ điểm đến. Chủ điểm đến quản lý dịch vụ, khách và doanh thu trên một màn hình, trả phí thuê bao theo tháng thay vì đầu tư phần mềm riêng.',
    icon: 'ticket',
    tone: 'jade',
    features: [
      { title: 'Trang đặt dịch vụ cho du khách', text: 'Du khách xem ảnh, tour 360°, giá và lịch còn trống, chọn ngày giờ và số người rồi gửi đặt chỗ trong vài bước. Trang hiển thị tốt trên điện thoại và có nhiều ngôn ngữ cho khách quốc tế.' },
      { title: 'Tài khoản quản trị cho nhà cung cấp', text: 'Mỗi nhà cung cấp có tài khoản riêng để quản lý dịch vụ, giá, lịch và sức chứa. Đơn mới báo về ngay; chủ điểm đến xác nhận hoặc từ chối chỉ bằng một lần bấm.' },
      { title: 'Thanh toán, khách đến & doanh thu', text: 'Du khách đặt cọc hoặc thanh toán trực tuyến; tại điểm đến, nhân viên quét mã để ghi nhận khách đến. Báo cáo doanh thu, lượng khách và dịch vụ bán chạy được cập nhật theo ngày.' },
      { title: 'Tích hợp hệ thống sẵn có', text: 'Kết nối với phần mềm đặt phòng, máy bán hàng (POS) hay kênh bán đang dùng, nên không phải bỏ đi hệ thống cũ. Dữ liệu đồng bộ hai chiều, tránh trùng lịch và nhập liệu hai lần.' },
    ],
    outcomes: [
      'Nhận đặt lịch, bán vé và trải nghiệm trực tuyến mọi lúc',
      'Đơn đặt chỗ tự động chuyển đến chủ điểm đến',
      'Quản lý khách hàng, đơn hàng và doanh thu trên một màn hình',
    ],
    forWho: ['Xưởng trải nghiệm làng nghề, trang trại giáo dục', 'Khu du lịch sinh thái, khu vui chơi, điểm có bán vé', 'Homestay, villa, nhà hàng phục vụ khách du lịch'],
  },
  {
    slug: 'trai-nghiem-so',
    name: 'Trải Nghiệm Thông Minh',
    title: 'Trải nghiệm du lịch thông minh',
    short:
      'Trợ lý AI, AR/VR, trò chơi khám phá và bản đồ hành trình thông minh.',
    intro:
      'Giúp du khách không chỉ xem mà còn tương tác với điểm đến: hỏi đáp với trợ lý AI, bước vào không gian lịch sử bằng AR/VR, chơi trò khám phá và đi theo lộ trình gợi ý. Mỗi dự án được thiết kế riêng theo câu chuyện, quy mô và ngân sách của điểm đến.',
    icon: 'spark',
    tone: 'lantern',
    features: [
      { title: 'Trợ lý AI du lịch', text: 'Trợ lý được huấn luyện trên tư liệu của chính điểm đến, trả lời câu hỏi của du khách bằng nhiều ngôn ngữ, mọi lúc. Trợ lý cũng gợi ý lộ trình, món ăn và dịch vụ quanh đó theo thời gian và sở thích của từng người.' },
      { title: 'AR/VR & tour 360° nâng cao', text: 'Tái hiện những công trình, lễ hội hay sự kiện lịch sử không còn nhìn thấy được, bằng thực tế tăng cường (AR) và thực tế ảo (VR). Tour 360° nâng cao thêm âm thanh, phim tư liệu và lớp thông tin, phù hợp để trưng bày tại chỗ.' },
      { title: 'Trò chơi khám phá qua QR/NFC', text: 'Biến chuyến tham quan thành hành trình có nhiệm vụ: quét mã tại từng điểm, trả lời câu đố, sưu tầm huy hiệu và nhận quà. Du khách, nhất là gia đình và học sinh, ở lại lâu hơn và nhớ nhiều hơn.' },
      { title: 'Bản đồ hành trình, mô hình 3D & bản sao số', text: 'Gợi ý lộ trình tham quan theo thời gian và sở thích của từng du khách. Dựng mô hình 3D và bản sao số của cả điểm đến để trưng bày, phục vụ quy hoạch và quảng bá.' },
    ],
    outcomes: [
      'Du khách tương tác nhiều hơn, ở lại lâu hơn',
      'Điểm đến có sản phẩm trải nghiệm khác biệt',
      'Triển khai theo dự án, linh hoạt theo quy mô',
    ],
    forWho: ['Khu du lịch lớn', 'Bảo tàng, di tích có lượng khách lớn', 'Tổ hợp du lịch – văn hóa – thương mại'],
  },
];

// Mô hình kinh doanh ba tầng
export const tiers = [
  { icon: 'scan', title: 'Số hóa', text: 'Đưa điểm đến lên môi trường trực tuyến.' },
  { icon: 'ticket', title: 'Kết nối thương mại', text: 'Du khách đặt dịch vụ, nhà cung cấp quản lý kinh doanh.' },
  { icon: 'chart', title: 'Dữ liệu & hệ sinh thái', text: 'Mạng lưới điểm đến và sản phẩm dữ liệu hợp pháp.' },
];

// Hệ sinh thái năm nhóm sản phẩm (triển khai theo mức độ ưu tiên thương mại)
export const ecosystem = [
  { icon: 'scan', name: 'Nam Kinh Điểm Đến Số', text: 'Ảnh 360°, tour ảo, website, bản đồ số, thuyết minh đa ngôn ngữ.', status: 'Triển khai ngay', href: '/giai-phap/diem-den-so' },
  { icon: 'ticket', name: 'Nam Kinh Kết Nối Du Lịch', text: 'Du khách đặt dịch vụ, chủ điểm đến quản lý đơn và doanh thu.', status: 'Sản phẩm cốt lõi', href: '/giai-phap/ket-noi-du-lich' },
  { icon: 'spark', name: 'Trải nghiệm du lịch thông minh', text: 'Trợ lý AI, AR/VR, trò chơi khám phá, bản đồ hành trình.', status: 'Theo dự án', href: '/giai-phap/trai-nghiem-so' },
  { icon: 'temple', name: 'Kể Miền Di Sản', text: 'Cộng đồng khám phá di tích, làng nghề, câu chuyện địa phương.', status: 'Cộng đồng', href: '/gioi-thieu#hai-thuong-hieu' },
  { icon: 'map', name: 'Dữ liệu du lịch & kinh tế đêm', text: 'Bản đồ du lịch, kinh tế đêm và báo cáo xu hướng.', status: 'Định hướng dài hạn', href: '/gioi-thieu#chang-duong' },
];

// Bốn nhóm khách hàng doanh nghiệp (B2B)
export const audiences = [
  { icon: 'temple', title: 'Điểm đến văn hóa và di sản', text: 'Di tích, bảo tàng, làng nghề cần tham quan ảo và thuyết minh đa ngôn ngữ.', product: 'Điểm Đến Số' },
  { icon: 'ticket', title: 'Doanh nghiệp cung cấp trải nghiệm', text: 'Xưởng làng nghề, khu sinh thái, khu vui chơi cần nhận đặt lịch và bán vé.', product: 'Kết Nối Du Lịch' },
  { icon: 'bed', title: 'Lưu trú và dịch vụ du lịch', text: 'Homestay, khách sạn nhỏ, nhà hàng cần ảnh 360° và kết nối đặt chỗ.', product: 'Điểm Đến Số + Kết Nối' },
  { icon: 'map', title: 'Cơ quan quản lý điểm đến', text: 'Cơ quan du lịch, ban quản lý cần bản đồ số và báo cáo dữ liệu.', product: 'Giải pháp theo dự án' },
];

// Nam Kinh Digital khác gì
export const differences = {
  chain: ['Giới thiệu điểm đến', 'Trải nghiệm số', 'Đặt dịch vụ', 'Quản trị', 'Phân tích dữ liệu'],
  items: [
    { vs: 'Khác một công ty làm website', text: 'Công ty làm website thường bàn giao giao diện rồi kết thúc. Chúng tôi cung cấp cả hệ thống: trang giới thiệu, trải nghiệm số, đặt dịch vụ, quản trị và báo cáo, liên kết với nhau, để website thực sự mang về khách và doanh thu.' },
    { vs: 'Khác một nền tảng đặt dịch vụ', text: 'Nền tảng đặt dịch vụ giữ khách hàng và thu hoa hồng trên từng đơn. Chúng tôi trao công nghệ cho chính chủ điểm đến: tự nhận đặt chỗ trực tiếp, tự quản lý khách hàng và doanh thu, và vẫn dùng được phần mềm đặt phòng, POS đang có.' },
    { vs: 'Khác một công ty số hóa di sản', text: 'Số hóa di sản thường dừng ở bộ ảnh 360° hay mô hình 3D. Với Bình Minh và Đại Xuyên, chúng tôi làm cả hồ sơ di tích có nguồn, bản đồ số, lễ hội và lịch hội làng, rồi tiếp tục cập nhật trên nền tảng sau bàn giao.' },
  ],
};

// Các con số về mô hình (không phải số liệu kinh doanh đã đạt được)
export const stats = [
  { value: 3, suffix: '', label: 'Tầng giá trị' },
  { value: 5, suffix: '', label: 'Nhóm giải pháp' },
  { value: 4, suffix: '', label: 'Nhóm khách hàng' },
  { value: 2, suffix: '', label: 'Thương hiệu' },
];

// Quy trình vận hành (là một chuỗi bước nên được đánh số)
export const process = [
  { title: 'Số hóa điểm đến', text: 'Khảo sát, chụp 360°, số hóa thông tin và câu chuyện.' },
  { title: 'Đưa lên nền tảng', text: 'Website, trang đặt chỗ và tài khoản quản trị riêng.' },
  { title: 'Du khách đặt chỗ', text: 'Du khách đặt qua Google, Facebook, website; đơn tự chuyển đến chủ.' },
  { title: 'Quản trị & báo cáo', text: 'Chủ điểm đến xác nhận, phục vụ, theo dõi doanh thu.' },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  location: string;
  category: Service['slug'];
  year: number;
  summary: string;
  result: string; // mục tiêu của mô hình (chưa phải kết quả đã đạt)
  image?: string; // ảnh: khai báo trong src/data/photos.ts hoặc đường dẫn '/images/du-an/...'
};

// DỰ ÁN ĐÃ TRIỂN KHAI – cổng di sản số cấp xã (số liệu lấy từ chính website của từng dự án)
export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  location: string;
  status: string;
  live: boolean; // true: đang hoạt động; false: đang hoàn thiện
  url: string;
  summary: string;
  stats: { value: string; label: string }[];
  features: string[];
  highlights: string;
  image: string;
  imageAlt: string;
  image2: string;
  image2Alt: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'binh-minh',
    name: 'Miền di sản Bình Minh',
    tagline: 'Cổng di sản số xã Bình Minh',
    location: 'Xã Bình Minh, Hà Nội',
    status: 'Đang hoạt động',
    live: true,
    url: 'https://disanbinhminh.com/',
    summary: 'Số hóa toàn bộ danh mục di tích của xã: hồ sơ từng di tích có nguồn, bản đồ số với ranh giới xã, tour 360° và tư liệu di sản phi vật thể như hội Bình Đà, nghề làm tương Cự Đà.',
    stats: [
      { value: '72', label: 'di tích trong danh mục' },
      { value: '14', label: 'di tích quốc gia' },
      { value: '5', label: 'tour 360°' },
    ],
    features: ['Hồ sơ di tích', 'Bản đồ số', 'Tour 360°', 'Ảnh flycam', 'Lễ hội & nghề truyền thống', 'Cẩm nang'],
    highlights: 'Tour 360°: Đình Nội, Đình Ngoại, Đền Vĩ, Chùa Khê Tang, Miếu Thượng Thanh',
    image: '/images/du-an/binh-minh-dinh-noi.webp',
    imageAlt: 'Đình Nội và ao sen nhìn từ trên cao, giữa những mái nhà làng Bình Đà',
    image2: '/images/du-an/binh-minh-den-vi.webp',
    image2Alt: 'Tòa Tiền tế Đền Vĩ nhìn từ sân đền',
  },
  {
    slug: 'dai-xuyen',
    name: 'Không gian di sản Đại Xuyên',
    tagline: 'Cổng di sản số xã Đại Xuyên',
    location: 'Xã Đại Xuyên, Hà Nội',
    status: 'Đang hoàn thiện',
    live: false,
    url: 'https://dai-xuyen-di-san-dev.vercel.app/',
    summary: 'Không gian di sản của xã bên sông Hồng, hình thành từ bảy miền làng: danh mục 74 di tích, bản đồ, hồ sơ chuyên sâu, tour 360°, hát trống quân Phúc Lâm, lịch hội làng và hành trình du lịch văn hóa tâm linh.',
    stats: [
      { value: '74', label: 'di tích trong danh mục' },
      { value: '14', label: 'di tích quốc gia' },
      { value: '7', label: 'miền làng' },
    ],
    features: ['Hồ sơ di tích', 'Bản đồ số', 'Tour 360°', 'Lịch hội làng', 'Hát trống quân', 'Hành trình trải nghiệm'],
    highlights: 'Điểm nhấn: Đình Cổ Chế, Đình Kim Quy, chùa Viên Quang, chùa Viên Minh',
    image: '/images/du-an/dai-xuyen-dinh-co-che.webp',
    imageAlt: 'Toàn cảnh Đình Cổ Chế bên hồ, mái ngói đỏ giữa làng và đồng ruộng, nhìn từ trên cao',
    image2: '/images/du-an/dai-xuyen-dinh-kim-quy.webp',
    image2Alt: 'Mặt chính Đình Kim Quy mái ngói, hai đèn đá trước thềm, lúc hoàng hôn',
  },
];

// MÔ HÌNH TRIỂN KHAI MẪU – minh họa cách giải pháp áp dụng cho từng loại điểm đến
export const projects: Project[] = [
  { slug: 'di-tich-360', title: 'Tham quan ảo & thuyết minh di tích', client: 'Mô hình mẫu – Di tích lịch sử', location: 'Hà Nội', category: 'diem-den-so', year: 2027, summary: 'Tour 360°, bản đồ số và thuyết minh đa ngôn ngữ qua mã QR.', result: 'Mục tiêu: khám phá bằng ngôn ngữ của mình', image: photos.projHeritage.src },
  { slug: 'lang-nghe-dat-lich', title: 'Đặt lịch trải nghiệm làng nghề', client: 'Mô hình mẫu – Xưởng gốm làng nghề', location: 'Bát Tràng', category: 'ket-noi-du-lich', year: 2027, summary: 'Đặt lịch làm gốm theo khung giờ, chủ xưởng xác nhận trên điện thoại.', result: 'Mục tiêu: bán trải nghiệm trực tuyến mỗi ngày', image: photos.projCraft.src },
  { slug: 'bao-tang-3d', title: 'Bảo tàng số và hiện vật 3D', client: 'Mô hình mẫu – Bảo tàng', location: 'Huế', category: 'trai-nghiem-so', year: 2027, summary: 'Hiện vật 3D kèm trợ lý AI thuyết minh.', result: 'Mục tiêu: mở cửa trưng bày trực tuyến', image: photos.projMuseum.src },
  { slug: 'homestay-360-dat-phong', title: 'Homestay 360° kết nối đặt phòng', client: 'Mô hình mẫu – Homestay', location: 'Đà Lạt', category: 'ket-noi-du-lich', year: 2027, summary: 'Ảnh 360° kết nối phần mềm đặt phòng sẵn có.', result: 'Mục tiêu: tăng đặt phòng trực tiếp', image: photos.projStay.src },
  { slug: 'khu-sinh-thai-kham-pha', title: 'Hành trình khám phá khu sinh thái', client: 'Mô hình mẫu – Khu du lịch sinh thái', location: 'Ninh Bình', category: 'trai-nghiem-so', year: 2028, summary: 'Trò chơi khám phá QR/NFC và bản đồ hành trình.', result: 'Mục tiêu: du khách ở lại lâu hơn', image: photos.projEco.src },
  { slug: 'ban-do-so-dia-phuong', title: 'Bản đồ số du lịch địa phương', client: 'Mô hình mẫu – Cơ quan quản lý du lịch', location: 'Cấp tỉnh', category: 'diem-den-so', year: 2028, summary: 'Bản đồ số các điểm đến kèm báo cáo cho quản lý.', result: 'Mục tiêu: quản lý bằng dữ liệu', image: photos.projMap.src },
];

// Thông điệp dành cho từng nhóm (hiển thị ở khung trượt trên trang chủ và trang Dự án)
export const testimonials = [
  { quote: 'Đưa điểm đến lên môi trường số, để du khách đặt trải nghiệm và anh chị quản lý kinh doanh dễ hơn.', name: 'Với chủ điểm đến', role: 'Số hóa và kinh doanh trên một nền tảng' },
  { quote: 'Số hóa, quảng bá và quản lý điểm đến bằng dữ liệu.', name: 'Với cơ quan quản lý', role: 'Quản lý điểm đến bằng dữ liệu' },
  { quote: 'Kết nối điểm đến, nhà cung cấp và du khách trong một hệ sinh thái số.', name: 'Với đối tác', role: 'Cùng xây hệ sinh thái du lịch số' },
  { quote: 'Doanh thu triển khai kết hợp phần mềm thuê bao, hình thành tài sản công nghệ dài hạn.', name: 'Với nhà đầu tư', role: 'Doanh thu định kỳ, tài sản công nghệ dài hạn' },
];

export const faqs = [
  { q: 'Nam Kinh Digital khác gì một công ty làm website?', a: 'Chúng tôi không chỉ bàn giao website, mà cung cấp cả hệ thống: giới thiệu, đặt dịch vụ, quản trị, dữ liệu, và đồng hành lâu dài.' },
  { q: 'Tôi đang dùng phần mềm đặt phòng hoặc POS, có phải thay không?', a: 'Không. Chúng tôi tích hợp với phần mềm đặt phòng, POS bạn đang dùng.' },
  { q: 'Chi phí được tính như thế nào?', a: 'Số hóa: gói triển khai và phí duy trì. Kết Nối Du Lịch: phí khởi tạo và thuê bao tháng. Giải pháp nâng cao: báo giá theo dự án.' },
  { q: 'Du khách thanh toán qua đâu?', a: 'Qua cổng thanh toán tích hợp trên trang đặt dịch vụ; chủ điểm đến theo dõi doanh thu trong tài khoản quản trị.' },
  { q: 'Dữ liệu của điểm đến và du khách được sử dụng ra sao?', a: 'Chỉ trong phạm vi được phép và có căn cứ pháp lý. Dữ liệu từng điểm đến được phân quyền riêng.' },
  { q: 'Kể Miền Di Sản là gì?', a: 'Cộng đồng do Nam Kinh Digital vận hành để khám phá di tích, làng nghề và câu chuyện địa phương.' },
];

export const values = [
  { title: 'Chân thực', text: 'Hình ảnh số đúng với trải nghiệm thật. Mỗi di tích chúng tôi số hóa đều có hồ sơ ghi rõ nguồn, ảnh 360° và flycam chụp tại chỗ, để du khách đến nơi thấy đúng như những gì đã xem.' },
  { title: 'Đồng hành lâu dài', text: 'Bàn giao xong không phải là hết. Chúng tôi tiếp tục cập nhật nội dung, hỗ trợ vận hành và bổ sung tính năng trên nền tảng, để điểm đến không phải tự xoay xở sau khi dự án kết thúc.' },
  { title: 'Dữ liệu minh bạch', text: 'Chỉ dùng dữ liệu có căn cứ pháp lý. Dữ liệu của từng điểm đến và du khách được phân quyền riêng, chủ điểm đến biết rõ dữ liệu nào được thu thập và dùng vào việc gì.' },
];

// Lộ trình phát triển 2026–2029
export const milestones = [
  { year: 2026, text: 'Ra mắt cổng di sản số xã Bình Minh và xã Đại Xuyên (Hà Nội), số hóa hơn 140 di tích cùng lễ hội, nghề truyền thống của làng. Đây là những điểm mẫu đầu tiên, kiểm chứng mô hình số hóa điểm đến cấp xã.' },
  { year: 2027, text: 'Hoàn thiện bộ sản phẩm Điểm Đến Số và Kết Nối Du Lịch, nhân rộng mô hình cổng di sản sang các xã, điểm đến khác. Khởi động Kể Miền Di Sản để đưa câu chuyện di tích, làng nghề đến cộng đồng.' },
  { year: 2028, text: 'Mở rộng khách hàng dùng phần mềm theo thuê bao: khu du lịch, làng nghề, homestay, nhà hàng. Phát triển kênh đối tác với đơn vị lữ hành, chính quyền địa phương và nhà cung cấp dịch vụ.' },
  { year: 2029, text: 'Mở rộng mạng lưới điểm đến số ra nhiều tỉnh thành. Ra mắt sản phẩm dữ liệu du lịch giúp cơ quan quản lý và doanh nghiệp theo dõi lượng khách, xu hướng và hiệu quả quảng bá.' },
];

export const team = [
  { name: 'Nguyễn Văn A', role: 'Giám đốc điều hành', bio: 'Định hướng chiến lược và phát triển quan hệ đối tác của Nam Kinh Digital.' },
  { name: 'Trần Thị B', role: 'Giám đốc công nghệ', bio: 'Phụ trách nền tảng Kết Nối Du Lịch và các tích hợp hệ thống.' },
  { name: 'Lê Văn C', role: 'Trưởng bộ phận số hóa điểm đến', bio: 'Phụ trách chụp 360°, tour ảo, bản đồ số và thuyết minh đa ngôn ngữ.' },
  { name: 'Phạm Thị D', role: 'Trưởng bộ phận cộng đồng', bio: 'Phát triển cộng đồng và nội dung Kể Miền Di Sản.' },
];

// Dải chữ chạy dưới phần đầu trang chủ: các loại điểm đến mà giải pháp phục vụ
export const partners = ['Di tích lịch sử', 'Bảo tàng', 'Làng nghề', 'Nhà cổ', 'Khu du lịch sinh thái', 'Trang trại giáo dục', 'Khu vui chơi trải nghiệm', 'Homestay', 'Villa & khu nghỉ dưỡng', 'Nhà hàng du lịch', 'Ban quản lý điểm đến'];
