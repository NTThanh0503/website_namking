// Chỉ mục tìm kiếm, tạo sẵn lúc build thành file /search-index.json.
// Hộp tìm kiếm (SearchDialog) tải file này khi người dùng mở lần đầu.
// Muốn nội dung mới tìm được: chỉ cần thêm vào src/data hoặc src/content, không phải sửa file này.
import type { APIRoute } from 'astro';
import { getData } from '../data';
import { allFeatures } from '../data/site';
import { langs, localizePath, type Lang } from '../i18n';
import { getPosts } from '../i18n/posts';

export type SearchEntry = { type: 'page' | 'service' | 'project' | 'news' | 'faq'; title: string; text: string; url: string };

const pages: Record<Lang, { title: string; text: string; url: string }[]> = {
  vi: [
    { title: 'Trang chủ', text: 'Nam Kinh Digital – công nghệ cho di sản và công nghiệp văn hóa; số hóa một lần, phát huy nhiều lần; 5 nhóm đối tượng, ba nhóm giải pháp, 5 giai đoạn triển khai, năng lực triển khai, dự án nổi bật', url: '/' },
    { title: 'Giới thiệu', text: 'Chúng tôi là ai, tầm nhìn, sứ mệnh, triết lý phát triển, 3 giá trị mang lại: bảo tồn, phát huy, phát triển; lộ trình 2026–2029', url: '/gioi-thieu' },
    { title: 'Kể Miền Di Sản', text: 'Kênh nội dung cộng đồng: đánh thức di sản bằng công nghệ; di tích, làng nghề, câu chuyện địa phương', url: '/gioi-thieu#hai-thuong-hieu' },
    { title: 'Giải pháp', text: 'Ba nhóm giải pháp: hạ tầng dữ liệu và quản trị số (kiểm kê, hồ sơ số, kho dữ liệu); công nghệ không gian và trải nghiệm thông minh (cổng di sản, bản đồ số, mã QR, tour 360°, mô hình 3D, bản sao số, trợ lý thuyết minh); công nghệ công nghiệp văn hóa và kinh tế di sản (nội dung, sản phẩm văn hóa, tuyến tham quan, kinh tế đêm); gói doanh nghiệp và cộng đồng; 8 nhóm công nghệ nền tảng (Data Technology, GIS, quét 3D, Digital Twin, AI, VR/AR/XR, điện toán đám mây, du lịch thông minh); 5 nhóm đối tượng và nỗi đau khách hàng; 5 giai đoạn triển khai', url: '/giai-phap' },
    { title: 'Dự án', text: 'Cổng di sản số xã Bình Minh và xã Đại Xuyên; mô hình triển khai mẫu cho di tích, bảo tàng, làng nghề, khu du lịch', url: '/du-an' },
    { title: 'Dịch vụ', text: 'Điểm Đến Số (ảnh 360°, tour ảo, website điểm đến, bản đồ số, thuyết minh); Kết Nối Du Lịch (đặt dịch vụ, bán vé, quản lý đơn); trải nghiệm thông minh (trợ lý AI, AR/VR); quản trị, báo cáo và dữ liệu (dashboard, kho dữ liệu điểm đến, bản đồ du lịch); Kể Miền Di Sản; đội ngũ và hợp tác', url: '/dich-vu' },
    { title: 'Tin tức', text: 'Công nghệ di sản, dữ liệu và AI, công nghiệp văn hóa, cộng đồng Kể Miền Di Sản', url: '/tin-tuc' },
    { title: 'Liên hệ', text: 'Gửi thông tin, số điện thoại, email, địa chỉ văn phòng, bản đồ', url: '/lien-he' },
  ],
  en: [
    { title: 'Home', text: 'Nam Kinh Digital – technology for heritage and cultural industries; digitize once, create value many times; five client groups, three solution groups, five deployment stages, deployment capability, featured projects', url: '/' },
    { title: 'About us', text: 'Who we are, vision, mission, philosophy, three values: preservation, engagement, economy; 2026–2029 roadmap', url: '/gioi-thieu' },
    { title: 'Ke Mien Di San', text: 'Ke Mien Di San (Heritage Stories), our community content channel: awakening heritage with technology; heritage sites, craft villages, local stories', url: '/gioi-thieu#hai-thuong-hieu' },
    { title: 'Solutions', text: 'Three solution groups: digital data infrastructure and management (inventory, digital records, database); spatial technology and intelligent experience (heritage portals, digital maps, QR codes, 360° tours, 3D models, digital twins, guide assistant); cultural technology and heritage economy (cultural content and products, visitor routes, night-time economy); business and community packages; eight core technology groups (data, geospatial, 3D scanning, digital twin, AI, VR/AR/XR, cloud, smart tourism); five client groups and their pain points; five deployment stages', url: '/giai-phap' },
    { title: 'Projects', text: 'Binh Minh and Dai Xuyen commune heritage portals; pilot models for heritage sites, museums, craft villages, tourist areas', url: '/du-an' },
    { title: 'Services', text: 'Digital Destination (360° photos, virtual tours, destination website, digital maps, audio guides); Travel Connect (bookings, ticketing, order management); smart experiences (AI assistant, AR/VR); management, reporting and data (dashboards, destination data, tourism maps); Ke Mien Di San; team and partnership', url: '/dich-vu' },
    { title: 'News', text: 'Heritage technology, data and AI, cultural industries, the Ke Mien Di San community', url: '/tin-tuc' },
    { title: 'Contact', text: 'Send us your details, phone, email, office address, map', url: '/lien-he' },
  ],
};

async function build(lang: Lang): Promise<SearchEntry[]> {
  const { services, caseStudies, faqs, company } = getData(lang);
  const L = (u: string) => localizePath(u, lang);
  const posts = await getPosts(lang);
  return [
    ...pages[lang].map((p) => ({ type: 'page' as const, ...p, text: p.url === '/lien-he' ? `${p.text} ${company.phone} ${company.email ?? ''} ${company.address}` : p.text, url: L(p.url) })),
    ...services.map((s) => ({
      type: 'service' as const,
      title: s.title,
      text: [s.name, s.short, ...s.parts.map((p) => `${p.name}. ${p.text}`), ...allFeatures(s).map((f) => `${f.title}. ${f.text}`), s.value].join(' '),
      url: L(`/giai-phap/${s.slug}`),
    })),
    ...caseStudies.map((c) => ({
      type: 'project' as const,
      title: c.name,
      text: `${c.tagline}. ${c.location}. ${c.summary} ${c.features.join(', ')}`,
      url: L(`/du-an#${c.slug}`),
    })),
    ...posts.map((p) => ({
      type: 'news' as const,
      title: p.data.title,
      text: `${p.data.description} ${p.body ?? ''}`.replace(/[#*_>\[\]()]/g, ' ').replace(/\s+/g, ' ').slice(0, 1200),
      url: L(`/tin-tuc/${p.id}`),
    })),
    ...faqs.map((f) => ({ type: 'faq' as const, title: f.q, text: f.a, url: L('/lien-he#hoi-dap') })),
  ];
}

export const GET: APIRoute = async () => {
  const out: Record<string, SearchEntry[]> = {};
  for (const l of langs) out[l] = await build(l);
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
