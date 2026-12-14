// =============================================================
//  TOÀN BỘ THÔNG TIN CÔNG TY NẰM Ở FILE NÀY
//  Sửa tên, số điện thoại, giải pháp, dự án... tại đây là cả website
//  tự cập nhật. Nội dung bám theo tài liệu "Kế hoạch định hướng thương hiệu
//  – sản phẩm – truyền thông Nam Kinh Digital, giai đoạn 2027".
//  Nguyên tắc: không hiện nhãn tình trạng trên web (yêu cầu 12/2026); trường status
//  dùng nội bộ để chỉ liệt kê chức năng đã làm được, chức năng đang phát triển
//  chỉ ghi là định hướng. Không đưa giá, doanh thu, bán hàng.
// =============================================================
import { photos } from './photos';

// Địa điểm văn phòng cho nút "Chỉ đường" (ghi giống địa chỉ Google Maps hiển thị để ghim chính xác)
const mapQuery = '158 P. Chùa Láng, Láng, Hà Nội';

export const company = {
  // Tên công ty dùng trong câu chữ (A.4: viết "Nam Kinh Group", không viết hoa toàn bộ)
  name: 'Nam Kinh Group',
  // Chữ cạnh biểu tượng ở đầu trang (giữ như cũ)
  logoText: 'NAM KINH GROUP',
  // Thương hiệu công nghệ của tập đoàn
  brand: 'Nam Kinh Digital',
  // Kênh nội dung cộng đồng do Nam Kinh Digital phát triển và vận hành
  community: 'Kể Miền Di Sản',
  // Thông tin pháp nhân (chân trang, trang Liên hệ)
  legalName: 'Công ty TNHH Thương mại Nam Kinh Group',
  legalNameEn: 'Nam Kinh Group Trading Company Limited',
  taxId: '0111335160',
  // Khẩu hiệu, câu định vị: theo Bộ nội dung chuẩn 12/2026 (mục 01), giữ đúng chữ trên mọi kênh
  slogan: 'Số hóa một lần – Phát huy nhiều lần',
  // Câu định vị (dùng ở trang Giới thiệu, hồ sơ năng lực)
  positioning: 'Công nghệ cho di sản và công nghiệp văn hóa',
  positioningLong:
    'Nam Kinh Digital là thương hiệu công nghệ của Nam Kinh Group, ứng dụng công nghệ số, AI và dữ liệu không gian cho di sản, công nghiệp văn hóa và du lịch.',
  tagline: 'Công nghệ cho di sản và công nghiệp văn hóa',
  description:
    'Nam Kinh Digital – thương hiệu công nghệ của Nam Kinh Group – phát triển và ứng dụng công nghệ số, dữ liệu không gian và nền tảng quản trị thông minh cho di sản, công nghiệp văn hóa và du lịch.',
  phone: '0946 142 888',
  phoneHref: 'tel:+84946142888',
  hotline: '0946 142 888',
  email: 'info@namkinh.vn', // để trống thì email được ẩn khắp website
  address: '158 Chùa Láng, phường Láng, thành phố Hà Nội',
  hours: 'Thứ Hai – Thứ Bảy, 8:30 – 17:30',
  // Link nhúng CHÍNH THỨC: Google Maps → tìm địa chỉ → Chia sẻ → Nhúng bản đồ → copy phần src="..."
  // (link dạng /maps?q=...&output=embed bị Google chặn trên một số điện thoại)
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.2466603034454!2d105.80055879999999!3d21.0228143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab5cbba0580d%3A0x97078b7d5e123009!2zMTU4IFAuIENow7lhIEzDoW5nLCBMw6FuZywgSMOgIE7hu5lpLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1794887977863!5m2!1svi!2s',
  // Mở Google Maps (ứng dụng trên điện thoại) và chỉ đường từ vị trí hiện tại đến văn phòng
  mapDirections: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
  // Kênh mạng xã hội, hiện ở chân trang và trang Liên hệ. Chỉ liệt kê kênh có đường dẫn thật:
  // có thêm Facebook, Zalo, LinkedIn thì bổ sung vào danh sách (icon: 'facebook' | 'zalo' | 'linkedin').
  showSocials: true,
  socials: [
    { name: 'YouTube', href: 'https://www.youtube.com/@NamKinhdigital', icon: 'youtube' },
  ],
  // Lấy access key miễn phí tại https://web3forms.com (nhập email nhận tin)
  web3formsKey: '30e2091a-c00d-41b2-b473-ca23934357c8',
};

export const nav = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Giới thiệu', href: '/gioi-thieu' },
  { label: 'Giải pháp', href: '/giai-phap' },
  { label: 'Dịch vụ', href: '/dich-vu' }, // thay Dự án trên menu (14/12/2026); trang /du-an vẫn còn, dẫn từ trang chủ và chân trang
  { label: 'Tin tức', href: '/tin-tuc' },
  { label: 'Liên hệ', href: '/lien-he' },
];

/** Menu Dịch vụ (14/12/2026). Năm sản phẩm theo "Chiến lược thương hiệu và hệ sinh thái sản phẩm" (2027–2029),
 *  Sản phẩm Dữ liệu du lịch được gộp vào Quản trị, báo cáo & dữ liệu (không tách riêng kinh tế đêm: dữ liệu gồm cả ngày lẫn đêm),
 *  thêm Đội ngũ & hợp tác. Mỗi mục là một trang /dich-vu/<slug>, và cũng là một chuyên mục bài viết (bài hiện ở Tin tức).
 *  short/desc: chữ gọn cho menu thả xuống. Không đưa giá, mô hình doanh thu lên web (tài liệu nội bộ).
 *  note: ghi rõ phần đang phát triển hoặc định hướng (Bộ nội dung chuẩn: không công bố như sản phẩm đã hoàn thiện). */
export type TopicSlug = 'diem-den-so' | 'ket-noi-du-lich' | 'trai-nghiem-thong-minh' | 'quan-tri-bao-cao' | 'ke-mien-di-san' | 'doi-ngu-hop-tac';
export type ServiceTopic = {
  slug: TopicSlug; name: string; short: string; desc: string; lead: string;
  itemsTitle?: string; items: string[]; fit: string[]; note?: string;
  /** Nhãn nhỏ trên ô ở trang Dịch vụ (đang phát triển, định hướng) */
  tag?: string;
  /** Nhóm giải pháp mà dịch vụ thuộc về (phân cấp: 3 nhóm giải pháp → sản phẩm/dịch vụ) */
  solutions: Service['slug'][];
};
export const serviceTopics: ServiceTopic[] = [
  {
    slug: 'diem-den-so', name: 'Nam Kinh Điểm Đến Số', short: 'Điểm Đến Số', desc: 'Số hóa điểm đến: 360°, tour ảo, bản đồ số',
    lead: 'Điểm Đến Số tạo cho di tích, bảo tàng, làng nghề hay khu du lịch một “phiên bản số” trên mạng. Chúng tôi chụp ảnh 360°, dựng tour tham quan ảo, bản đồ số và trang giới thiệu, kèm thuyết minh nhiều thứ tiếng. Du khách có thể xem trước điểm đến trên điện thoại hoặc máy tính khi lên kế hoạch; đến nơi thì quét mã QR để nghe thuyết minh và tìm đường. Đơn vị quản lý có thêm một kênh giới thiệu điểm đến luôn mở, kể cả với du khách ở xa.',
    items: ['Chụp ảnh 360°', 'Tour tham quan ảo', 'Website điểm đến', 'Bản đồ số', 'Số hóa thông tin, tư liệu', 'Thuyết minh đa ngôn ngữ', 'QR/NFC tại điểm', 'Tích hợp hình ảnh, video và âm thanh', 'Mô hình 3D theo nhu cầu'],
    fit: ['Di tích', 'Bảo tàng', 'Làng nghề', 'Khu du lịch', 'Cơ quan quản lý địa phương'],
    solutions: ['du-lieu-di-san', 'trai-nghiem-so'],
  },
  {
    slug: 'ket-noi-du-lich', name: 'Nam Kinh Kết Nối Du Lịch', short: 'Kết Nối Du Lịch', desc: 'Giới thiệu, đặt dịch vụ và bán vé trực tuyến',
    lead: 'Kết Nối Du Lịch giúp điểm đến giới thiệu và bán trải nghiệm của mình trực tuyến, như một quầy vé mở cả ngày. Du khách xem hình ảnh, video, giá và lịch, rồi gửi đặt chỗ và nhận xác nhận cùng hướng dẫn trải nghiệm. Chủ điểm đến quản lý dịch vụ, giá bán, lịch, sức chứa và đơn hàng trên một tài khoản, có thể nối với phần mềm đặt phòng hoặc máy bán hàng (POS) đang dùng.',
    items: ['Trang điểm đến với hình ảnh, video, 360°', 'Danh mục trải nghiệm, giá và lịch', 'Đặt chỗ, nhận xác nhận và hướng dẫn trải nghiệm', 'Thanh toán qua đơn vị thanh toán phù hợp', 'Quản lý dịch vụ, giá bán, lịch và sức chứa', 'Tiếp nhận, xác nhận đơn và ghi nhận khách đến', 'Tích hợp phần mềm đặt phòng, POS sẵn có'],
    fit: ['Xưởng trải nghiệm làng nghề', 'Khu du lịch sinh thái, trang trại giáo dục', 'Khu vui chơi, nhà cổ có dịch vụ tham quan', 'Homestay, khách sạn nhỏ, nhà hàng phục vụ du khách'],
    note: 'Đang phát triển phiên bản đầu tiên.', tag: 'Đang phát triển',
    solutions: ['kinh-te-di-san'],
  },
  {
    slug: 'trai-nghiem-thong-minh', name: 'Trải nghiệm du lịch thông minh', short: 'Trải nghiệm thông minh', desc: 'Trợ lý AI, thuyết minh tương tác, AR/VR',
    lead: 'Dành cho điểm đến đã có nền tảng số cơ bản và muốn chuyến tham quan sâu hơn, sinh động hơn. Du khách có thể hỏi trợ lý AI về lịch sử hay đường đi, nghe thuyết minh tương tác, trải nghiệm không gian bằng AR/VR, tour 360° nâng cao hoặc mô hình 3D, và chơi trò khám phá theo hành trình. Mỗi điểm đến chọn hạng mục phù hợp với lượng khách và mục tiêu của mình.',
    items: ['Trợ lý AI du lịch', 'Thuyết minh tương tác', 'AR/VR', 'Tour 360° nâng cao', 'Trò chơi khám phá điểm đến', 'Tương tác qua QR/NFC', 'Bản đồ hành trình thông minh', 'Mô hình 3D', 'Bản sao số khi có dữ liệu vận hành phù hợp'],
    fit: ['Khu du lịch lớn', 'Bảo tàng', 'Di tích có lượng khách lớn', 'Tổ hợp du lịch, văn hóa, thương mại'],
    note: 'Các hạng mục 3D chuyên sâu có thể triển khai cùng đối tác công nghệ.',
    solutions: ['trai-nghiem-so'],
  },
  {
    slug: 'quan-tri-bao-cao', name: 'Quản trị, báo cáo & dữ liệu', short: 'Quản trị & dữ liệu', desc: 'Dashboard, báo cáo, dữ liệu du lịch',
    lead: 'Thay vì theo dõi rời rạc qua nhiều sổ sách, tệp tính, mọi nội dung, dịch vụ, đơn hàng và lượt truy cập được gom về một hệ thống quản trị. Bảng điều khiển (dashboard) cho thấy tình hình hoạt động; báo cáo lượt truy cập, đơn hàng, doanh thu và số liệu phục vụ quản lý xem được khi cần, không phải tổng hợp tay. Đơn vị có nhiều điểm có thể phân quyền theo từng người, từng nơi. Về lâu dài, kho dữ liệu điểm đến và phân tích xu hướng giúp ra quyết định dựa trên số liệu.',
    items: ['Quản trị nội dung và tài sản số', 'Bảng điều khiển (dashboard) theo dõi hoạt động', 'Báo cáo lượt truy cập, tương tác', 'Báo cáo đơn hàng, doanh thu, hiệu quả bán hàng', 'Thống kê, báo cáo phục vụ công tác quản lý', 'Phân quyền tài khoản, quản lý nhiều điểm', 'Kho dữ liệu điểm đến, bản đồ du lịch', 'Phân tích thị trường, phân bố dịch vụ, xu hướng đặt trải nghiệm', 'Kết nối, liên thông dữ liệu và API cho đối tác'],
    fit: ['Ban quản lý di tích, khu, điểm tham quan', 'Cơ quan quản lý du lịch, chính quyền địa phương', 'Chủ điểm đến và doanh nghiệp du lịch', 'Doanh nghiệp lữ hành, nhà đầu tư du lịch'],
    note: 'Sản phẩm dữ liệu và phân tích thị trường là hướng phát triển dài hạn. Chỉ khai thác dữ liệu có căn cứ pháp lý và quyền sử dụng.',
    solutions: ['du-lieu-di-san', 'kinh-te-di-san'],
  },
  {
    slug: 'ke-mien-di-san', name: 'Kể Miền Di Sản', short: 'Kể Miền Di Sản', desc: 'Nền tảng cộng đồng khám phá di sản',
    lead: 'Kể Miền Di Sản là thương hiệu cộng đồng do Nam Kinh Digital phát triển, nơi mọi người cùng khám phá và kể lại di sản quê mình. Người dùng tìm địa điểm trên bản đồ, xem ảnh 360°, đọc câu chuyện văn hóa; ai có ảnh, tư liệu hay thông tin mới đều có thể gửi đóng góp. Điểm đến được giới thiệu tới nhiều người hơn, tư liệu quý được lưu giữ có nguồn gốc. Đánh thức di sản bằng công nghệ.',
    itemsTitle: 'Chức năng',
    items: ['Khám phá địa điểm', 'Xem ảnh 360° và bản đồ', 'Đọc câu chuyện văn hóa', 'Đóng góp hình ảnh, tư liệu', 'Bổ sung, sửa thông tin địa điểm', 'Bình chọn nội dung, ghi nhận người đóng góp'],
    fit: ['Người dân và du khách', 'Cộng đồng yêu văn hóa, di sản', 'Điểm đến muốn được giới thiệu rộng hơn'],
    note: 'Tư liệu cộng đồng được Nam Kinh Digital kiểm duyệt và quản lý quyền sử dụng trước khi đăng.',
    solutions: [],
  },
  {
    slug: 'doi-ngu-hop-tac', name: 'Đội ngũ & mô hình hợp tác', short: 'Đội ngũ & hợp tác', desc: 'Cách chúng tôi phối hợp cùng khách hàng',
    lead: 'Mỗi dự án bắt đầu bằng việc lắng nghe: đội ngũ Nam Kinh Digital khảo sát hiện trạng, tìm hiểu bài toán và nguồn lực của khách hàng rồi mới đề xuất phạm vi. Công việc chia theo 5 giai đoạn, khách hàng có thể bắt đầu từ phần cần nhất. Khi cần chuyên môn sâu, chúng tôi phối hợp chuyên gia và đối tác công nghệ, nói rõ vai trò từng bên. Sau triển khai là đào tạo, bàn giao tài liệu và hỗ trợ vận hành.',
    itemsTitle: 'Cách hợp tác',
    items: ['Khảo sát, tư vấn theo bài toán và nguồn lực của khách hàng', 'Triển khai theo 5 giai đoạn, chọn phạm vi phù hợp', 'Phối hợp chuyên gia và đối tác công nghệ, nêu rõ vai trò từng bên', 'Đào tạo, bàn giao tài liệu và hỗ trợ vận hành'],
    fit: [],
    solutions: [],
  },
];
export const topicSlugs = serviceTopics.map((x) => x.slug);

// Tình trạng triển khai (chỉ dùng nội bộ, không hiện thành nhãn): live, custom = đã làm được
// (đang chạy hoặc làm theo từng dự án); pilot, dev = chưa có, chỉ ghi ở dòng "Định hướng phát triển".
// Bộ phận Công nghệ/Sản phẩm xác nhận trước khi sửa.
// partner = hợp tác triển khai (Bộ nội dung chuẩn 12/2026, mục 04): vẫn liệt kê, kèm chữ "hợp tác triển khai".
export type Status = 'live' | 'pilot' | 'dev' | 'custom' | 'partner';

// Ba nhóm giải pháp (yêu cầu 12/2026, mục B.4: gộp bảy trang giải pháp cũ thành ba). Tên nhóm theo Bộ nội dung chuẩn
// 12/2026 (mục 03); đường dẫn (slug) giữ như cũ. Đường dẫn cũ
// chuyển hướng 301 sang nhóm mới trong astro.config.mjs, vercel.json và public/_redirects.
export type ServiceSlug = 'du-lieu-di-san' | 'trai-nghiem-so' | 'kinh-te-di-san';

export type Feature = { title: string; text: string; status: Status };

/** Mục con trong một nhóm (thường là một giải pháp cũ trước khi gộp); id là neo trên trang chi tiết */
export type ServicePart = { id: string; name: string; text: string; features: Feature[] };

// Mỗi trang giải pháp trả lời: vấn đề, cách vận hành, các mục con và chức năng, ai sử dụng và đầu ra,
// hình ảnh/demo, phạm vi và giới hạn.
export type Service = {
  slug: ServiceSlug;
  name: string; // tên ngắn (thẻ, menu, bộ lọc)
  chip: string; // nhãn rất ngắn (ô liên kết nhỏ ở chuỗi giá trị trang chủ)
  title: string; // tên đầy đủ
  short: string; // một câu giải thích
  intro: string;
  icon: string;
  art: string; // tên hình đẳng cự trong components/IsoArt.astro
  tone: 'lagoon' | 'jade' | 'lantern';
  status: Status;
  problem: string; // vấn đề cần giải quyết
  how: string[]; // giải pháp vận hành như thế nào (các bước)
  parts: ServicePart[];
  outputs: string[]; // sản phẩm đầu ra
  value: string; // giá trị mang lại (Bộ nội dung chuẩn, mục 03)
  demo: string; // hình ảnh/demo hiện có
  limits: string[]; // phạm vi và giới hạn
  proof?: string; // dự án thật đã dùng giải pháp này (dẫn sang trang Dự án)
};

/** Mọi chức năng của một nhóm (gộp từ các mục con) */
export const allFeatures = (s: Service) => s.parts.flatMap((p) => p.features);

export const services: Service[] = [
  {
    slug: 'du-lieu-di-san',
    name: 'Hạ tầng dữ liệu và quản trị số',
    chip: 'Hạ tầng dữ liệu',
    title: 'Hạ tầng dữ liệu và quản trị số',
    short: 'Số hóa, chuẩn hóa dữ liệu di sản vật thể và phi vật thể; kho dữ liệu, GIS và bản đồ số; từng bước quản trị, phân tích và liên thông dữ liệu.',
    intro:
      'Mỗi di tích, hiện vật, lễ hội có một hồ sơ số theo bộ trường thống nhất: tên gọi, vị trí, cấp xếp hạng, nguồn tư liệu, hình ảnh và câu chuyện, ghi rõ người nhập và người thẩm định. Hồ sơ được lưu trong kho dữ liệu có cấu trúc, gắn tọa độ trên bản đồ số, làm nền cho cổng thông tin, tour 360° và các sản phẩm khác.',
    icon: 'database',
    art: 'co-so-du-lieu',
    tone: 'jade',
    status: 'live',
    value: 'Bảo tồn, quản lý và khai thác tài nguyên số lâu dài.',
    problem:
      'Hồ sơ di tích, hiện vật thường nằm rải rác ở bản giấy, ảnh chụp riêng lẻ và trí nhớ của người trông coi. Khi đã số hóa lại nằm ở nhiều tệp, nhiều website, mỗi nơi một cách ghi; khó kiểm kê, thống kê, báo cáo và liên thông.',
    how: [
      'Khảo sát, thống nhất danh mục và cấu trúc dữ liệu cùng đơn vị quản lý',
      'Thu thập tư liệu, chụp ảnh, ghi chép câu chuyện tại di tích',
      'Đối chiếu nguồn, nhập hồ sơ theo bộ trường chuẩn, ghi người thẩm định',
      'Chủ sở hữu duyệt; lưu trữ, phân quyền cập nhật và bàn giao tệp gốc',
    ],
    parts: [
      {
        id: 'kiem-ke-ho-so',
        name: 'Số hóa và chuẩn hóa dữ liệu di sản',
        text: 'Danh mục đầy đủ và hồ sơ số cho di sản vật thể, phi vật thể; mỗi thông tin ghi nguồn và người duyệt.',
        features: [
          { title: 'Danh mục di sản thống nhất', text: 'Danh mục di tích của địa phương, lọc theo cấp xếp hạng, loại hình, địa bàn.', status: 'live' },
          { title: 'Hồ sơ số di tích, hiện vật', text: 'Tên gọi, vị trí, niên đại, cấp xếp hạng, nguồn tư liệu, hình ảnh và câu chuyện; mỗi hồ sơ ghi rõ nguồn và người duyệt.', status: 'live' },
          { title: 'Tư liệu di sản phi vật thể', text: 'Lễ hội, nghề truyền thống, nghệ thuật trình diễn: câu chuyện, hình ảnh, video có nguồn.', status: 'live' },
          { title: 'Lưu trữ tư liệu gốc', text: 'Ảnh, video, bản chụp tư liệu được lưu đầy đủ, bàn giao cho chủ sở hữu.', status: 'live' },
        ],
      },
      {
        id: 'kho-du-lieu',
        name: 'Kho dữ liệu, GIS và quản trị số',
        text: 'Kho tài nguyên số có cấu trúc, gắn dữ liệu không gian; từng bước mở quản trị nội dung, phân tích, bảo mật và liên thông.',
        features: [
          { title: 'Kho hồ sơ có cấu trúc', text: 'Di tích, hiện vật, lễ hội, nhân vật, tọa độ và tư liệu đa phương tiện theo một cấu trúc thống nhất.', status: 'live' },
          { title: 'GIS và dữ liệu không gian', text: 'Tọa độ, ranh giới địa phương và lớp bản đồ di tích, dùng chung cho bản đồ số và báo cáo.', status: 'live' },
          { title: 'Dữ liệu hỗ trợ du lịch', text: 'Tổng hợp điểm đến, tuyến trải nghiệm và thông tin sử dụng để hỗ trợ hoạch định, giới thiệu.', status: 'custom' },
          { title: 'Quản trị nội dung và tài sản số (CMS/DAM)', text: 'Một nơi quản lý bài viết, ảnh, video, tư liệu; lịch sử phiên bản và quy trình duyệt.', status: 'dev' },
          { title: 'Lưu trữ đám mây, phân quyền và bảo mật', text: 'Sao lưu, phân quyền ai được cập nhật nội dung nào, nhật ký thay đổi.', status: 'dev' },
          { title: 'Tích hợp API, liên thông dữ liệu', text: 'Xuất định dạng mở, đồng bộ qua API với hệ thống của tỉnh, thành phố theo hướng dẫn của cơ quan có thẩm quyền.', status: 'dev' },
          { title: 'Phân tích dữ liệu và báo cáo', text: 'Báo cáo lượt truy cập, lượt quét QR, nội dung được quan tâm. Lượt quét QR không tính là số khách thực tế.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Danh mục và hồ sơ số', 'Kho dữ liệu có cấu trúc, dữ liệu không gian', 'Bản đồ số', 'Hệ thống quản trị và bộ báo cáo (theo phạm vi dự án)'],
    demo: 'Danh mục, hồ sơ di tích và bản đồ số trên cổng di sản số xã Bình Minh và xã Đại Xuyên.',
    limits: [
      'Nội dung chỉ công bố khi đã đối chiếu nguồn và được đơn vị quản lý hoặc chủ sở hữu duyệt',
      'Quyền sở hữu, quyền sử dụng, sao lưu và xuất dữ liệu được thống nhất bằng văn bản trước khi triển khai',
      'Không sử dụng hay thương mại hóa dữ liệu di sản khi chưa được phép; dữ liệu cá nhân (nếu có) xử lý theo quy định',
    ],
    proof: 'Danh mục di tích trên cổng di sản số xã Bình Minh và xã Đại Xuyên',
  },
  {
    slug: 'trai-nghiem-so',
    name: 'Công nghệ không gian và trải nghiệm thông minh',
    chip: 'Trải nghiệm thông minh',
    title: 'Công nghệ không gian và trải nghiệm thông minh',
    short: 'Cổng thông tin số, mã QR, tham quan ảo 360°, flycam và mô hình 3D; quét 3D và bản sao số cùng đơn vị đo đạc; AI, thực tế ảo và bảo tàng số là định hướng.',
    intro:
      'Từ hồ sơ đã duyệt, chúng tôi dựng cổng thông tin số, bản đồ, tour 360° và mô hình 3D để người dân, học sinh và du khách tìm hiểu di tích từ xa hoặc ngay tại chỗ. Khi cần số liệu đo đạc cho nghiên cứu, tu bổ, đó là bản sao số, thực hiện cùng đơn vị đo đạc chuyên môn.',
    icon: 'compass',
    art: 'trai-nghiem-360-3d',
    tone: 'lantern',
    status: 'live',
    value: 'Mở rộng khả năng tiếp cận và phát huy văn hóa bằng công nghệ.',
    problem:
      'Tư liệu có nguy cơ mai một; nhiều gian thờ, hiện vật không mở cửa thường xuyên. Ảnh chụp thông thường không cho thấy không gian của cả công trình, thông tin về di tích khó tìm trên điện thoại, còn học sinh và du khách thiếu công cụ khám phá hấp dẫn.',
    how: [
      'Khảo sát, chọn điểm chụp và nội dung cần giới thiệu',
      'Chụp ảnh 360°, flycam; chụp hoặc quét hiện vật cần dựng 3D',
      'Dựng cổng thông tin, bản đồ và tour; chú thích lấy từ hồ sơ đã duyệt',
      'Gắn mã QR tại di tích, nhúng vào màn hình trưng bày',
    ],
    parts: [
      {
        id: 'cong-di-san',
        name: 'Cổng thông tin số, bản đồ và mã QR',
        text: 'Mỗi di tích có trang riêng xem tốt trên điện thoại, đặt trên bản đồ số và mở được bằng mã QR tại chỗ.',
        features: [
          { title: 'Trang giới thiệu di tích', text: 'Mỗi di tích có một trang riêng, xem tốt trên điện thoại.', status: 'live' },
          { title: 'Bản đồ số', text: 'Vị trí di tích trên bản đồ, lọc theo loại hình và cấp xếp hạng, kèm ranh giới địa phương.', status: 'live' },
          { title: 'Mã QR tại di tích', text: 'Quét mã tại chỗ để mở trang giới thiệu, không cần cài ứng dụng.', status: 'custom' },
        ],
      },
      {
        id: 'tham-quan-360',
        name: 'Ghi nhận không gian 360° và mô hình 3D',
        text: 'Đi qua từng không gian di tích từ xa; xem toàn cảnh từ trên cao; xoay xem hình khối công trình, hiện vật.',
        features: [
          { title: 'Tour ảnh 360°', text: 'Đi qua từng không gian, từ cổng vào đến các gian thờ, kèm điểm chú thích.', status: 'live' },
          { title: 'Ảnh flycam', text: 'Toàn cảnh di tích và cảnh quan làng nhìn từ trên cao.', status: 'live' },
          { title: 'Mô hình 3D công trình, hiện vật', text: 'Dựng hình khối để xoay xem, trưng bày trực tuyến, có ghi chú.', status: 'custom' },
          { title: 'Nhúng đa kênh', text: 'Đưa tour và mô hình vào trang di tích, bản đồ số và màn hình trưng bày.', status: 'live' },
          { title: 'Quét 3D, LiDAR, Photogrammetry', text: 'Quét và tái tạo hiện vật, công trình thành mô hình số.', status: 'partner' },
        ],
      },
      {
        id: 'ban-sao-so',
        name: 'Bản sao số (Digital Twin)',
        text: 'Mô hình dựng từ số liệu đo đạc, gắn hồ sơ và hiện trạng, phục vụ nghiên cứu, quản lý, tu bổ. Khác mô hình 3D tĩnh; thực hiện cùng đơn vị đo đạc chuyên môn.',
        features: [
          { title: 'Mô hình theo mục đích sử dụng', text: 'Độ chính xác thống nhất theo mục đích: lưu trữ, nghiên cứu hay tu bổ.', status: 'partner' },
          { title: 'Lớp dữ liệu gắn với mô hình', text: 'Hồ sơ, hiện trạng, tư liệu gắn vào từng bộ phận công trình.', status: 'partner' },
          { title: 'Mô tả tiêu chuẩn', text: 'Ghi rõ phương pháp đo, độ chính xác và định dạng dữ liệu.', status: 'partner' },
        ],
      },
      {
        id: 'tro-ly-thuyet-minh',
        name: 'AI, thực tế ảo và bảo tàng số (định hướng)',
        text: 'Trợ lý thuyết minh đa ngôn ngữ chỉ dựa trên dữ liệu đã duyệt, có người kiểm duyệt; thực tế ảo, bảo tàng số và giáo dục số. Chưa phải sản phẩm hoàn thiện.',
        features: [
          { title: 'Trợ lý hỏi đáp', text: 'Trả lời về di tích chỉ dựa trên tư liệu đã duyệt, ghi nguồn và nói rõ khi không đủ dữ liệu.', status: 'dev' },
          { title: 'Thuyết minh đa ngôn ngữ', text: 'Bản thuyết minh văn bản, âm thanh từ nội dung đã thẩm định.', status: 'dev' },
          { title: 'Thực tế ảo VR, AR, XR', text: 'Trải nghiệm nhập vai, tăng cường tại di tích và điểm trưng bày.', status: 'dev' },
          { title: 'Bảo tàng số, triển lãm tương tác', text: 'Trưng bày hiện vật, tư liệu trên nền tảng số và màn hình tương tác.', status: 'dev' },
          { title: 'Giáo dục số', text: 'Học liệu, hành trình khám phá di sản trực tuyến cho trường học.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Cổng thông tin số, bản đồ số, mã QR', 'Tour 360° có chú thích, ảnh flycam', 'Mô hình 3D; bản sao số cùng đơn vị đo đạc', 'Thuyết minh số và trải nghiệm tương tác theo phạm vi hợp đồng'],
    demo: 'Tour 360° Đình Nội, Đình Ngoại, Đền Vĩ, Chùa Khê Tang, Miếu Thượng Thanh và bản đồ số trên cổng di sản Bình Minh.',
    limits: [
      'Tour 360° và mô hình 3D dùng để giới thiệu, không thay cho hồ sơ đo đạc; bản sao số thực hiện cùng đơn vị đo đạc chuyên môn',
      'Chụp ảnh trong khu vực thờ tự cần sự đồng ý của đơn vị quản lý',
      'Trợ lý thuyết minh chỉ trả lời trong phạm vi dữ liệu đã duyệt; AI có thể sai nên mọi nội dung công bố đều qua người kiểm duyệt',
    ],
    proof: 'Tour 360° và bản đồ số trên cổng di sản số xã Bình Minh và xã Đại Xuyên',
  },
  {
    slug: 'kinh-te-di-san',
    name: 'Công nghệ công nghiệp văn hóa và kinh tế di sản',
    chip: 'Kinh tế di sản',
    title: 'Công nghệ công nghiệp văn hóa và kinh tế di sản',
    short: 'Nội dung số, phim, hoạt hình, AI tạo sinh và sản phẩm văn hóa; tuyến trải nghiệm, du lịch thông minh; từng bước kết nối dịch vụ, kinh tế đêm và dữ liệu kinh tế văn hóa.',
    intro:
      'Khi di sản đã có dữ liệu, bước tiếp theo là để người dân, du khách đến, trải nghiệm và để giá trị văn hóa thành sản phẩm. Chúng tôi kể lại câu chuyện di sản bằng phim, hình ảnh, nhận diện, thiết kế tuyến trải nghiệm và kết nối thông tin sản phẩm, dịch vụ địa phương.',
    icon: 'map',
    art: 'du-lich-di-san',
    tone: 'lagoon',
    status: 'custom',
    value: 'Chuyển hóa tài nguyên văn hóa thành sản phẩm, dịch vụ và nguồn lực kinh tế.',
    problem:
      'Làng nghề, điểm đến có tài nguyên văn hóa nhưng khó phát triển thương hiệu, sản phẩm và thị trường; thiếu trải nghiệm khác biệt để thu hút khách. Nhiều di tích, làng nghề ở gần nhau nhưng chưa thành hành trình, câu chuyện hay nhưng thiếu hình ảnh, phim và sản phẩm để giới thiệu.',
    how: [
      'Khảo sát tài nguyên di sản, sản phẩm và dịch vụ địa phương',
      'Chọn câu chuyện từ hồ sơ đã duyệt; thiết kế tuyến và trải nghiệm theo chủ đề',
      'Sản xuất phim, hình ảnh, nhận diện, sản phẩm mẫu; ghi rõ nguồn',
      'Duyệt cùng đơn vị quản lý; kết nối đối tác địa phương khi được đồng ý',
    ],
    parts: [
      {
        id: 'noi-dung-van-hoa',
        name: 'Nội dung số và tài sản trí tuệ văn hóa',
        text: 'Kể lại câu chuyện di sản bằng bài viết, phim, hoạt hình, AI tạo sinh và bộ nhận diện; phân biệt rõ dữ kiện lịch sử, truyền tích và sáng tạo.',
        features: [
          { title: 'Câu chuyện và bài giới thiệu', text: 'Câu chuyện di tích, lễ hội, nghề truyền thống, viết dễ hiểu và có nguồn.', status: 'live' },
          { title: 'Phim, hoạt hình, thuyết minh', text: 'Phim giới thiệu, hoạt hình kể chuyện và thuyết minh cho di tích, làng nghề.', status: 'custom' },
          { title: 'Nội dung dựng bằng AI tạo sinh', text: 'Phim ngắn, hình minh họa dựng bằng AI từ truyền tích địa phương, ghi rõ là minh họa.', status: 'custom' },
          { title: 'Bộ nhận diện, thương hiệu địa phương', text: 'Logo, màu sắc, mẫu đồ họa cho làng nghề, điểm đến, sự kiện văn hóa.', status: 'custom' },
          { title: 'Nhân vật số, tài sản trí tuệ văn hóa (Cultural IP)', text: 'Nhân vật, bộ hình ảnh gắn với di sản, đăng ký và khai thác theo quyền sở hữu.', status: 'dev' },
          { title: 'Ấn phẩm và quà lưu niệm', text: 'Cẩm nang, bản đồ in, quà lưu niệm lấy cảm hứng từ hoa văn địa phương.', status: 'dev' },
        ],
      },
      {
        id: 'tuyen-tham-quan',
        name: 'Du lịch thông minh và kết nối dịch vụ',
        text: 'Kết nối di tích, làng nghề, lễ hội thành hành trình; giới thiệu điểm đến, lịch lễ hội; từng bước đặt vé, đặt dịch vụ và thương mại số.',
        features: [
          { title: 'Giới thiệu điểm đến', text: 'Thông tin điểm đến, lịch lễ hội, cẩm nang tham quan.', status: 'live' },
          { title: 'Thiết kế trải nghiệm', text: 'Hoạt động gắn với nghề truyền thống, lễ hội, ẩm thực địa phương.', status: 'custom' },
          { title: 'Bản đồ hành trình', text: 'Tuyến tham quan theo chủ đề và thời lượng, xem trên điện thoại.', status: 'pilot' },
          { title: 'Đặt vé, đặt dịch vụ', text: 'Kết nối vé tham quan, trải nghiệm, nơi ăn nghỉ quanh điểm đến.', status: 'dev' },
          { title: 'Thương mại số sản phẩm văn hóa', text: 'Giới thiệu và phân phối sản phẩm làng nghề, sản phẩm văn hóa trên nền tảng số.', status: 'dev' },
        ],
      },
      {
        id: 'kinh-te-dem',
        name: 'Kinh tế đêm, trình diễn và dữ liệu (định hướng)',
        text: 'Tuyến di sản ban đêm, trình chiếu đa phương tiện, nghệ thuật số; dữ liệu kinh tế đêm và hành vi du khách. Đang chuẩn bị, chưa phải sản phẩm hoàn thiện.',
        features: [
          { title: 'Tuyến di sản ban đêm', text: 'Hành trình tham quan buổi tối gắn với di tích, lễ hội.', status: 'dev' },
          { title: 'Trình chiếu đa phương tiện, trình diễn ánh sáng', text: 'Nghệ thuật số, trình chiếu lên công trình, sân khấu hóa câu chuyện di sản.', status: 'dev' },
          { title: 'Bản đồ và dữ liệu kinh tế đêm', text: 'Điểm đến, dịch vụ buổi tối theo khu, tuyến; tổng hợp dữ liệu để địa phương theo dõi.', status: 'dev' },
          { title: 'Phân tích hành vi du khách', text: 'Dữ liệu kinh tế văn hóa và du lịch phục vụ hoạch định.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Nội dung số: câu chuyện, phim, hoạt hình', 'Bộ sản phẩm văn hóa, bộ nhận diện', 'Tuyến trải nghiệm, thông tin điểm đến và lịch lễ hội', 'Nền tảng kết nối dịch vụ, báo cáo phân tích theo phạm vi hợp đồng'],
    demo: 'Cẩm nang di sản, phim tư liệu và câu chuyện lễ hội, nghề truyền thống trên cổng di sản Bình Minh và Đại Xuyên.',
    limits: [
      'Nội dung phân biệt rõ dữ kiện lịch sử, truyền tích và sáng tạo; nội dung dựng bằng AI ghi rõ là minh họa',
      'Hình ảnh, hoa văn di sản phải được đơn vị quản lý đồng ý',
      'Không thay thế đơn vị lữ hành trong việc tổ chức tour; thông tin dịch vụ chỉ đăng khi đơn vị cung cấp đồng ý',
    ],
  },
];

/** Lựa chọn "Bạn quan tâm đến" ở biểu mẫu liên hệ (yêu cầu 12/2026, mục D.12): ba nhóm giải pháp + hai mục này */
export const interestExtras = ['Gói doanh nghiệp, dòng họ', 'Tự đánh giá mức độ số hóa'];

/** 05 nhóm đối tượng phục vụ (Bộ nội dung chuẩn 12/2026, mục 02): bộ duy nhất cho Trang chủ, Giới thiệu, Giải pháp.
 *  role: chữ rất ngắn ở Trang chủ; pain: nỗi đau / nhu cầu; fit: giải pháp phù hợp; solutions: nhóm giải pháp liên quan.
 *  Phân biệt khách hàng trả tiền, đối tác triển khai và người sử dụng cuối: nhóm 05 gồm cả tổ chức và người thụ hưởng. */
export const audiences: { icon: string; role: string; title: string; pain: string; fit: string; solutions: ServiceSlug[] }[] = [
  { icon: 'temple', role: 'Quản lý', title: 'Cơ quan quản lý nhà nước', pain: 'Dữ liệu phân tán; khó kiểm kê, quản trị, thống kê, báo cáo và liên thông.', fit: 'Cơ sở dữ liệu, GIS, quản trị; dữ liệu kinh tế và du lịch.', solutions: ['du-lieu-di-san', 'kinh-te-di-san'] },
  { icon: 'database', role: 'Gìn giữ', title: 'Di tích, bảo tàng và tổ chức văn hóa', pain: 'Tư liệu có nguy cơ mai một; hạn chế lưu trữ, trưng bày và tiếp cận công chúng.', fit: 'Hồ sơ, kho số; VR360, 3D, bảo tàng số.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { icon: 'leaf', role: 'Sáng tạo', title: 'Làng nghề, hợp tác xã và đơn vị sáng tạo', pain: 'Có tài nguyên văn hóa nhưng khó phát triển thương hiệu, sản phẩm và thị trường.', fit: 'Dữ liệu làng nghề; nội dung số, Cultural IP, thương mại số.', solutions: ['du-lieu-di-san', 'kinh-te-di-san'] },
  { icon: 'compass', role: 'Kinh doanh', title: 'Doanh nghiệp, tập đoàn và điểm đến du lịch', pain: 'Thiếu trải nghiệm khác biệt; khó thu hút khách và gia tăng doanh thu.', fit: 'Trải nghiệm số; du lịch thông minh, đặt dịch vụ, kinh tế đêm.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'users', role: 'Khám phá', title: 'Cơ sở giáo dục, du khách và cộng đồng', pain: 'Khó tiếp cận thông tin; thiếu công cụ học tập, khám phá và trải nghiệm văn hóa hấp dẫn.', fit: 'Giáo dục số, AI thuyết minh, VR/AR; nội dung và trải nghiệm văn hóa.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
];

/** 08 nhóm công nghệ nền tảng (Bộ nội dung chuẩn 12/2026, mục 04): hỗ trợ chéo 3 nhóm giải pháp, không phải 8 ngành
 *  kinh doanh độc lập. name: tên gốc tiếng Anh (giữ nguyên trên mọi kênh); label: tên tiếng Việt; solutions: nhóm áp dụng. */
export const technologies: { icon: string; name: string; label: string; use: string; solutions: ServiceSlug[] }[] = [
  { icon: 'database', name: 'Data Technology', label: 'Công nghệ dữ liệu', use: 'Số hóa, chuẩn hóa, CMS/DAM, phân tích dữ liệu và báo cáo.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'map', name: 'Geospatial Technology', label: 'Công nghệ không gian địa lý', use: 'GIS, dữ liệu không gian, bản đồ và định vị.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'cube', name: '3D Scanning & Modeling', label: 'Quét và mô hình hóa 3D', use: 'LiDAR, Photogrammetry, quét và tái tạo hiện vật, công trình.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { icon: 'scan', name: 'Digital Twin', label: 'Bản sao số', use: 'Mô hình số gắn với dữ liệu và hiện trạng; hỗ trợ quản trị, theo dõi.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { icon: 'spark', name: 'Artificial Intelligence', label: 'Trí tuệ nhân tạo', use: 'Tìm kiếm, trợ lý ảo, thuyết minh, phân tích và AI tạo sinh.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'eye', name: 'Immersive Technology – VR/AR/XR', label: 'Công nghệ nhập vai', use: 'VR360, VR/AR/XR, triển lãm tương tác và trải nghiệm nhập vai.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'set', name: 'Cloud Computing & System Integration', label: 'Điện toán đám mây, tích hợp hệ thống', use: 'Lưu trữ, phân quyền, bảo mật, API và tích hợp hệ thống.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'ticket', name: 'Smart Tourism & Digital Commerce', label: 'Du lịch thông minh, thương mại số', use: 'Đặt vé, đặt dịch vụ, kết nối điểm đến, phân phối và phân tích hành vi.', solutions: ['kinh-te-di-san'] },
];

// Nam Kinh Digital khác gì
export const differences = {
  items: [
    { vs: 'Khác một công ty làm website', text: 'Website chỉ là nơi hiển thị. Chúng tôi bắt đầu từ dữ liệu: hồ sơ có nguồn, cấu trúc thống nhất, quy trình duyệt, để nội dung dùng lại được cho bản đồ, tour 360°, AI và ấn phẩm, và vẫn cập nhật được sau bàn giao.' },
    { vs: 'Khác một đơn vị chụp ảnh 360°', text: 'Tour 360° là một phần của trải nghiệm, không phải đích đến. Mỗi chú thích trong tour lấy từ hồ sơ đã được duyệt và gắn với bản đồ, cơ sở dữ liệu của di tích.' },
    { vs: 'Khác một sản phẩm AI đơn lẻ', text: 'AI chỉ đáng tin khi dữ liệu đáng tin. Trợ lý thuyết minh của chúng tôi mới là định hướng, chưa phải sản phẩm: chuẩn bị kho tri thức đã duyệt trước, rồi mới để AI trả lời trong phạm vi đó.' },
  ],
};

// Các con số, ghi thống nhất ở mọi trang: "140+ di tích trong danh mục số" (Bình Minh 72 + Đại Xuyên 74).
// value: số chạy đếm; prefix/suffix: chữ đứng trước/sau số; text: ô không phải số (hiện nguyên chữ).
export type Stat = { value?: number; prefix?: string; suffix?: string; text?: string; label: string };
export const stats: Stat[] = [
  { value: 140, suffix: '+', label: 'Di tích trong danh mục số' },
  { value: 28, label: 'Di tích cấp quốc gia' },
  { value: 5, suffix: '+', label: 'Tour 360° đã thực hiện' }, // Bình Minh 5 tour + Đại Xuyên (yêu cầu 12/2026 ghi "5+ tour 360°")
  { value: 2, label: 'Cổng di sản số cấp xã' }, // Bình Minh đã ra mắt, Đại Xuyên đang hoàn thiện (thay ô "Toàn quốc", yêu cầu 14/12/2026)
];

/** CHỈ SỐ NĂNG LỰC (Bộ nội dung chuẩn 12/2026, mục 07; trình bày ô số lớn kiểu protontech.vn) – khối "Chỉ số năng lực
 *  và dự án" trên trang chủ. Đủ bảy nhóm chỉ số của tài liệu, nhưng CHỈ hiện ô đã có số xác nhận (value hoặc text);
 *  ô để trống nghĩa là chưa xác nhận, không hiện. Không nâng khống: Marketing phối hợp nhân sự, kỹ thuật, kinh doanh,
 *  quản lý dự án xác nhận rồi mới điền.
 *  group: nhóm chỉ số trong tài liệu · source: căn cứ xác nhận (nội bộ, không hiện) · hero: hiện ở dòng số liệu dưới phần đầu trang chủ */
export type Capability = { group: string; icon: string; label: string; value?: number; prefix?: string; suffix?: string; text?: string; source?: string; hero?: boolean /* không còn dùng: dòng số liệu đầu trang chủ đã gỡ (14/12/2026) */ };
export const capabilities: Capability[] = [
  { group: 'Di sản, hồ sơ và tài nguyên số', icon: 'temple', value: 140, suffix: '+', label: 'Di tích trong danh mục số', source: 'Danh mục trên hai cổng: Bình Minh 72, Đại Xuyên 74', hero: true },
  { group: 'Di sản, hồ sơ và tài nguyên số', icon: 'doc', value: 28, label: 'Di tích cấp quốc gia trong danh mục', source: 'Bình Minh 14, Đại Xuyên 14' },
  { group: 'Di sản, hồ sơ và tài nguyên số', icon: 'eye', value: 5, suffix: '+', label: 'Tour 360° đã thực hiện', source: 'Bình Minh: Đình Nội, Đình Ngoại, Đền Vĩ, Chùa Khê Tang, Miếu Thượng Thanh; Đại Xuyên: Đình Cổ Chế' },
  { group: 'Dự án', icon: 'map', value: 2, label: 'Cổng di sản số cấp xã', source: 'Bình Minh đã ra mắt, Đại Xuyên đang hoàn thiện', hero: true },
  { group: 'Nhân sự', icon: 'users', label: 'Nhân sự Nam Kinh Digital' },
  { group: 'Kỹ sư, chuyên gia công nghệ', icon: 'spark', label: 'Kỹ sư, chuyên gia công nghệ' },
  { group: 'Khách hàng, đối tác, địa phương', icon: 'pin', label: 'Khách hàng, đối tác, địa phương' },
  { group: 'Sản phẩm, nền tảng công nghệ', icon: 'cube', label: 'Sản phẩm, nền tảng có demo' },
  { group: 'Nghiên cứu và chuyển giao', icon: 'chart', label: 'Nghiên cứu và chuyển giao' },
];
/** Ô chỉ số đã xác nhận (có số hoặc chữ) */
export const confirmedCapabilities = (list: Capability[]) => list.filter((c) => c.value != null || (c.text ?? '').trim() !== '');

// Chữ trên nút của dự án chưa có địa chỉ chính thức (url để trống)
export const comingSoon = 'Sắp ra mắt';

// DỰ ÁN – cổng di sản số cấp xã (số liệu lấy từ chính website của từng dự án).
// url: địa chỉ chính thức; để trống khi chưa ra mắt (không dẫn tới bản thử nghiệm) → hiện nút "Sắp ra mắt".
export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  location: string;
  status: string;
  live: boolean; // true: đã ra mắt; false: đang hoàn thiện
  url: string; // để trống khi chưa có địa chỉ chính thức
  summary: string;
  stats: { value: string; label: string }[];
  features: string[];
  highlights: string;
  // Quy chuẩn case study (Bộ nội dung chuẩn 12/2026, mục 07): bối cảnh và bài toán · nhóm giải pháp, công nghệ ứng dụng ·
  // đầu ra · tiến độ · hiệu quả đo lường (chỉ ghi kết quả thực tế đã xác nhận, ghi rõ nếu là mục tiêu dự kiến).
  // Ô để trống thì không hiện.
  context: string;
  solutions: ServiceSlug[];
  tech: string[]; // tên trong technologies (08 nhóm công nghệ)
  outputs: string;
  timeline?: string;
  results?: string;
  image: string;
  imageAlt: string;
  image2: string;
  image2Alt: string;
  // Ảnh chụp màn hình cổng di sản (giao diện sản phẩm), ảnh đầu dùng ở trang chủ
  screens: { src: string; alt: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'binh-minh',
    name: 'Miền di sản Bình Minh',
    tagline: 'Cổng di sản số cấp xã',
    location: 'Xã Bình Minh, Hà Nội',
    status: 'Đã ra mắt',
    live: true,
    url: 'https://disanbinhminh.com/',
    summary: 'Số hóa danh mục di tích của xã: hồ sơ từng di tích có nguồn, bản đồ số với ranh giới xã, tour 360° và tư liệu di sản phi vật thể như hội Bình Đà, nghề làm tương Cự Đà.',
    stats: [
      { value: '72', label: 'di tích trong danh mục' },
      { value: '14', label: 'di tích quốc gia' },
      { value: '360°', label: 'tham quan ảo 360°, flycam' },
    ],
    features: ['Hồ sơ di tích', 'Bản đồ số', 'Tour 360°', 'Ảnh flycam', 'Lễ hội & nghề truyền thống', 'Cẩm nang'],
    highlights: 'Tour 360°: Đình Nội, Đình Ngoại, Đền Vĩ, Chùa Khê Tang, Miếu Thượng Thanh',
    context: 'Xã có 72 di tích, 14 di tích cấp quốc gia, cùng hội Bình Đà và nghề làm tương Cự Đà. Tư liệu cần một nơi tra cứu thống nhất, có nguồn, xem được trên điện thoại.',
    solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'],
    tech: ['Data Technology', 'Geospatial Technology', 'Immersive Technology – VR/AR/XR'],
    outputs: 'Cổng di sản số đã ra mắt: danh mục và hồ sơ 72 di tích, bản đồ số có ranh giới xã, 5 tour 360°, ảnh flycam, tư liệu lễ hội và nghề truyền thống, cẩm nang.',
    image: '/images/du-an/binh-minh-dinh-noi.webp',
    imageAlt: 'Đình Nội và ao sen nhìn từ trên cao, giữa những mái nhà làng Bình Đà',
    image2: '/images/du-an/binh-minh-den-vi.webp',
    image2Alt: 'Tòa Tiền tế Đền Vĩ nhìn từ sân đền',
    screens: [
      { src: '/images/san-pham/binh-minh-trang-chu.webp', alt: 'Trang chủ cổng di sản số Bình Minh: video flycam và số liệu di tích' },
      { src: '/images/san-pham/binh-minh-ban-do.webp', alt: 'Bản đồ số 72 di tích xã Bình Minh với ranh giới xã và bộ lọc' },
    ],
  },
  {
    slug: 'dai-xuyen',
    name: 'Không gian di sản Đại Xuyên',
    tagline: 'Cổng di sản số cấp xã',
    location: 'Xã Đại Xuyên, Hà Nội',
    status: 'Đang hoàn thiện',
    live: false,
    url: '', // đang hoàn thiện: chưa có địa chỉ chính thức
    summary: 'Không gian di sản của xã bên sông Hồng, hình thành từ bảy miền làng: danh mục 74 di tích, bản đồ, hồ sơ chuyên sâu, tour 360°, hát trống quân Phúc Lâm, lịch hội làng và hành trình du lịch văn hóa tâm linh.',
    stats: [
      { value: '74', label: 'di tích trong danh mục' },
      { value: '14', label: 'di tích quốc gia' },
      { value: '7', label: 'miền làng' },
    ],
    features: ['Hồ sơ di tích', 'Bản đồ số', 'Tour 360°', 'Lịch hội làng', 'Hát trống quân', 'Hành trình trải nghiệm'],
    highlights: 'Điểm nhấn: Đình Cổ Chế, Đình Kim Quy, chùa Viên Quang, chùa Viên Minh',
    context: 'Xã bên sông Hồng hình thành từ bảy miền làng, có 74 di tích, 14 di tích cấp quốc gia, hát trống quân Phúc Lâm và nhiều hội làng. Cần một không gian số giới thiệu di sản theo từng miền làng.',
    solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'],
    tech: ['Data Technology', 'Geospatial Technology', 'Immersive Technology – VR/AR/XR'],
    outputs: 'Đang hoàn thiện: danh mục 74 di tích, bản đồ, hồ sơ chuyên sâu, tour 360°, lịch hội làng, hành trình du lịch văn hóa tâm linh.',
    image: '/images/du-an/dai-xuyen-dinh-co-che.webp',
    imageAlt: 'Toàn cảnh Đình Cổ Chế bên hồ, mái ngói đỏ giữa làng và đồng ruộng, nhìn từ trên cao',
    image2: '/images/du-an/dai-xuyen-dinh-kim-quy.webp',
    image2Alt: 'Mặt chính Đình Kim Quy mái ngói, hai đèn đá trước thềm, lúc hoàng hôn',
    screens: [
      { src: '/images/san-pham/dai-xuyen-danh-muc.webp', alt: 'Danh mục 74 di tích Đại Xuyên, tìm và lọc theo cấp xếp hạng, loại hình, miền làng' },
      { src: '/images/san-pham/dai-xuyen-tour-360.webp', alt: 'Tour 360° Đình Cổ Chế: chọn tham quan theo lộ trình hoặc tự do' },
      { src: '/images/san-pham/dai-xuyen-trang-chu.webp', alt: 'Trang chủ cổng di sản số Đại Xuyên' },
    ],
  },
];

// Thông điệp cho 05 nhóm đối tượng (khối đỏ đô cuối trang Dự án), cùng thứ tự với audiences
export const testimonials = [
  { quote: 'Dữ liệu di sản có nguồn, có cấu trúc, phục vụ kiểm kê, quản trị, báo cáo và bàn giao đủ tệp gốc.', name: 'Với cơ quan quản lý', role: 'Dữ liệu tập trung, liên thông' },
  { quote: 'Hồ sơ số, tour 360° và mô hình 3D giúp lưu giữ tư liệu và đưa di sản đến gần công chúng.', name: 'Với di tích, bảo tàng', role: 'Tư liệu được gìn giữ, trưng bày' },
  { quote: 'Kể câu chuyện làng nghề bằng hình ảnh, nhận diện và sản phẩm mang bản sắc.', name: 'Với làng nghề, hợp tác xã', role: 'Bản sắc thành sản phẩm' },
  { quote: 'Giới thiệu điểm đến bằng hình ảnh thật, tham quan 360° và thông tin dễ dùng trên điện thoại.', name: 'Với doanh nghiệp, điểm đến', role: 'Trải nghiệm khác biệt' },
  { quote: 'Khám phá di sản dễ hiểu, có nguồn, bằng nhiều ngôn ngữ.', name: 'Với giáo dục, cộng đồng', role: 'Di sản gần hơn với mọi người' },
];

export const faqs = [
  { q: 'Nam Kinh Digital khác gì một công ty làm website hay chụp ảnh 360°?', a: 'Chúng tôi bắt đầu từ dữ liệu di sản: hồ sơ có nguồn, cấu trúc thống nhất, quy trình duyệt. Website, tour 360°, bản đồ hay AI đều dùng chung nguồn dữ liệu đó và cập nhật được sau bàn giao.' },
  { q: 'Tour 360°, mô hình 3D và bản sao số khác nhau thế nào?', a: 'Tour 360° giúp tham quan không gian từ xa. Mô hình 3D mô tả hình khối công trình, hiện vật. Bản sao số được dựng theo yêu cầu đo đạc, có cấu trúc dữ liệu và tiêu chuẩn phục vụ nghiên cứu, quản lý.' },
  { q: 'Dữ liệu di sản sau khi số hóa thuộc về ai?', a: 'Quyền sở hữu, quyền sử dụng, sao lưu và xuất dữ liệu được thống nhất bằng văn bản với đơn vị quản lý trước khi triển khai. Chúng tôi không sử dụng hay thương mại hóa dữ liệu di sản khi chưa được phép.' },
  { q: 'Trợ lý AI có trả lời sai không?', a: 'Có thể. Vì vậy AI chỉ trả lời trong phạm vi tư liệu đã được duyệt, dẫn nguồn khi có thể, nói rõ khi không đủ dữ liệu, và mọi bản demo đều có người kiểm duyệt. Chức năng AI hiện đang phát triển.' },
  { q: 'Có thể triển khai từng phần không?', a: 'Có. Ba nhóm giải pháp có thể triển khai riêng từng nhóm. Nhiều đơn vị bắt đầu từ kiểm kê và lập hồ sơ số, sau đó mới mở rộng sang trải nghiệm số và kinh tế di sản.' },
  { q: 'Kể Miền Di Sản là gì?', a: 'Kênh nội dung cộng đồng do Nam Kinh Digital vận hành, giới thiệu di tích, làng nghề và câu chuyện địa phương.' },
];

/** 3 giá trị mang lại (Bộ nội dung chuẩn 12/2026, mục 06): Bảo tồn – Phát huy – Phát triển. tag: tên tiếng Anh gốc */
export const values: { title: string; text: string; tag?: string }[] = [
  { title: 'Bảo tồn số', tag: 'Digital Preservation', text: 'Gìn giữ và quản trị tài nguyên văn hóa bằng công nghệ.' },
  { title: 'Phát huy giá trị', tag: 'Digital Engagement', text: 'Đưa văn hóa đến gần cộng đồng qua trải nghiệm thông minh.' },
  { title: 'Phát triển kinh tế', tag: 'Digital Economy', text: 'Chuyển hóa tài nguyên văn hóa thành sản phẩm, dịch vụ và nguồn lực kinh tế.' },
];

// Lộ trình phát triển 2026–2029 (từ 2028 là định hướng)
export const milestones = [
  { year: 2026, text: 'Ra mắt cổng di sản số xã Bình Minh và xây dựng cổng di sản số xã Đại Xuyên (đang hoàn thiện), Hà Nội; đưa hơn 140 di tích vào danh mục số cùng lễ hội, nghề truyền thống của làng.' },
  { year: 2027, text: 'Hoàn thiện cơ sở dữ liệu di sản cùng quy trình duyệt, cập nhật dữ liệu với đơn vị quản lý. Nhân rộng mô hình cổng di sản số sang các xã, điểm đến khác; thử nghiệm trợ lý hỏi đáp trên dữ liệu đã duyệt.' },
  { year: 2028, text: 'Định hướng: mở rộng sang bảo tàng, làng nghề và khu du lịch với trải nghiệm 360°/3D, thuyết minh đa ngôn ngữ, nội dung và sản phẩm văn hóa.' },
  { year: 2029, text: 'Định hướng: kết nối dữ liệu giữa các điểm đến khi được phép, hỗ trợ thiết kế tuyến tham quan và phát triển kinh tế di sản địa phương.' },
];

export const team = [
  { name: 'Nguyễn Văn A', role: 'Giám đốc điều hành', bio: 'Định hướng chiến lược và quan hệ hợp tác của Nam Kinh Digital.' },
  { name: 'Trần Thị B', role: 'Giám đốc công nghệ', bio: 'Phụ trách nền tảng dữ liệu di sản và các tích hợp hệ thống.' },
  { name: 'Lê Văn C', role: 'Trưởng bộ phận số hóa di sản', bio: 'Phụ trách số hóa hồ sơ, chụp 360°, flycam và bản đồ số.' },
  { name: 'Phạm Thị D', role: 'Trưởng bộ phận nội dung', bio: 'Phụ trách biên tập nội dung văn hóa và cộng đồng Kể Miền Di Sản.' },
];

// Dải chữ chạy: các loại di sản và đơn vị mà giải pháp phục vụ
export const partners = ['Di tích lịch sử', 'Đình, đền, chùa', 'Bảo tàng', 'Làng nghề', 'Làng cổ', 'Lễ hội truyền thống', 'Hợp tác xã', 'Đơn vị văn hóa', 'Khu du lịch', 'UBND xã, phường', 'Ban quản lý di tích'];

// =============================================================
//  NỘI DUNG THEO TÀI LIỆU YÊU CẦU 12/2026 (Phần D), đặt ở các trang con:
//  roadmap → Giải pháp (#lo-trinh) · packages → Giải pháp (#goi-doanh-nghiep)
//  dataStandards → trang Dữ liệu di sản (/giai-phap/du-lieu-di-san)
// =============================================================

/** 05 giai đoạn triển khai (Bộ nội dung chuẩn 12/2026, mục 05): bộ duy nhất, dùng chung cho trang chủ, trang Giới thiệu
 *  và trang Giải pháp (#lo-trinh); thay cho "chuỗi giá trị" và "lộ trình số hóa" trước đây.
 *  output: kết quả bàn giao theo phạm vi; solutions: nhóm giải pháp liên quan (liên kết dưới mỗi giai đoạn) */
export const roadmap: { title: string; text: string; output?: string; solutions: ServiceSlug[] }[] = [
  { title: 'Khảo sát và kiến tạo dữ liệu', text: 'Khảo sát hiện trạng, kiểm kê, thu thập, phân loại và chuẩn hóa dữ liệu.', output: 'Báo cáo khảo sát, danh mục, bộ tiêu chí dữ liệu.', solutions: ['du-lieu-di-san'] },
  { title: 'Số hóa và mô hình hóa', text: 'Ứng dụng 360°, GIS, 3D và công nghệ thu thập dữ liệu để xây dựng tài nguyên số.', output: 'Hồ sơ số, dữ liệu không gian, mô hình hoặc tour số.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { title: 'Phát triển nền tảng và tích hợp công nghệ', text: 'Xây dựng cơ sở dữ liệu, phần mềm, hệ thống quản trị; tích hợp AI, Digital Twin và công nghệ phù hợp từng bài toán.', output: 'Nền tảng phần mềm, dữ liệu, cấu hình tích hợp.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { title: 'Phát triển trải nghiệm và khai thác giá trị', text: 'Ứng dụng công nghệ vào truyền thông, giáo dục, du lịch, sản phẩm công nghiệp văn hóa và thương mại số.', output: 'Nội dung, sản phẩm và trải nghiệm; phương án khai thác.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
  { title: 'Vận hành thông minh và mở rộng', text: 'Quản trị, cập nhật, phân tích dữ liệu, đo lường hiệu quả, tối ưu hệ thống và nhân rộng mô hình.', output: 'Tài liệu vận hành, đào tạo, báo cáo hiệu quả và kế hoạch cập nhật.', solutions: [] },
];

/** Gói dành cho doanh nghiệp và cộng đồng (icon: tên trong components/Icon.astro) */
export const packages: { title: string; text: string; icon: string }[] = [
  { title: 'Điểm du lịch số', text: 'Tour 360°, bản đồ, thuyết minh, mã QR, nội dung ngắn cho khu du lịch, khu tâm linh.', icon: 'pin' },
  { title: 'Gia phả số', text: 'Số hóa gia phả, sắc phong, văn bia; cây phả hệ trực tuyến cho dòng họ.', icon: 'database' },
  { title: 'Bảo tàng thương hiệu số', text: 'Lịch sử doanh nghiệp, tư liệu, phim kỷ niệm trên một trang trưng bày số.', icon: 'film' },
  { title: 'Danh mục hiện vật số', text: 'Chụp, mô tả, dựng 3D hiện vật cho bảo tàng tư nhân, nhà sưu tầm.', icon: 'cube' },
];

/** Sáu tiêu chí của dữ liệu đạt chuẩn + dòng cam kết */
export const dataStandards: { items: { title: string; text: string }[]; promise: string[] } = {
  items: [
    { title: 'Định danh', text: 'Mỗi di sản có mã riêng, đối chiếu được với mã của cơ quan quản lý.' },
    { title: 'Nguồn gốc', text: 'Mỗi thông tin ghi rõ nguồn tư liệu, người nhập, người thẩm định.' },
    { title: 'Chuẩn kỹ thuật', text: 'Định dạng ảnh, tọa độ, siêu dữ liệu theo hướng dẫn của cơ quan có thẩm quyền.' },
    { title: 'Tìm kiếm', text: 'Tra cứu theo tên, loại hình, cấp xếp hạng, vị trí.' },
    { title: 'Kết nối', text: 'Xuất định dạng mở, đồng bộ qua API với hệ thống của tỉnh, thành phố và quốc gia.' },
    { title: 'Tái sử dụng', text: 'Dùng được cho quản lý, giáo dục, du lịch, sản phẩm sáng tạo.' },
  ],
  promise: ['Dữ liệu thuộc quyền của chủ sở hữu', 'Máy chủ đặt tại Việt Nam', 'Bàn giao toàn bộ tệp gốc và tài khoản quản trị'],
};
