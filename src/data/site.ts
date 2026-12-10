// =============================================================
//  TOÀN BỘ THÔNG TIN CÔNG TY NẰM Ở FILE NÀY
//  Sửa tên, số điện thoại, giải pháp, dự án... tại đây là cả website
//  tự cập nhật. Nội dung bám theo tài liệu "Kế hoạch định hướng thương hiệu
//  – sản phẩm – truyền thông Nam Kinh Digital, giai đoạn 2027".
//  Nguyên tắc: mọi chức năng ghi đúng tình trạng (đã triển khai, bản thử
//  nghiệm, đang phát triển, theo yêu cầu); không đưa giá, doanh thu, bán hàng.
// =============================================================
import { photos } from './photos';

// Địa điểm văn phòng cho nút "Chỉ đường" (ghi giống địa chỉ Google Maps hiển thị để ghim chính xác)
const mapQuery = '158 P. Chùa Láng, Láng, Hà Nội';

export const company = {
  name: 'NAM KINH GROUP',
  // Thương hiệu công nghệ của tập đoàn
  brand: 'Nam Kinh Digital',
  // Thương hiệu cộng đồng do Nam Kinh Digital phát triển và vận hành
  community: 'Kể Miền Di Sản',
  // Tên pháp lý đầy đủ (hiện ở chân trang): sửa đúng theo giấy phép kinh doanh, vd: 'Công ty TNHH ...'
  legalName: 'NAM KINH GROUP',
  positioning: 'Nền tảng công nghệ phát triển giá trị di sản',
  tagline: 'Đánh thức giá trị di sản và thương hiệu bằng công nghệ',
  description:
    'Nam Kinh Digital – thương hiệu công nghệ của NAM KINH GROUP – phát triển giải pháp số hóa, quản lý dữ liệu, bảo tồn và phát huy giá trị di sản văn hóa, làng nghề, bảo tàng và điểm đến.',
  phone: '0946 142 888',
  phoneHref: 'tel:+84946142888',
  hotline: '0946 142 888',
  email: 'info@namking.vn', // để trống thì email được ẩn khắp website
  address: '158 Chùa Láng, Quận Ba Đình, TP. Hà Nội',
  hours: 'Thứ 2 – Thứ 7, 8:30 – 17:30',
  // Link nhúng CHÍNH THỨC: Google Maps → tìm địa chỉ → Chia sẻ → Nhúng bản đồ → copy phần src="..."
  // (link dạng /maps?q=...&output=embed bị Google chặn trên một số điện thoại)
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.2466603034454!2d105.80055879999999!3d21.0228143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab5cbba0580d%3A0x97078b7d5e123009!2zMTU4IFAuIENow7lhIEzDoW5nLCBMw6FuZywgSMOgIE7hu5lpLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1794887977863!5m2!1svi!2s',
  // Mở Google Maps (ứng dụng trên điện thoại) và chỉ đường từ vị trí hiện tại đến văn phòng
  mapDirections: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`,
  // Kênh mạng xã hội: đang ẩn (chưa có đường dẫn thật). Điền href thật rồi đổi showSocials thành true để hiện lại
  // ở chân trang và trang Liên hệ.
  showSocials: false,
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

// Tình trạng triển khai: mỗi giải pháp và từng chức năng phải ghi đúng một trong bốn mức.
// Bộ phận Công nghệ/Sản phẩm xác nhận trước khi sửa.
export type Status = 'live' | 'pilot' | 'dev' | 'custom';
export const statusLabels: Record<Status, string> = {
  live: 'Đã triển khai',
  pilot: 'Bản thử nghiệm',
  dev: 'Đang phát triển',
  custom: 'Theo yêu cầu',
};

export type ServiceSlug =
  | 'so-hoa-di-san'
  | 'co-so-du-lieu'
  | 'trai-nghiem-360-3d'
  | 'ban-sao-so'
  | 'tri-tue-nhan-tao'
  | 'noi-dung-van-hoa'
  | 'du-lich-di-san';

// Mỗi trang giải pháp trả lời đủ bảy câu hỏi: vấn đề, cách vận hành, chức năng,
// ai sử dụng, hình ảnh/demo, phạm vi và giới hạn, tình trạng triển khai.
export type Service = {
  slug: ServiceSlug;
  name: string; // tên ngắn (thẻ, menu, bộ lọc)
  title: string; // tên đầy đủ
  short: string; // một câu giải thích
  intro: string;
  icon: string;
  tone: 'lagoon' | 'jade' | 'lantern';
  status: Status;
  problem: string; // vấn đề cần giải quyết
  how: string[]; // giải pháp vận hành như thế nào (các bước)
  features: { title: string; text: string; status: Status }[];
  outputs: string[]; // sản phẩm đầu ra
  forWho: string[];
  demo: string; // hình ảnh/demo hiện có
  limits: string[]; // phạm vi và giới hạn
  proof?: string; // dự án thật đã dùng giải pháp này (dẫn sang trang Dự án)
};

// Bảy nhóm giải pháp (mỗi nhóm có trang chi tiết /giai-phap/<slug>)
export const services: Service[] = [
  {
    slug: 'so-hoa-di-san',
    name: 'Số hóa di sản',
    title: 'Số hóa di sản',
    short: 'Chuyển tư liệu, thông tin, hình ảnh và hồ sơ di tích sang môi trường số.',
    intro:
      'Mỗi di tích hoặc hiện vật có một bản ghi số có tổ chức: tên gọi, vị trí, nguồn tư liệu, hình ảnh, video, câu chuyện và thông tin liên quan. Bản ghi này dùng để quản lý hồ sơ, giới thiệu với cộng đồng và làm nền cho các giải pháp dữ liệu, trải nghiệm và trí tuệ nhân tạo.',
    icon: 'scan',
    tone: 'lagoon',
    status: 'live',
    problem:
      'Hồ sơ di tích thường nằm rải rác ở bản giấy, ảnh chụp riêng lẻ và trí nhớ của người trông coi. Thông tin khó tra cứu, dễ thất lạc và chưa đến được với người dân, học sinh hay du khách.',
    how: [
      'Khảo sát, thống nhất phạm vi tư liệu và đơn vị duyệt nội dung',
      'Thu thập tư liệu, chụp ảnh, quay video, ghi chép câu chuyện tại di tích',
      'Đối chiếu nguồn, biên tập và chuyển thành hồ sơ số',
      'Đưa lên trang di tích, bản đồ số và gắn mã QR tại chỗ',
    ],
    features: [
      { title: 'Hồ sơ số di tích, hiện vật', text: 'Tên gọi, vị trí, niên đại, cấp xếp hạng, nguồn tư liệu, hình ảnh và câu chuyện; mỗi hồ sơ ghi rõ nguồn và người duyệt.', status: 'live' },
      { title: 'Trang giới thiệu di tích', text: 'Mỗi di tích có một trang riêng, xem tốt trên điện thoại, để người dân, học sinh và du khách tìm hiểu.', status: 'live' },
      { title: 'Bản đồ số', text: 'Vị trí các di tích trên bản đồ, lọc theo loại hình và cấp xếp hạng, kèm ranh giới địa phương.', status: 'live' },
      { title: 'Mã QR tại di tích', text: 'Quét mã ngay tại di tích để mở trang giới thiệu, không cần cài ứng dụng.', status: 'custom' },
    ],
    outputs: ['Hồ sơ số cho từng di tích, hiện vật', 'Trang giới thiệu di tích', 'Bản đồ số', 'Mã QR đặt tại di tích'],
    forWho: ['UBND xã, phường; ban quản lý di tích', 'Bảo tàng, đơn vị văn hóa', 'Làng nghề, khu du lịch có di tích'],
    demo: 'Hồ sơ di tích và bản đồ số trên cổng di sản số xã Bình Minh và xã Đại Xuyên.',
    limits: [
      'Nội dung chỉ đưa lên khi đã đối chiếu nguồn và được đơn vị quản lý duyệt',
      'Tư liệu do đơn vị quản lý cung cấp vẫn thuộc quyền của đơn vị đó',
      'Đo đạc chính xác phục vụ nghiên cứu, tu bổ thuộc giải pháp Bản sao số',
    ],
    proof: 'Đã triển khai: cổng di sản số xã Bình Minh và xã Đại Xuyên',
  },
  {
    slug: 'co-so-du-lieu',
    name: 'Cơ sở dữ liệu di sản',
    title: 'Cơ sở dữ liệu và quản trị dữ liệu di sản',
    short: 'Chuẩn hóa, lưu trữ, phân quyền, tìm kiếm, liên kết, cập nhật và phân tích dữ liệu di sản.',
    intro:
      'Giá trị của dữ liệu nằm ở chỗ nó được tổ chức, dùng được, cập nhật và kiểm soát theo thời gian. Đây là nhóm giải pháp riêng, không phải dịch vụ chụp ảnh hay làm website: chúng tôi xây kho dữ liệu có cấu trúc cho di tích, hiện vật, lễ hội, nhân vật và tư liệu, kèm quy trình duyệt và phân quyền cập nhật.',
    icon: 'database',
    tone: 'jade',
    status: 'dev',
    problem:
      'Sau khi số hóa, dữ liệu thường nằm trong nhiều tệp và nhiều website, mỗi nơi một cách ghi. Không rõ bản nào mới nhất, ai được sửa, nguồn từ đâu, nên dữ liệu khó dùng lại, khó bàn giao và không đủ tin cậy để làm nền cho AI.',
    how: [
      'Xác định cấu trúc dữ liệu và danh mục thống nhất cùng đơn vị quản lý',
      'Nhập và chuẩn hóa hồ sơ, gắn nguồn gốc và phiên bản',
      'Thiết lập quy trình duyệt và phân quyền cập nhật',
      'Mở tra cứu, liên kết dữ liệu và báo cáo tương tác',
    ],
    features: [
      { title: 'Kho hồ sơ có cấu trúc', text: 'Tập hợp di tích, hiện vật, lễ hội, nhân vật, tài liệu, tọa độ và tư liệu đa phương tiện theo một cấu trúc thống nhất.', status: 'live' },
      { title: 'Chuẩn hóa và quản trị', text: 'Danh mục thống nhất, thông tin nguồn gốc, lịch sử phiên bản, quy trình duyệt và phân quyền ai được cập nhật nội dung nào.', status: 'dev' },
      { title: 'Tra cứu và liên kết', text: 'Tìm theo địa điểm, thời kỳ, chủ đề; liên kết dữ liệu giữa các di tích khi đơn vị quản lý cho phép.', status: 'dev' },
      { title: 'Phân tích tương tác', text: 'Báo cáo lượt truy cập, lượt quét QR, ngôn ngữ và nội dung được quan tâm. Lượt quét QR không được tính là số khách thực tế.', status: 'dev' },
      { title: 'Dữ liệu hỗ trợ du lịch', text: 'Tổng hợp điểm đến, tuyến trải nghiệm, sản phẩm và thông tin sử dụng để hỗ trợ hoạch định và giới thiệu.', status: 'custom' },
      { title: 'Kho tri thức cho AI', text: 'Dữ liệu đã được phân loại và phê duyệt, làm nguồn cho hỏi đáp, tìm kiếm và thuyết minh.', status: 'dev' },
    ],
    outputs: ['Cấu trúc dữ liệu và danh mục thống nhất', 'Màn hình quản trị có phân quyền', 'Quy trình duyệt và cập nhật', 'Báo cáo tương tác mẫu', 'Dữ liệu xuất được khi bàn giao'],
    forWho: ['Cơ quan quản lý văn hóa, du lịch', 'UBND xã, phường; ban quản lý di tích', 'Bảo tàng, đơn vị lưu trữ tư liệu'],
    demo: 'Danh mục di tích có cấu trúc trên cổng di sản số Bình Minh và Đại Xuyên. Sơ đồ kho dữ liệu, màn hình quản trị và báo cáo mẫu đang được chuẩn bị để giới thiệu.',
    limits: [
      'Quyền sở hữu, quyền sử dụng, sao lưu và xuất dữ liệu được thống nhất bằng văn bản trước khi triển khai',
      'Không sử dụng hay thương mại hóa dữ liệu di sản thuộc quản lý của cơ quan khác khi chưa được phép',
      'Dữ liệu cá nhân (nếu có) được xử lý theo quy định về bảo vệ dữ liệu cá nhân',
    ],
  },
  {
    slug: 'trai-nghiem-360-3d',
    name: 'Trải nghiệm 360° và 3D',
    title: 'Trải nghiệm thực tế ảo 360° và mô hình 3D',
    short: 'Giới thiệu không gian qua ảnh 360°; dựng mô hình hình học của công trình, hiện vật.',
    intro:
      'Ảnh 360° cho phép tham quan không gian di tích từ xa, như đang đứng tại chỗ. Mô hình 3D mô tả hình khối của công trình hoặc hiện vật để xem từ mọi góc. Cả hai phục vụ giới thiệu và học tập; khi cần số liệu đo đạc cho nghiên cứu, quản lý, đó là giải pháp Bản sao số.',
    icon: 'compass',
    tone: 'lantern',
    status: 'live',
    problem:
      'Nhiều người chưa thể đến tận nơi, nhiều gian thờ và hiện vật không mở cửa thường xuyên. Ảnh chụp thông thường không cho thấy được không gian và bố cục của cả công trình.',
    how: [
      'Khảo sát, chọn điểm chụp và những chi tiết cần chú thích',
      'Chụp ảnh 360°, flycam; chụp hoặc quét hiện vật cần dựng 3D',
      'Dựng tour, gắn chú thích lấy từ hồ sơ đã duyệt',
      'Nhúng vào trang di tích, bản đồ số và màn hình trưng bày',
    ],
    features: [
      { title: 'Tour ảnh 360°', text: 'Đi qua từng không gian, từ cổng vào đến các gian thờ, kèm điểm chú thích trên ảnh.', status: 'live' },
      { title: 'Ảnh flycam', text: 'Toàn cảnh di tích và cảnh quan làng nhìn từ trên cao.', status: 'live' },
      { title: 'Mô hình 3D công trình, hiện vật', text: 'Dựng hình khối để xoay xem mọi góc, trưng bày trực tuyến, có ghi chú.', status: 'custom' },
      { title: 'Nhúng đa kênh', text: 'Đưa tour và mô hình vào trang di tích, bản đồ số và màn hình trưng bày tại chỗ.', status: 'live' },
    ],
    outputs: ['Tour 360° có chú thích', 'Ảnh flycam', 'Mô hình 3D có ghi chú (theo yêu cầu)'],
    forWho: ['Ban quản lý di tích, bảo tàng', 'Khu du lịch, làng cổ, điểm đến', 'Trường học dùng làm học liệu'],
    demo: 'Tour 360° Đình Nội, Đình Ngoại, Đền Vĩ, Chùa Khê Tang, Miếu Thượng Thanh trên cổng di sản số Bình Minh.',
    limits: [
      'Tour 360° và mô hình 3D dùng để giới thiệu, không thay cho hồ sơ đo đạc',
      'Tour ảo không phải là bản sao số',
      'Chụp ảnh trong khu vực thờ tự cần sự đồng ý của đơn vị quản lý',
    ],
    proof: 'Đã triển khai: tour 360° trên cổng di sản số xã Bình Minh và xã Đại Xuyên',
  },
  {
    slug: 'ban-sao-so',
    name: 'Bản sao số',
    title: 'Bản sao số công trình và hiện vật',
    short: 'Mô hình số theo yêu cầu đo đạc, gắn hồ sơ và dữ liệu phục vụ nghiên cứu, quản lý.',
    intro:
      'Bản sao số khác tour 360° và mô hình 3D trình diễn: mô hình được dựng theo yêu cầu đo đạc, có cấu trúc dữ liệu và tiêu chuẩn tương ứng với mục đích sử dụng, gắn với hồ sơ di tích để phục vụ nghiên cứu, quản lý và tu bổ.',
    icon: 'cube',
    tone: 'lagoon',
    status: 'custom',
    problem:
      'Khi tu bổ, nghiên cứu hay theo dõi xuống cấp, đơn vị quản lý cần số liệu kích thước và hiện trạng đáng tin cậy, lưu được lâu và so sánh được qua từng thời điểm.',
    how: [
      'Thống nhất mục đích sử dụng và yêu cầu độ chính xác',
      'Đo đạc, quét hiện trạng công trình hoặc hiện vật',
      'Dựng mô hình và gắn các lớp dữ liệu: hồ sơ, hiện trạng, tư liệu',
      'Bàn giao mô hình, dữ liệu và bản mô tả tiêu chuẩn',
    ],
    features: [
      { title: 'Mô hình theo yêu cầu đo đạc', text: 'Độ chính xác được thống nhất theo mục đích: lưu trữ, nghiên cứu hay phục vụ tu bổ.', status: 'custom' },
      { title: 'Lớp dữ liệu gắn với mô hình', text: 'Hồ sơ, hiện trạng, tư liệu lịch sử và ghi chú gắn vào từng bộ phận công trình.', status: 'custom' },
      { title: 'Mô tả tiêu chuẩn', text: 'Ghi rõ phương pháp đo, độ chính xác và định dạng dữ liệu để dùng lại về sau.', status: 'custom' },
    ],
    outputs: ['Mô hình số và các lớp dữ liệu', 'Bản mô tả tiêu chuẩn, phương pháp', 'Dữ liệu ở định dạng lưu trữ lâu dài'],
    forWho: ['Cơ quan quản lý di tích', 'Đơn vị nghiên cứu, tu bổ', 'Bảo tàng'],
    demo: 'Chưa có dự án bản sao số được công bố. Mô hình mẫu và bản mô tả tiêu chuẩn sẽ được bổ sung khi đủ điều kiện.',
    limits: [
      'Triển khai theo từng dự án; phạm vi và độ chính xác được thống nhất trước',
      'Phần đo đạc chuyên sâu có thể phối hợp với đơn vị chuyên môn',
      'Mô hình trình diễn không được coi là bản sao số',
    ],
  },
  {
    slug: 'tri-tue-nhan-tao',
    name: 'Trí tuệ nhân tạo',
    title: 'Tích hợp trí tuệ nhân tạo',
    short: 'Hỏi đáp theo tư liệu, tìm kiếm thông minh, thuyết minh đa ngôn ngữ, hỗ trợ biên tập.',
    intro:
      'Trí tuệ nhân tạo (AI) là lớp chức năng đặt trên nền dữ liệu di sản đã được duyệt, không phải sản phẩm riêng phải triển khai ngay. Khi dữ liệu đủ tin cậy, AI giúp người dùng hỏi đáp, tìm kiếm và nghe thuyết minh bằng ngôn ngữ của mình, đồng thời giúp đội biên tập làm việc nhanh hơn.',
    icon: 'spark',
    tone: 'jade',
    status: 'dev',
    problem:
      'Người dùng muốn hỏi một câu và nhận câu trả lời, thay vì đọc hết hồ sơ. Nhưng AI trả lời từ nguồn không kiểm chứng có thể sai lệch lịch sử, điều không chấp nhận được với di sản.',
    how: [
      'Chuẩn bị kho tri thức từ dữ liệu đã được duyệt',
      'Xác định phạm vi dữ liệu và danh sách câu hỏi kiểm thử',
      'Kiểm thử cả tình huống thiếu nguồn và câu hỏi ngoài phạm vi',
      'Người chịu trách nhiệm kiểm duyệt trước khi mở cho người dùng',
    ],
    features: [
      { title: 'Trợ lý hỏi đáp', text: 'Trả lời về di tích dựa trên tư liệu được duyệt, dẫn nguồn khi có thể và nói rõ khi không đủ dữ liệu.', status: 'dev' },
      { title: 'Thuyết minh đa ngôn ngữ', text: 'Tạo bản thuyết minh văn bản, âm thanh từ nội dung đã thẩm định; bản dịch quan trọng được người kiểm tra.', status: 'dev' },
      { title: 'Tìm kiếm thông minh', text: 'Tra cứu di tích, hiện vật, nhân vật, lễ hội bằng câu hỏi tự nhiên.', status: 'dev' },
      { title: 'Hỗ trợ sản xuất nội dung', text: 'Tạo bản nháp câu chuyện, kịch bản, bài giới thiệu để nhân sự biên tập và phê duyệt.', status: 'dev' },
    ],
    outputs: ['Kho tri thức và phạm vi dữ liệu', 'Bộ câu hỏi kiểm thử', 'Bản demo có kiểm duyệt', 'Thuyết minh đa ngôn ngữ đã được người kiểm tra'],
    forWho: ['Ban quản lý di tích, bảo tàng', 'Điểm đến đón khách quốc tế', 'Đội biên tập nội dung văn hóa'],
    demo: 'Bản minh họa bên dưới cho thấy cách trợ lý trả lời: chỉ dựa trên hồ sơ đã duyệt, luôn ghi nguồn, và nói rõ khi hồ sơ không có thông tin. Bản demo chạy thật đang được chuẩn bị cùng danh sách câu hỏi kiểm thử và người kiểm duyệt.',
    limits: [
      'AI chỉ trả lời trong phạm vi dữ liệu đã được duyệt',
      'AI có thể sai; mọi nội dung công bố đều qua người kiểm duyệt',
      'Đây là chức năng đang phát triển, chưa phải năng lực đã hoàn tất',
    ],
  },
  {
    slug: 'noi-dung-van-hoa',
    name: 'Nội dung & sản phẩm văn hóa',
    title: 'Sáng tạo nội dung và sản phẩm văn hóa',
    short: 'Phim, hoạt hình, thuyết minh, bộ nhận diện, ấn phẩm và quà lưu niệm gắn bản sắc địa phương.',
    intro:
      'Từ tư liệu đã số hóa, chúng tôi kể lại câu chuyện di sản bằng hình ảnh, phim, thuyết minh và các sản phẩm văn hóa mang bản sắc địa phương. Mỗi sản phẩm ghi rõ đâu là dữ kiện lịch sử, đâu là truyền tích và đâu là ý tưởng sáng tạo.',
    icon: 'film',
    tone: 'lantern',
    status: 'custom',
    problem:
      'Làng nghề, di tích có nhiều câu chuyện hay nhưng thiếu hình ảnh, video và sản phẩm để giới thiệu. Nội dung tự làm thường thiếu nhất quán, lẫn giữa sử liệu và truyền thuyết.',
    how: [
      'Chọn câu chuyện từ hồ sơ và tư liệu đã duyệt',
      'Viết kịch bản, thiết kế; ghi rõ nguồn và tính chất nội dung',
      'Sản xuất hình ảnh, phim, ấn phẩm hoặc sản phẩm mẫu',
      'Duyệt cùng đơn vị quản lý trước khi phát hành',
    ],
    features: [
      { title: 'Câu chuyện và bài giới thiệu', text: 'Câu chuyện di tích, lễ hội, nghề truyền thống, viết dễ hiểu và có nguồn.', status: 'live' },
      { title: 'Phim, hoạt hình, thuyết minh', text: 'Phim giới thiệu, hoạt hình kể chuyện và bản thuyết minh cho di tích, làng nghề.', status: 'custom' },
      { title: 'Bộ nhận diện', text: 'Logo, màu sắc, mẫu đồ họa cho làng nghề, điểm đến, sự kiện văn hóa.', status: 'custom' },
      { title: 'Ấn phẩm và quà lưu niệm', text: 'Cẩm nang, bản đồ in, quà lưu niệm lấy cảm hứng từ hoa văn và câu chuyện địa phương.', status: 'dev' },
    ],
    outputs: ['Câu chuyện, bài giới thiệu có nguồn', 'Video, hoạt hình, thuyết minh', 'Bộ nhận diện, ấn phẩm, sản phẩm mẫu'],
    forWho: ['Làng nghề, hợp tác xã', 'Đơn vị văn hóa, ban quản lý di tích', 'Điểm đến, khu du lịch'],
    demo: 'Câu chuyện lễ hội và nghề truyền thống trên cổng di sản Bình Minh (hội Bình Đà, nghề làm tương Cự Đà) và Đại Xuyên (hát trống quân Phúc Lâm).',
    limits: [
      'Nội dung phân biệt rõ dữ kiện lịch sử, truyền tích và sáng tạo',
      'Dùng hình ảnh, hoa văn di sản cần sự đồng ý của đơn vị quản lý',
      'Sản phẩm văn hóa đang nghiên cứu được ghi là định hướng, thử nghiệm',
    ],
  },
  {
    slug: 'du-lich-di-san',
    name: 'Du lịch & kinh tế di sản',
    title: 'Phát triển du lịch và kinh tế di sản',
    short: 'Thiết kế trải nghiệm, tuyến tham quan và kết nối thông tin, sản phẩm, dịch vụ địa phương.',
    intro:
      'Khi di sản đã được số hóa và có dữ liệu, bước tiếp theo là giúp người dân, du khách đến và trải nghiệm. Chúng tôi thiết kế tuyến tham quan, bản đồ hành trình và kết nối thông tin về sản phẩm, dịch vụ địa phương, để giá trị văn hóa đến được với cộng đồng.',
    icon: 'map',
    tone: 'lagoon',
    status: 'custom',
    problem:
      'Nhiều di tích, làng nghề ở gần nhau nhưng chưa được kết nối thành hành trình. Du khách không biết nên đi đâu, xem gì; sản phẩm và dịch vụ địa phương khó đến được với khách.',
    how: [
      'Khảo sát tài nguyên di sản, sản phẩm và dịch vụ địa phương',
      'Thiết kế tuyến tham quan và trải nghiệm theo chủ đề',
      'Dựng bản đồ hành trình và thông tin điểm đến',
      'Kết nối thông tin với đối tác địa phương khi được đồng ý',
    ],
    features: [
      { title: 'Bản đồ hành trình', text: 'Tuyến tham quan theo chủ đề và thời lượng, xem trên điện thoại.', status: 'pilot' },
      { title: 'Giới thiệu điểm đến', text: 'Thông tin điểm đến, lịch lễ hội, cẩm nang tham quan.', status: 'live' },
      { title: 'Thiết kế trải nghiệm', text: 'Hoạt động trải nghiệm gắn với nghề truyền thống, lễ hội, ẩm thực địa phương.', status: 'custom' },
      { title: 'Kết nối sản phẩm, dịch vụ địa phương', text: 'Giới thiệu sản phẩm làng nghề, nơi ăn nghỉ và dịch vụ quanh điểm đến.', status: 'dev' },
    ],
    outputs: ['Bản đồ hành trình', 'Sơ đồ trải nghiệm', 'Thông tin điểm đến và lịch lễ hội'],
    forWho: ['Khu du lịch, làng cổ, điểm đến', 'Doanh nghiệp lữ hành', 'UBND xã, phường có tiềm năng du lịch'],
    demo: 'Lịch hội làng và hành trình du lịch văn hóa tâm linh trên cổng di sản Đại Xuyên (đang hoàn thiện).',
    limits: [
      'Không thay đơn vị lữ hành trong việc tổ chức tour',
      'Thông tin dịch vụ địa phương chỉ đăng khi đơn vị cung cấp đồng ý',
      'Các mô hình đang nghiên cứu được ghi là định hướng, thử nghiệm',
    ],
  },
];

// Chuỗi giá trị: số hóa → dữ liệu → trải nghiệm & AI → sáng tạo → phát huy
export const valueChain: { icon: string; title: string; text: string; solutions: ServiceSlug[] }[] = [
  { icon: 'scan', title: 'Thu thập và số hóa', text: 'Khảo sát, chụp ảnh, ghi chép và chuyển tư liệu di tích sang môi trường số.', solutions: ['so-hoa-di-san', 'trai-nghiem-360-3d'] },
  { icon: 'database', title: 'Chuẩn hóa, quản lý dữ liệu', text: 'Tổ chức dữ liệu theo cấu trúc thống nhất, có nguồn, phiên bản, quy trình duyệt và phân quyền.', solutions: ['co-so-du-lieu', 'ban-sao-so'] },
  { icon: 'spark', title: 'Trải nghiệm và trí tuệ nhân tạo', text: 'Đưa dữ liệu đã duyệt thành tour 360°, mô hình 3D, hỏi đáp và thuyết minh đa ngôn ngữ.', solutions: ['trai-nghiem-360-3d', 'tri-tue-nhan-tao'] },
  { icon: 'film', title: 'Sáng tạo sản phẩm', text: 'Kể lại câu chuyện di sản bằng phim, hình ảnh, ấn phẩm và sản phẩm văn hóa.', solutions: ['noi-dung-van-hoa'] },
  { icon: 'map', title: 'Phát huy giá trị văn hóa và du lịch', text: 'Kết nối di sản với hành trình tham quan, trải nghiệm và sản phẩm địa phương.', solutions: ['du-lich-di-san'] },
];

// Bốn nhóm khách hàng và người sử dụng
export const audiences = [
  { icon: 'temple', title: 'Cơ quan quản lý, xã phường, ban quản lý di tích, bảo tàng', text: 'Cần hồ sơ, dữ liệu đáng tin cậy để quản trị và bảo tồn: kho dữ liệu có cấu trúc, tra cứu, phân quyền, cập nhật và bàn giao được.', product: 'Số hóa · Cơ sở dữ liệu · Bản sao số' },
  { icon: 'compass', title: 'Khu du lịch, làng cổ, điểm đến, doanh nghiệp du lịch', text: 'Cần giới thiệu điểm đến và trải nghiệm: dễ dùng trên điện thoại, tham quan 360°/3D, thuyết minh và thông tin đa ngôn ngữ.', product: '360°/3D · AI · Du lịch di sản' },
  { icon: 'leaf', title: 'Làng nghề, hợp tác xã, đơn vị văn hóa', text: 'Cần câu chuyện, hình ảnh, nhận diện và nội dung giới thiệu, kết nối bản sắc địa phương với sản phẩm văn hóa.', product: 'Nội dung & sản phẩm văn hóa' },
  { icon: 'users', title: 'Du khách, học sinh, cộng đồng', text: 'Khám phá, hỏi đáp, học tập: thông tin dễ hiểu, có nguồn, thân thiện và dễ truy cập.', product: 'Người sử dụng' },
];

// Nam Kinh Digital khác gì
export const differences = {
  chain: valueChain.map((v) => v.title),
  items: [
    { vs: 'Khác một công ty làm website', text: 'Website chỉ là nơi hiển thị. Chúng tôi bắt đầu từ dữ liệu: hồ sơ có nguồn, cấu trúc thống nhất, quy trình duyệt, để nội dung dùng lại được cho bản đồ, tour 360°, AI và ấn phẩm, và vẫn cập nhật được sau bàn giao.' },
    { vs: 'Khác một đơn vị chụp ảnh 360°', text: 'Tour 360° là một phần của trải nghiệm, không phải đích đến. Mỗi chú thích trong tour lấy từ hồ sơ đã được duyệt và gắn với bản đồ, cơ sở dữ liệu của di tích.' },
    { vs: 'Khác một sản phẩm AI đơn lẻ', text: 'AI chỉ đáng tin khi dữ liệu đáng tin. Chúng tôi chuẩn bị kho tri thức đã duyệt trước; AI trả lời trong phạm vi đó, dẫn nguồn và nói rõ khi không đủ dữ liệu.' },
  ],
};

// Các con số (cần người kiểm duyệt xác nhận trước khi công bố)
export const stats = [
  { value: 146, suffix: '', label: 'Di tích trong danh mục số' },
  { value: 28, suffix: '', label: 'Di tích quốc gia' },
  { value: 2, suffix: '', label: 'Cổng di sản số cấp xã' },
  { value: 5, suffix: '+', label: 'Tour 360° đã phát hành' },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  location: string;
  category: ServiceSlug;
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
  // Ảnh chụp màn hình cổng di sản (giao diện sản phẩm), ảnh đầu dùng ở trang chủ
  screens: { src: string; alt: string }[];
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
    screens: [
      { src: '/images/san-pham/binh-minh-trang-chu.webp', alt: 'Trang chủ cổng di sản số Bình Minh: video flycam và số liệu di tích' },
      { src: '/images/san-pham/binh-minh-ban-do.webp', alt: 'Bản đồ số 72 di tích xã Bình Minh với ranh giới xã và bộ lọc' },
    ],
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
    screens: [
      { src: '/images/san-pham/dai-xuyen-danh-muc.webp', alt: 'Danh mục 74 di tích Đại Xuyên, tìm và lọc theo cấp xếp hạng, loại hình, miền làng' },
      { src: '/images/san-pham/dai-xuyen-tour-360.webp', alt: 'Tour 360° Đình Cổ Chế: chọn tham quan theo lộ trình hoặc tự do' },
      { src: '/images/san-pham/dai-xuyen-trang-chu.webp', alt: 'Trang chủ cổng di sản số Đại Xuyên' },
    ],
  },
];

// MÔ HÌNH TRIỂN KHAI MẪU – minh họa cách giải pháp áp dụng cho từng loại đơn vị (chưa phải dự án)
export const projects: Project[] = [
  { slug: 'di-tich-360', title: 'Tham quan ảo & thuyết minh di tích', client: 'Mô hình mẫu – Di tích lịch sử', location: 'Hà Nội', category: 'trai-nghiem-360-3d', year: 2027, summary: 'Tour 360° có chú thích lấy từ hồ sơ đã duyệt, gắn với bản đồ số của di tích.', result: 'Mục tiêu: tham quan không gian di tích từ xa', image: photos.projHeritage.src },
  { slug: 'csdl-di-tich-xa', title: 'Cơ sở dữ liệu di tích cấp xã', client: 'Mô hình mẫu – UBND xã', location: 'Hà Nội', category: 'co-so-du-lieu', year: 2027, summary: 'Hồ sơ di tích, lễ hội, nhân vật và tọa độ trong một kho dữ liệu có quy trình duyệt và phân quyền cập nhật.', result: 'Mục tiêu: dữ liệu được quản lý, cập nhật theo thời gian', image: photos.audAuthority.src },
  { slug: 'lang-nghe-cau-chuyen', title: 'Kể chuyện làng nghề', client: 'Mô hình mẫu – Làng nghề gốm', location: 'Bát Tràng', category: 'noi-dung-van-hoa', year: 2027, summary: 'Hồ sơ nghề, nghệ nhân, quy trình làm gốm, video giới thiệu và bộ nhận diện.', result: 'Mục tiêu: lưu giữ và giới thiệu bản sắc làng nghề', image: photos.projCraft.src },
  { slug: 'bao-tang-ai', title: 'Hỏi đáp hiện vật bảo tàng', client: 'Mô hình mẫu – Bảo tàng', location: 'Huế', category: 'tri-tue-nhan-tao', year: 2027, summary: 'Trợ lý hỏi đáp và thuyết minh đa ngôn ngữ dựa trên tư liệu hiện vật đã được bảo tàng duyệt.', result: 'Mục tiêu: hỏi đáp có nguồn, có người kiểm duyệt', image: photos.projMuseum.src },
  { slug: 'hanh-trinh-di-san', title: 'Hành trình trải nghiệm di sản', client: 'Mô hình mẫu – Khu du lịch', location: 'Ninh Bình', category: 'du-lich-di-san', year: 2028, summary: 'Bản đồ hành trình theo chủ đề, điểm dừng có mã QR và thông tin sản phẩm địa phương.', result: 'Mục tiêu: kết nối điểm đến với trải nghiệm địa phương', image: photos.projEco.src },
  { slug: 'so-hoa-ho-so-tinh', title: 'Số hóa hồ sơ di tích địa phương', client: 'Mô hình mẫu – Cơ quan quản lý văn hóa', location: 'Cấp tỉnh', category: 'so-hoa-di-san', year: 2028, summary: 'Hồ sơ số các di tích trên địa bàn, trang giới thiệu và bản đồ số dùng chung.', result: 'Mục tiêu: hồ sơ di tích tập trung, tra cứu được', image: photos.projMap.src },
];

// Thông điệp dành cho từng nhóm (hiển thị ở khung trượt trên trang Dự án)
export const testimonials = [
  { quote: 'Hồ sơ di sản có nguồn, có cấu trúc, cập nhật và bàn giao được.', name: 'Với cơ quan quản lý', role: 'Dữ liệu di sản đáng tin cậy' },
  { quote: 'Giới thiệu điểm đến bằng hình ảnh thật, tham quan 360° và thông tin dễ dùng trên điện thoại.', name: 'Với điểm đến, khu du lịch', role: 'Trải nghiệm từ dữ liệu thật' },
  { quote: 'Kể câu chuyện làng nghề bằng hình ảnh, nhận diện và sản phẩm mang bản sắc.', name: 'Với làng nghề, đơn vị văn hóa', role: 'Bản sắc thành nội dung và sản phẩm' },
  { quote: 'Khám phá di sản dễ hiểu, có nguồn, bằng ngôn ngữ của mình.', name: 'Với cộng đồng', role: 'Di sản gần hơn với mọi người' },
];

export const faqs = [
  { q: 'Nam Kinh Digital khác gì một công ty làm website hay chụp ảnh 360°?', a: 'Chúng tôi bắt đầu từ dữ liệu di sản: hồ sơ có nguồn, cấu trúc thống nhất, quy trình duyệt. Website, tour 360°, bản đồ hay AI đều dùng chung nguồn dữ liệu đó và cập nhật được sau bàn giao.' },
  { q: 'Tour 360°, mô hình 3D và bản sao số khác nhau thế nào?', a: 'Tour 360° giúp tham quan không gian từ xa. Mô hình 3D mô tả hình khối công trình, hiện vật. Bản sao số được dựng theo yêu cầu đo đạc, có cấu trúc dữ liệu và tiêu chuẩn phục vụ nghiên cứu, quản lý.' },
  { q: 'Dữ liệu di sản sau khi số hóa thuộc về ai?', a: 'Quyền sở hữu, quyền sử dụng, sao lưu và xuất dữ liệu được thống nhất bằng văn bản với đơn vị quản lý trước khi triển khai. Chúng tôi không sử dụng hay thương mại hóa dữ liệu di sản khi chưa được phép.' },
  { q: 'Trợ lý AI có trả lời sai không?', a: 'Có thể. Vì vậy AI chỉ trả lời trong phạm vi tư liệu đã được duyệt, dẫn nguồn khi có thể, nói rõ khi không đủ dữ liệu, và mọi bản demo đều có người kiểm duyệt. Chức năng AI hiện đang phát triển.' },
  { q: 'Có thể triển khai từng phần không?', a: 'Có. Mỗi nhóm giải pháp dùng riêng được. Nhiều đơn vị bắt đầu từ số hóa hồ sơ di tích, sau đó mới mở rộng sang cơ sở dữ liệu, trải nghiệm 360° hay AI.' },
  { q: 'Kể Miền Di Sản là gì?', a: 'Cộng đồng do Nam Kinh Digital vận hành để khám phá di tích, làng nghề và câu chuyện địa phương.' },
];

export const values = [
  { title: 'Chân thực', text: 'Dùng tư liệu và hình ảnh di tích thật, ghi đúng nguồn và đúng tình trạng triển khai. Ảnh 360° và flycam chụp tại chỗ, để người xem đến nơi thấy đúng như những gì đã xem.' },
  { title: 'Tôn trọng văn hóa', text: 'Công nghệ phục vụ di sản, không lấn át di sản. Nội dung phân biệt rõ dữ kiện lịch sử, truyền tích và sáng tạo; mọi bài viết đều có người kiểm duyệt.' },
  { title: 'Dữ liệu minh bạch', text: 'Chỉ dùng dữ liệu đã rõ nguồn và quyền sử dụng. Quyền sở hữu, sao lưu và xuất dữ liệu được thống nhất với đơn vị quản lý; dữ liệu của từng đơn vị được phân quyền riêng.' },
];

// Lộ trình phát triển 2026–2029 (từ 2028 là định hướng)
export const milestones = [
  { year: 2026, text: 'Ra mắt cổng di sản số xã Bình Minh và xã Đại Xuyên (Hà Nội), số hóa hơn 140 di tích cùng lễ hội, nghề truyền thống của làng. Đây là những điểm đầu tiên, kiểm chứng mô hình số hóa di sản cấp xã.' },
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
