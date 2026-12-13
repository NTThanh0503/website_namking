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
  // Câu định vị và khẩu hiệu thương hiệu
  slogan: 'Số hóa chuẩn – Di sản sống',
  // Câu định vị (dùng ở trang Giới thiệu, hồ sơ năng lực)
  positioning: 'Đối tác số hóa di sản theo lộ trình chuẩn',
  positioningLong:
    'Nam Kinh Digital là đối tác số hóa di sản theo lộ trình chuẩn, giúp địa phương và doanh nghiệp biến di sản thành dữ liệu tin cậy và nguồn lực phát triển.',
  tagline: 'Đánh thức giá trị di sản và thương hiệu bằng công nghệ',
  description:
    'Nam Kinh Digital – thương hiệu công nghệ của Nam Kinh Group – phát triển giải pháp số hóa, quản lý dữ liệu, bảo tồn và phát huy giá trị di sản văn hóa, làng nghề, bảo tàng và điểm đến.',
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
  { label: 'Dự án', href: '/du-an' },
  { label: 'Tin tức', href: '/tin-tuc' },
  { label: 'Liên hệ', href: '/lien-he' },
];

// Tình trạng triển khai (chỉ dùng nội bộ, không hiện thành nhãn): live, custom = đã làm được
// (đang chạy hoặc làm theo từng dự án); pilot, dev = chưa có, chỉ ghi ở dòng "Định hướng phát triển".
// Bộ phận Công nghệ/Sản phẩm xác nhận trước khi sửa.
export type Status = 'live' | 'pilot' | 'dev' | 'custom';

// Ba nhóm giải pháp (yêu cầu 12/2026, mục B.4: gộp bảy trang giải pháp cũ thành ba). Đường dẫn cũ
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
  forWho: string[];
  demo: string; // hình ảnh/demo hiện có
  limits: string[]; // phạm vi và giới hạn
  proof?: string; // dự án thật đã dùng giải pháp này (dẫn sang trang Dự án)
};

/** Mọi chức năng của một nhóm (gộp từ các mục con) */
export const allFeatures = (s: Service) => s.parts.flatMap((p) => p.features);

export const services: Service[] = [
  {
    slug: 'du-lieu-di-san',
    name: 'Dữ liệu di sản',
    chip: 'Dữ liệu di sản',
    title: 'Dữ liệu di sản',
    short: 'Kiểm kê, lập hồ sơ số và chuẩn hóa dữ liệu di sản; lưu trữ có cấu trúc, bàn giao đủ tệp gốc cho chủ sở hữu.',
    intro:
      'Mỗi di tích, hiện vật có một hồ sơ số theo bộ trường thống nhất: tên gọi, vị trí, cấp xếp hạng, nguồn tư liệu, hình ảnh và câu chuyện, ghi rõ người nhập và người thẩm định. Hồ sơ được lưu trong kho dữ liệu có cấu trúc, làm nền cho cổng di sản, bản đồ số, tour 360° và các sản phẩm khác.',
    icon: 'database',
    art: 'co-so-du-lieu',
    tone: 'jade',
    status: 'live',
    problem:
      'Hồ sơ di tích, hiện vật thường nằm rải rác ở bản giấy, ảnh chụp riêng lẻ và trí nhớ của người trông coi. Khi đã số hóa lại nằm ở nhiều tệp, nhiều website, mỗi nơi một cách ghi, không rõ bản nào mới nhất và nguồn từ đâu.',
    how: [
      'Khảo sát, thống nhất danh mục và cấu trúc dữ liệu cùng đơn vị quản lý',
      'Thu thập tư liệu, chụp ảnh, ghi chép câu chuyện tại di tích',
      'Đối chiếu nguồn, nhập hồ sơ theo bộ trường chuẩn, ghi người thẩm định',
      'Chủ sở hữu duyệt; lưu trữ, phân quyền cập nhật và bàn giao tệp gốc',
    ],
    parts: [
      {
        id: 'kiem-ke-ho-so',
        name: 'Kiểm kê và hồ sơ số',
        text: 'Lập danh mục di sản đầy đủ và hồ sơ số cho từng di tích, hiện vật; mỗi thông tin ghi nguồn và người duyệt.',
        features: [
          { title: 'Danh mục di sản thống nhất', text: 'Danh mục di tích của địa phương, lọc theo cấp xếp hạng, loại hình, địa bàn.', status: 'live' },
          { title: 'Hồ sơ số di tích, hiện vật', text: 'Tên gọi, vị trí, niên đại, cấp xếp hạng, nguồn tư liệu, hình ảnh và câu chuyện; mỗi hồ sơ ghi rõ nguồn và người duyệt.', status: 'live' },
          { title: 'Lưu trữ tư liệu gốc', text: 'Ảnh, video, bản chụp tư liệu được lưu đầy đủ, bàn giao cho chủ sở hữu.', status: 'live' },
        ],
      },
      {
        id: 'kho-du-lieu',
        name: 'Kho dữ liệu và kết nối',
        text: 'Tổ chức dữ liệu có cấu trúc, xuất được khi bàn giao; từng bước mở tra cứu, phân quyền và kết nối hệ thống.',
        features: [
          { title: 'Kho hồ sơ có cấu trúc', text: 'Di tích, hiện vật, lễ hội, nhân vật, tọa độ và tư liệu đa phương tiện theo một cấu trúc thống nhất.', status: 'live' },
          { title: 'Dữ liệu hỗ trợ du lịch', text: 'Tổng hợp điểm đến, tuyến trải nghiệm và thông tin sử dụng để hỗ trợ hoạch định, giới thiệu.', status: 'custom' },
          { title: 'Chuẩn hóa và quản trị', text: 'Lịch sử phiên bản, quy trình duyệt và phân quyền ai được cập nhật nội dung nào.', status: 'dev' },
          { title: 'Kết nối hệ thống của tỉnh, thành phố', text: 'Xuất định dạng mở, đồng bộ qua API theo hướng dẫn của cơ quan có thẩm quyền.', status: 'dev' },
          { title: 'Phân tích tương tác', text: 'Báo cáo lượt truy cập, lượt quét QR, nội dung được quan tâm. Lượt quét QR không tính là số khách thực tế.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Danh mục di sản thống nhất', 'Hồ sơ số cho từng di tích, hiện vật', 'Kho hồ sơ có cấu trúc', 'Toàn bộ tệp gốc và dữ liệu xuất được khi bàn giao'],
    forWho: ['UBND tỉnh, thành phố; Sở Văn hóa, Thể thao và Du lịch', 'UBND xã, phường; ban quản lý di tích', 'Bảo tàng, đơn vị lưu trữ tư liệu', 'Dòng họ, doanh nghiệp có tư liệu, bộ sưu tập cần lưu giữ'],
    demo: 'Danh mục và hồ sơ di tích trên cổng di sản số xã Bình Minh và xã Đại Xuyên.',
    limits: [
      'Nội dung chỉ công bố khi đã đối chiếu nguồn và được đơn vị quản lý hoặc chủ sở hữu duyệt',
      'Quyền sở hữu, quyền sử dụng, sao lưu và xuất dữ liệu được thống nhất bằng văn bản trước khi triển khai',
      'Không sử dụng hay thương mại hóa dữ liệu di sản khi chưa được phép; dữ liệu cá nhân (nếu có) xử lý theo quy định',
    ],
    proof: 'Danh mục di tích trên cổng di sản số xã Bình Minh và xã Đại Xuyên',
  },
  {
    slug: 'trai-nghiem-so',
    name: 'Trải nghiệm số',
    chip: 'Trải nghiệm số',
    title: 'Trải nghiệm số',
    short: 'Cổng di sản số, bản đồ số, mã QR, tham quan ảo 360°, flycam và mô hình 3D, đưa di sản đến gần người dân và du khách.',
    intro:
      'Từ hồ sơ đã duyệt, chúng tôi dựng cổng di sản số, bản đồ, tour 360° và mô hình 3D để người dân, học sinh và du khách tìm hiểu di tích từ xa hoặc ngay tại chỗ. Khi cần số liệu đo đạc cho nghiên cứu, tu bổ, đó là bản sao số.',
    icon: 'compass',
    art: 'trai-nghiem-360-3d',
    tone: 'lantern',
    status: 'live',
    problem:
      'Nhiều người chưa thể đến tận nơi; nhiều gian thờ, hiện vật không mở cửa thường xuyên. Ảnh chụp thông thường không cho thấy không gian của cả công trình, còn thông tin về di tích khó tìm trên điện thoại.',
    how: [
      'Khảo sát, chọn điểm chụp và nội dung cần giới thiệu',
      'Chụp ảnh 360°, flycam; chụp hoặc quét hiện vật cần dựng 3D',
      'Dựng cổng di sản, bản đồ và tour; chú thích lấy từ hồ sơ đã duyệt',
      'Gắn mã QR tại di tích, nhúng vào màn hình trưng bày',
    ],
    parts: [
      {
        id: 'cong-di-san',
        name: 'Cổng di sản số, bản đồ và mã QR',
        text: 'Mỗi di tích có trang riêng xem tốt trên điện thoại, đặt trên bản đồ số và mở được bằng mã QR tại chỗ.',
        features: [
          { title: 'Trang giới thiệu di tích', text: 'Mỗi di tích có một trang riêng, xem tốt trên điện thoại.', status: 'live' },
          { title: 'Bản đồ số', text: 'Vị trí di tích trên bản đồ, lọc theo loại hình và cấp xếp hạng, kèm ranh giới địa phương.', status: 'live' },
          { title: 'Mã QR tại di tích', text: 'Quét mã tại chỗ để mở trang giới thiệu, không cần cài ứng dụng.', status: 'custom' },
        ],
      },
      {
        id: 'tham-quan-360',
        name: 'Tham quan ảo 360° và mô hình 3D',
        text: 'Đi qua từng không gian di tích từ xa; xem toàn cảnh từ trên cao; xoay xem hình khối công trình, hiện vật.',
        features: [
          { title: 'Tour ảnh 360°', text: 'Đi qua từng không gian, từ cổng vào đến các gian thờ, kèm điểm chú thích.', status: 'live' },
          { title: 'Ảnh flycam', text: 'Toàn cảnh di tích và cảnh quan làng nhìn từ trên cao.', status: 'live' },
          { title: 'Mô hình 3D công trình, hiện vật', text: 'Dựng hình khối để xoay xem, trưng bày trực tuyến, có ghi chú.', status: 'custom' },
          { title: 'Nhúng đa kênh', text: 'Đưa tour và mô hình vào trang di tích, bản đồ số và màn hình trưng bày.', status: 'live' },
        ],
      },
      {
        id: 'ban-sao-so',
        name: 'Bản sao số',
        text: 'Mô hình dựng từ số liệu đo đạc, gắn hồ sơ và hiện trạng, phục vụ nghiên cứu, quản lý, tu bổ; thực hiện cùng đơn vị đo đạc chuyên môn.',
        features: [
          { title: 'Mô hình theo mục đích sử dụng', text: 'Độ chính xác thống nhất theo mục đích: lưu trữ, nghiên cứu hay tu bổ.', status: 'custom' },
          { title: 'Lớp dữ liệu gắn với mô hình', text: 'Hồ sơ, hiện trạng, tư liệu gắn vào từng bộ phận công trình.', status: 'custom' },
          { title: 'Mô tả tiêu chuẩn', text: 'Ghi rõ phương pháp đo, độ chính xác và định dạng dữ liệu.', status: 'custom' },
        ],
      },
      {
        id: 'tro-ly-thuyet-minh',
        name: 'Trợ lý thuyết minh (định hướng)',
        text: 'Hỏi đáp và thuyết minh đa ngôn ngữ chỉ dựa trên dữ liệu đã duyệt, ghi nguồn, có người kiểm duyệt. Chưa phải sản phẩm hoàn thiện.',
        features: [
          { title: 'Trợ lý hỏi đáp', text: 'Trả lời về di tích chỉ dựa trên tư liệu đã duyệt, ghi nguồn và nói rõ khi không đủ dữ liệu.', status: 'dev' },
          { title: 'Thuyết minh đa ngôn ngữ', text: 'Bản thuyết minh văn bản, âm thanh từ nội dung đã thẩm định.', status: 'dev' },
          { title: 'Tìm kiếm thông minh', text: 'Tra cứu di tích, hiện vật, lễ hội bằng câu hỏi tự nhiên.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Cổng di sản số và trang giới thiệu di tích', 'Bản đồ số, mã QR đặt tại di tích', 'Tour 360° có chú thích, ảnh flycam', 'Mô hình 3D, bản sao số (theo dự án)'],
    forWho: ['UBND xã, phường; ban quản lý di tích, bảo tàng', 'Khu du lịch, khu tâm linh, làng cổ', 'Khách sạn, khu nghỉ dưỡng, phòng trưng bày doanh nghiệp', 'Trường học dùng làm học liệu'],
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
    name: 'Kinh tế di sản và kinh tế đêm',
    chip: 'Kinh tế di sản',
    title: 'Kinh tế di sản và kinh tế đêm',
    short: 'Tuyến tham quan, sản phẩm làng nghề, nội dung và sản phẩm văn hóa; từng bước phát triển tuyến di sản ban đêm và dữ liệu kinh tế đêm.',
    intro:
      'Khi di sản đã có dữ liệu, bước tiếp theo là để người dân, du khách đến, trải nghiệm và để giá trị văn hóa thành sản phẩm. Chúng tôi kể lại câu chuyện di sản bằng phim, hình ảnh, nhận diện, thiết kế tuyến tham quan và kết nối thông tin sản phẩm, dịch vụ địa phương.',
    icon: 'map',
    art: 'du-lich-di-san',
    tone: 'lagoon',
    status: 'custom',
    problem:
      'Nhiều di tích, làng nghề ở gần nhau nhưng chưa thành hành trình; câu chuyện hay nhưng thiếu hình ảnh, phim và sản phẩm để giới thiệu. Du khách không biết nên đi đâu, xem gì; sản phẩm địa phương khó đến được với khách.',
    how: [
      'Khảo sát tài nguyên di sản, sản phẩm và dịch vụ địa phương',
      'Chọn câu chuyện từ hồ sơ đã duyệt; thiết kế tuyến và trải nghiệm theo chủ đề',
      'Sản xuất phim, hình ảnh, nhận diện, sản phẩm mẫu; ghi rõ nguồn',
      'Duyệt cùng đơn vị quản lý; kết nối đối tác địa phương khi được đồng ý',
    ],
    parts: [
      {
        id: 'noi-dung-van-hoa',
        name: 'Nội dung và sản phẩm văn hóa',
        text: 'Kể lại câu chuyện di sản bằng bài viết, phim, hoạt hình và bộ nhận diện; phân biệt rõ dữ kiện lịch sử, truyền tích và sáng tạo.',
        features: [
          { title: 'Câu chuyện và bài giới thiệu', text: 'Câu chuyện di tích, lễ hội, nghề truyền thống, viết dễ hiểu và có nguồn.', status: 'live' },
          { title: 'Phim, hoạt hình, thuyết minh', text: 'Phim giới thiệu, hoạt hình kể chuyện và thuyết minh cho di tích, làng nghề.', status: 'custom' },
          { title: 'Bộ nhận diện', text: 'Logo, màu sắc, mẫu đồ họa cho làng nghề, điểm đến, sự kiện văn hóa.', status: 'custom' },
          { title: 'Ấn phẩm và quà lưu niệm', text: 'Cẩm nang, bản đồ in, quà lưu niệm lấy cảm hứng từ hoa văn địa phương.', status: 'dev' },
        ],
      },
      {
        id: 'tuyen-tham-quan',
        name: 'Tuyến tham quan và trải nghiệm',
        text: 'Kết nối di tích, làng nghề, lễ hội thành hành trình; giới thiệu điểm đến, lịch lễ hội và hoạt động trải nghiệm.',
        features: [
          { title: 'Giới thiệu điểm đến', text: 'Thông tin điểm đến, lịch lễ hội, cẩm nang tham quan.', status: 'live' },
          { title: 'Thiết kế trải nghiệm', text: 'Hoạt động gắn với nghề truyền thống, lễ hội, ẩm thực địa phương.', status: 'custom' },
          { title: 'Bản đồ hành trình', text: 'Tuyến tham quan theo chủ đề và thời lượng, xem trên điện thoại.', status: 'pilot' },
          { title: 'Kết nối sản phẩm, dịch vụ địa phương', text: 'Sản phẩm làng nghề, nơi ăn nghỉ và dịch vụ quanh điểm đến.', status: 'dev' },
        ],
      },
      {
        id: 'kinh-te-dem',
        name: 'Kinh tế đêm (định hướng)',
        text: 'Tuyến di sản ban đêm, bản đồ và dữ liệu kinh tế đêm theo khu, tuyến, cho địa phương có đề án kinh tế đêm. Đang chuẩn bị, chưa phải sản phẩm hoàn thiện.',
        features: [
          { title: 'Tuyến di sản ban đêm', text: 'Hành trình tham quan buổi tối gắn với di tích, lễ hội.', status: 'dev' },
          { title: 'Bản đồ kinh tế đêm', text: 'Điểm đến, dịch vụ buổi tối trên bản đồ theo khu, tuyến.', status: 'dev' },
          { title: 'Dữ liệu kinh tế đêm', text: 'Tổng hợp dữ liệu theo khu, tuyến để địa phương theo dõi.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Câu chuyện, bài giới thiệu có nguồn', 'Phim, hoạt hình, thuyết minh', 'Bộ nhận diện, sản phẩm mẫu', 'Tuyến tham quan, thông tin điểm đến và lịch lễ hội'],
    forWho: ['Địa phương có khu, tuyến du lịch và kinh tế đêm', 'Làng nghề, hợp tác xã, đơn vị văn hóa', 'Khu du lịch, doanh nghiệp lữ hành', 'Doanh nghiệp kể chuyện thương hiệu gắn văn hóa địa phương'],
    demo: 'Cẩm nang di sản, phim tư liệu và câu chuyện lễ hội, nghề truyền thống trên cổng di sản Bình Minh và Đại Xuyên.',
    limits: [
      'Nội dung phân biệt rõ dữ kiện lịch sử, truyền tích và sáng tạo',
      'Hình ảnh, hoa văn di sản phải được đơn vị quản lý đồng ý',
      'Không thay thế đơn vị lữ hành trong việc tổ chức tour; thông tin dịch vụ chỉ đăng khi đơn vị cung cấp đồng ý',
    ],
  },
];

// Chuỗi giá trị: số hóa → dữ liệu → trải nghiệm & AI → sáng tạo → phát huy
export const valueChain: { icon: string; title: string; text: string; solutions: ServiceSlug[] }[] = [
  { icon: 'scan', title: 'Thu thập và số hóa', text: 'Khảo sát, chụp ảnh, ghi chép và chuyển tư liệu di tích sang môi trường số.', solutions: ['du-lieu-di-san'] },
  { icon: 'database', title: 'Chuẩn hóa, quản lý dữ liệu', text: 'Tổ chức dữ liệu theo cấu trúc thống nhất, có nguồn, phiên bản, quy trình duyệt và phân quyền.', solutions: ['du-lieu-di-san'] },
  { icon: 'spark', title: 'Trải nghiệm và trí tuệ nhân tạo', text: 'Đưa dữ liệu đã duyệt thành cổng di sản, tour 360°, mô hình 3D và thuyết minh.', solutions: ['trai-nghiem-so'] },
  { icon: 'film', title: 'Sáng tạo sản phẩm', text: 'Kể lại câu chuyện di sản bằng phim, hình ảnh, ấn phẩm và sản phẩm văn hóa.', solutions: ['kinh-te-di-san'] },
  { icon: 'map', title: 'Phát huy giá trị văn hóa và du lịch', text: 'Kết nối di sản với hành trình tham quan, trải nghiệm và sản phẩm địa phương.', solutions: ['kinh-te-di-san'] },
];

/** Lựa chọn "Bạn quan tâm đến" ở biểu mẫu liên hệ (yêu cầu 12/2026, mục D.12): ba nhóm giải pháp + hai mục này */
export const interestExtras = ['Gói doanh nghiệp, dòng họ', 'Tự đánh giá mức độ số hóa'];

// Bốn nhóm khách hàng và người sử dụng
export const audiences = [
  { icon: 'temple', title: 'Cơ quan quản lý, xã phường, ban quản lý di tích, bảo tàng', text: 'Cần hồ sơ, dữ liệu đáng tin cậy để quản trị và bảo tồn: kho dữ liệu có cấu trúc, tra cứu, phân quyền, cập nhật và bàn giao được.', product: 'Dữ liệu di sản · Trải nghiệm số' },
  { icon: 'compass', title: 'Khu du lịch, làng cổ, điểm đến, doanh nghiệp du lịch', text: 'Cần giới thiệu điểm đến và trải nghiệm: dễ dùng trên điện thoại, tham quan 360°/3D, thuyết minh và thông tin đa ngôn ngữ.', product: 'Trải nghiệm số · Kinh tế di sản và kinh tế đêm' },
  { icon: 'leaf', title: 'Làng nghề, hợp tác xã, đơn vị văn hóa', text: 'Cần câu chuyện, hình ảnh, nhận diện và nội dung giới thiệu, kết nối bản sắc địa phương với sản phẩm văn hóa.', product: 'Kinh tế di sản và kinh tế đêm' },
  { icon: 'users', title: 'Du khách, học sinh, cộng đồng', text: 'Khám phá, hỏi đáp, học tập: thông tin dễ hiểu, có nguồn, thân thiện và dễ truy cập.', product: 'Trải nghiệm số · Kinh tế di sản và kinh tế đêm' },
];

// Nam Kinh Digital khác gì
export const differences = {
  chain: valueChain.map((v) => v.title),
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
  { text: 'Toàn quốc', label: 'Phạm vi phục vụ' },
];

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

// Thông điệp dành cho từng nhóm (hiển thị ở khung trượt trên trang Dự án)
export const testimonials = [
  { quote: 'Hồ sơ di sản có nguồn, có cấu trúc, được cập nhật và bàn giao đầy đủ tệp gốc cho chủ sở hữu.', name: 'Với cơ quan quản lý', role: 'Dữ liệu di sản đáng tin cậy' },
  { quote: 'Giới thiệu điểm đến bằng hình ảnh thật, tham quan 360° và thông tin dễ dùng trên điện thoại.', name: 'Với điểm đến, khu du lịch', role: 'Trải nghiệm từ dữ liệu thật' },
  { quote: 'Kể câu chuyện làng nghề bằng hình ảnh, nhận diện và sản phẩm mang bản sắc.', name: 'Với làng nghề, đơn vị văn hóa', role: 'Bản sắc thành nội dung và sản phẩm' },
  { quote: 'Khám phá di sản dễ hiểu, có nguồn, bằng nhiều ngôn ngữ.', name: 'Với cộng đồng', role: 'Di sản gần hơn với mọi người' },
];

export const faqs = [
  { q: 'Nam Kinh Digital khác gì một công ty làm website hay chụp ảnh 360°?', a: 'Chúng tôi bắt đầu từ dữ liệu di sản: hồ sơ có nguồn, cấu trúc thống nhất, quy trình duyệt. Website, tour 360°, bản đồ hay AI đều dùng chung nguồn dữ liệu đó và cập nhật được sau bàn giao.' },
  { q: 'Tour 360°, mô hình 3D và bản sao số khác nhau thế nào?', a: 'Tour 360° giúp tham quan không gian từ xa. Mô hình 3D mô tả hình khối công trình, hiện vật. Bản sao số được dựng theo yêu cầu đo đạc, có cấu trúc dữ liệu và tiêu chuẩn phục vụ nghiên cứu, quản lý.' },
  { q: 'Dữ liệu di sản sau khi số hóa thuộc về ai?', a: 'Quyền sở hữu, quyền sử dụng, sao lưu và xuất dữ liệu được thống nhất bằng văn bản với đơn vị quản lý trước khi triển khai. Chúng tôi không sử dụng hay thương mại hóa dữ liệu di sản khi chưa được phép.' },
  { q: 'Trợ lý AI có trả lời sai không?', a: 'Có thể. Vì vậy AI chỉ trả lời trong phạm vi tư liệu đã được duyệt, dẫn nguồn khi có thể, nói rõ khi không đủ dữ liệu, và mọi bản demo đều có người kiểm duyệt. Chức năng AI hiện đang phát triển.' },
  { q: 'Có thể triển khai từng phần không?', a: 'Có. Ba nhóm giải pháp có thể triển khai riêng từng nhóm. Nhiều đơn vị bắt đầu từ kiểm kê và lập hồ sơ số, sau đó mới mở rộng sang trải nghiệm số và kinh tế di sản.' },
  { q: 'Kể Miền Di Sản là gì?', a: 'Kênh nội dung cộng đồng do Nam Kinh Digital vận hành, giới thiệu di tích, làng nghề và câu chuyện địa phương.' },
];

export const values = [
  { title: 'Chân thực', text: 'Dùng tư liệu và hình ảnh di tích thật, ghi đúng nguồn và chỉ giới thiệu những gì đã làm được. Ảnh 360° và flycam chụp tại chỗ, để người xem đến nơi thấy đúng như những gì đã xem.' },
  { title: 'Tôn trọng văn hóa', text: 'Công nghệ phục vụ di sản, không lấn át di sản. Nội dung phân biệt rõ dữ kiện lịch sử, truyền tích và sáng tạo; chỉ đăng sau khi đối chiếu nguồn và được đơn vị quản lý hoặc chủ sở hữu duyệt.' },
  { title: 'Dữ liệu minh bạch', text: 'Chỉ dùng dữ liệu đã rõ nguồn và quyền sử dụng. Quyền sở hữu, sao lưu và xuất dữ liệu được thống nhất với đơn vị quản lý; dữ liệu của từng đơn vị được phân quyền riêng.' },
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
//  customerGroups → Giới thiệu (#khach-hang) · dataStandards → trang Dữ liệu di sản (/giai-phap/du-lieu-di-san)
// =============================================================

/** Lộ trình số hóa 5 giai đoạn; solutions: nhóm giải pháp liên quan (liên kết dưới mỗi giai đoạn) */
export const roadmap: { title: string; text: string; solutions: ServiceSlug[] }[] = [
  { title: 'Kiểm kê và chuẩn hóa dữ liệu', text: 'Danh mục di sản đầy đủ, hồ sơ số theo bộ trường chuẩn, tư liệu gốc được lưu trữ an toàn.', solutions: ['du-lieu-di-san'] },
  { title: 'Số hóa và trải nghiệm', text: 'Cổng di sản, bản đồ số, mã QR tại di tích, thuyết minh đa ngôn ngữ, ảnh 360°, mô hình 3D.', solutions: ['trai-nghiem-so'] },
  { title: 'Nền tảng số và liên thông', text: 'Kho dữ liệu, phân quyền, cập nhật; kết nối với hệ thống của tỉnh, thành phố qua API.', solutions: ['du-lieu-di-san'] },
  { title: 'Phát huy giá trị', text: 'Tuyến tham quan, sản phẩm văn hóa, làng nghề, nội dung số, sự kiện; kết nối doanh nghiệp.', solutions: ['kinh-te-di-san'] },
  { title: 'Quản trị và vận hành', text: 'Cập nhật định kỳ, theo dõi hiện trạng di tích, báo cáo, tập huấn cán bộ.', solutions: [] },
];

/** Gói dành cho doanh nghiệp và cộng đồng (icon: tên trong components/Icon.astro) */
export const packages: { title: string; text: string; icon: string }[] = [
  { title: 'Điểm du lịch số', text: 'Tour 360°, bản đồ, thuyết minh, mã QR, nội dung ngắn cho khu du lịch, khu tâm linh.', icon: 'pin' },
  { title: 'Gia phả số', text: 'Số hóa gia phả, sắc phong, văn bia; cây phả hệ trực tuyến cho dòng họ.', icon: 'database' },
  { title: 'Bảo tàng thương hiệu số', text: 'Lịch sử doanh nghiệp, tư liệu, phim kỷ niệm trên một trang trưng bày số.', icon: 'film' },
  { title: 'Danh mục hiện vật số', text: 'Chụp, mô tả, dựng 3D hiện vật cho bảo tàng tư nhân, nhà sưu tầm.', icon: 'cube' },
];

/** Hai nhóm khách hàng */
export const customerGroups: { title: string; items: string[]; need: string }[] = [
  { title: 'Cơ quan nhà nước và đơn vị sự nghiệp', items: ['UBND tỉnh, thành phố; Sở Văn hóa, Thể thao và Du lịch', 'UBND xã, phường', 'Ban quản lý di tích, bảo tàng công lập', 'Trường học, viện nghiên cứu'], need: 'Dữ liệu đạt chuẩn, kết nối hệ thống, phát huy giá trị di sản.' },
  { title: 'Doanh nghiệp và cộng đồng', items: ['Khu du lịch, khu tâm linh, khu nghỉ dưỡng', 'Doanh nghiệp có bề dày lịch sử thương hiệu', 'Dòng họ, nhà thờ họ', 'Bảo tàng tư nhân, nhà sưu tầm; làng nghề, hợp tác xã'], need: 'Thu hút khách, kể chuyện thương hiệu, lưu giữ tư liệu gia đình, dòng họ.' },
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
