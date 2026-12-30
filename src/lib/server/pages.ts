// Nội dung trang Giới thiệu, Dự án và Giải pháp sửa được trong admin: mỗi trang gồm các danh sách (dự án, video, nhóm giải pháp…).
// Lưu vào bảng content: key 'about' / 'projects' / 'solutions', lang 'vi' và 'en', data = { tên danh sách: [các mục] }.
// Danh sách có thể lồng nhau (nhóm giải pháp → hạng mục → tính năng).
// Ô "dùng chung" (ảnh, link, số, năm) nhập một lần và ghi vào cả hai bản; ô còn lại có bản tiếng Việt và tiếng Anh.
import * as viFile from '../../data/site';
import * as enFile from '../../data/site.en';
import { productVideos, VIDEO_PLACES } from '../../data/videos';
import { slugify, str } from './admin';

type Lang = 'vi' | 'en';
export type Item = Record<string, unknown>;
export type Kind = 'text' | 'long' | 'number' | 'image' | 'url' | 'bool' | 'lines' | 'select' | 'multi' | 'slug' | 'youtube' | 'hidden';
export type Part = { key: string; label: string; shared?: boolean; image?: boolean };
export type Field = {
  key: string;
  label: string;
  kind?: Kind | 'zip' | 'list';
  shared?: boolean;
  hint?: string;
  required?: boolean;
  optional?: boolean; // để trống thì bỏ hẳn khỏi dữ liệu (vd. chữ trước/sau số)
  parts?: Part[]; // kind 'zip': danh sách con, mỗi dòng một mục (vd. số liệu "72" + "di tích trong danh mục")
  min?: number; // kind 'zip': số dòng tối thiểu
  options?: { value: string; label: string }[];
  list?: ListDef; // kind 'list': danh sách con có ô riêng (vd. các tính năng trong một hạng mục)
};
/** fixed: số mục và mã mục cố định (không thêm, xóa, đổi chỗ); ô 'hidden' luôn lấy lại từ code */
export type ListDef = { key: string; label: string; hint?: string; title: string; min: number; fields: Field[]; fixed?: boolean };
export type PageDef = { slug: string; key: 'about' | 'projects' | 'solutions' | 'videos' | 'home' | 'topics' | 'news' | 'contact' | 'missing' | 'shared'; title: string; href: string; lists: ListDef[] };

const services = viFile.services.map((s) => ({ value: s.slug, label: s.name }));
const TECHS = viFile.technologies.map((x) => ({ value: x.name, label: x.label ? `${x.name} (${x.label})` : x.name }));
const STATUS = [
  { value: 'live', label: 'Đã có, đang chạy' },
  { value: 'custom', label: 'Làm theo từng dự án' },
  { value: 'pilot', label: 'Thử nghiệm (ghi ở Định hướng phát triển)' },
  { value: 'dev', label: 'Đang phát triển (ghi ở Định hướng phát triển)' },
  { value: 'partner', label: 'Hợp tác triển khai (liệt kê, kèm chữ "hợp tác triển khai")' },
];
// Biểu tượng có sẵn trong components/Icon.astro (dùng cho nhóm khách hàng, gói dịch vụ)
const ICONS = ['temple', 'compass', 'leaf', 'users', 'pin', 'database', 'film', 'cube', 'map', 'scan', 'spark', 'chart', 'eye', 'heart', 'ticket', 'doc', 'bed', 'clock', 'set']
  .map((v) => ({ value: v, label: v }));

const FEATURES: ListDef = {
  key: 'features', label: 'Tính năng', title: 'title', min: 1,
  fields: [
    { key: 'title', label: 'Tên tính năng', required: true },
    { key: 'status', label: 'Trạng thái', kind: 'select', shared: true, options: STATUS },
    { key: 'text', label: 'Mô tả', kind: 'long', required: true },
  ],
};
const PARTS: ListDef = {
  key: 'parts', label: 'Hạng mục', title: 'name', min: 1,
  fields: [
    { key: 'name', label: 'Tên hạng mục', required: true },
    { key: 'id', label: 'Mã hạng mục', kind: 'slug', shared: true, hint: 'Neo trên trang (#ma-hang-muc). Đặt một lần khi tạo (để trống thì tự tạo từ tên); sau khi lưu, mã bị khóa.' },
    { key: 'text', label: 'Giới thiệu hạng mục', kind: 'long', required: true },
    { key: 'features', label: 'Tính năng', kind: 'list', list: FEATURES },
  ],
};

import { defaults, textFields, type View } from '../../data/pageText';
const sample = defaults({
  company: new Proxy(viFile.company,{get:()=> '@@'}),
  services: viFile.services.map(s=>({...s,chip:'@@'})),
});
function copyRows(view: View, lang: Lang) {
  const vi = textFields(sample[view].vi);
  const en = textFields(sample[view].en);
  return Object.keys(vi).filter(path=>en[path]).map(path=>({path,text:lang==='vi'?vi[path]:en[path]}));
}
function copy(view: View, label='Nội dung và nhãn trên trang'): ListDef {
  return {key:'copy'+view,label,title:'text',min:1,fixed:true,fields:[
    {key:'path',label:'Vị trí',kind:'hidden',shared:true},
    {key:'text',label:'Nội dung',kind:'long',required:true},
  ]};
}
const topics: ListDef = {
  key:'serviceTopics',label:'Chi tiết từng dịch vụ',title:'name',min:1,fixed:true,
  fields:[
    {key:'slug',label:'Đường dẫn',kind:'hidden',shared:true},
    {key:'solutions',label:'Nhóm',kind:'hidden',shared:true},
    {key:'name',label:'Tên',required:true},{key:'short',label:'Tên ngắn',required:true},
    {key:'desc',label:'Mô tả',kind:'long',required:true},{key:'lead',label:'Giới thiệu',kind:'long',required:true},
    {key:'itemsTitle',label:'Tiêu đề danh sách',optional:true},
    {key:'items',label:'Nội dung (mỗi dòng một mục)',kind:'lines',required:true},
    {key:'fit',label:'Đối tượng (mỗi dòng một mục)',kind:'lines',required:true},
    {key:'note',label:'Ghi chú',optional:true},{key:'tag',label:'Nhãn',optional:true},
  ]
};
export const PAGES: PageDef[] = [
  {slug:'dung-chung',key:'shared',title:'Nội dung dùng chung',href:'/',lists:[
    copy('Header','Đầu trang'),copy('Footer','Chân trang'),copy('CtaBand','Dải liên hệ'),
    copy('SearchDialog','Tìm kiếm'),copy('PageHero','Đường dẫn'),
  ]},
  {slug:'trang-chu',key:'home',title:'Trang chủ',href:'/',lists:[copy('Hero','Đầu trang chủ'),copy('Home')]},
  {slug:'dich-vu',key:'topics',title:'Trang Dịch vụ',href:'/dich-vu',lists:[copy('ServiceTopics'),topics]},
  {slug:'tin-tuc',key:'news',title:'Trang Tin tức',href:'/tin-tuc',lists:[copy('News'),copy('NewsPost','Nhãn trang bài viết')]},
  {slug:'lien-he',key:'contact',title:'Trang Liên hệ',href:'/lien-he',lists:[copy('Contact'),copy('ContactForm','Biểu mẫu liên hệ')]},
  {slug:'404',key:'missing',title:'Trang 404',href:'/404',lists:[copy('Missing','Trang song ngữ · sửa câu tiếng Anh ở cột EN, các ô còn lại ở cột VI')]},
  {
    slug: 'gioi-thieu', key: 'about', title: 'Trang Giới thiệu', href: '/gioi-thieu',
    lists: [
      copy('About'),
      {
        key: 'stats', label: 'Các con số nổi bật', title: 'label', min: 3,
        hint: 'Dùng chung ở Trang chủ, Giới thiệu và Dự án. Cần ít nhất 3 ô. Ô dạng chữ (vd. "Toàn quốc") thì để trống ô Số.',
        fields: [
          { key: 'value', label: 'Số', kind: 'number', shared: true, optional: true },
          { key: 'prefix', label: 'Chữ trước số', shared: true, optional: true },
          { key: 'suffix', label: 'Chữ sau số', shared: true, optional: true, hint: 'vd. dấu +' },
          { key: 'text', label: 'Chữ thay cho số', optional: true },
          { key: 'label', label: 'Nhãn', required: true },
        ],
      },
      {
        key: 'capabilities', label: 'Chỉ số năng lực và dự án', title: 'label', min: 1,
        hint: 'Bộ nội dung chuẩn, mục 07. Hiện chưa hiện trên website (trang chủ giữ bốn con số ở mục "Các con số nổi bật"); lưu sẵn để dùng sau. Chỉ điền số đã xác nhận, có căn cứ.',
        fields: [
          { key: 'group', label: 'Nhóm chỉ số', required: true, hint: 'vd. Nhân sự; Dự án; Di sản, hồ sơ và tài nguyên số' },
          { key: 'label', label: 'Nhãn hiện trên trang', required: true },
          { key: 'value', label: 'Số', kind: 'number', shared: true, optional: true, hint: 'Để trống nếu chưa có số xác nhận.' },
          { key: 'prefix', label: 'Chữ trước số', shared: true, optional: true },
          { key: 'suffix', label: 'Chữ sau số', shared: true, optional: true, hint: 'vd. dấu +' },
          { key: 'text', label: 'Chữ thay cho số', optional: true },
          { key: 'icon', label: 'Biểu tượng', kind: 'select', shared: true, options: ICONS },
          { key: 'source', label: 'Căn cứ (ghi chú nội bộ, không hiện)', optional: true },
        ],
      },
      {
        key: 'values', label: '3 giá trị mang lại', title: 'title', min: 1,
        fields: [
          { key: 'title', label: 'Tên giá trị', required: true },
          { key: 'tag', label: 'Tên tiếng Anh gốc (vd. Digital Preservation)', optional: true },
          { key: 'text', label: 'Giải thích', kind: 'long', required: true },
        ],
      },
      {
        key: 'differences', label: 'Nam Kinh Digital khác gì', title: 'vs', min: 1,
        fields: [
          { key: 'vs', label: 'So sánh với', required: true },
          { key: 'text', label: 'Giải thích', kind: 'long', required: true },
        ],
      },
      {
        key: 'milestones', label: 'Lộ trình phát triển', title: 'year', min: 1,
        hint: 'Năm từ 2028 trở đi hiện là "Định hướng", năm 2027 là "Tiếp theo".',
        fields: [
          { key: 'year', label: 'Năm', kind: 'number', shared: true, required: true },
          { key: 'text', label: 'Nội dung', kind: 'long', required: true },
        ],
      },
      {
        key: 'team', label: 'Đội ngũ', title: 'role', min: 0,
        hint: 'Phần Đội ngũ đang tạm ẩn trên website cho đến khi có tên và ảnh người thật.',
        fields: [
          { key: 'name', label: 'Họ tên', required: true },
          { key: 'role', label: 'Vai trò', required: true },
          { key: 'bio', label: 'Giới thiệu', kind: 'long' },
        ],
      },
    ],
  },
  {
    slug: 'du-an', key: 'projects', title: 'Trang Dự án', href: '/du-an',
    lists: [
      copy('Projects'),
      {
        key: 'caseStudies', label: 'Dự án', title: 'name', min: 1,
        hint: 'Dự án cũng hiện ở Trang chủ và trang Giải pháp. Video sản phẩm sửa ở mục Thư viện video.',
        fields: [
          { key: 'name', label: 'Tên dự án', required: true },
          { key: 'slug', label: 'Mã dự án', kind: 'slug', shared: true, hint: 'Dùng trong đường dẫn /du-an#ma-du-an. Đặt một lần khi tạo (để trống thì tự tạo từ tên); sau khi lưu, mã bị khóa.' },
          { key: 'live', label: 'Đã ra mắt', kind: 'bool', shared: true },
          { key: 'url', label: 'Địa chỉ website dự án', kind: 'url', shared: true, hint: 'Để trống thì hiện nút "Sắp ra mắt".' },
          { key: 'image', label: 'Ảnh chính', kind: 'image', shared: true, required: true },
          { key: 'image2', label: 'Ảnh phụ', kind: 'image', shared: true, required: true },
          { key: 'tagline', label: 'Loại dự án', required: true },
          { key: 'location', label: 'Địa điểm', required: true },
          { key: 'status', label: 'Trạng thái (chữ hiện trên trang)', required: true },
          { key: 'summary', label: 'Tóm tắt', kind: 'long', required: true },
          { key: 'highlights', label: 'Điểm nhấn' },
          { key: 'features', label: 'Hạng mục (mỗi dòng một mục)', kind: 'lines' },
          // Hồ sơ dự án theo chuẩn case study (Bộ nội dung chuẩn, mục 07)
          { key: 'context', label: 'Hồ sơ: Bối cảnh, bài toán', kind: 'long', hint: 'Địa phương/khách hàng gặp vấn đề gì trước khi làm.' },
          { key: 'solutions', label: 'Hồ sơ: Nhóm giải pháp', kind: 'multi', shared: true, options: services },
          { key: 'tech', label: 'Hồ sơ: Công nghệ ứng dụng', kind: 'multi', shared: true, options: TECHS },
          { key: 'outputs', label: 'Hồ sơ: Đầu ra', kind: 'long', hint: 'Sản phẩm bàn giao cụ thể (số hồ sơ, tour, bản đồ…).' },
          { key: 'timeline', label: 'Hồ sơ: Tiến độ', optional: true, hint: 'Để trống thì không hiện.' },
          { key: 'results', label: 'Hồ sơ: Hiệu quả', kind: 'long', optional: true, hint: 'Chỉ ghi kết quả thực tế đã đo được; mục tiêu thì ghi rõ là mục tiêu. Để trống thì không hiện.' },
          { key: 'imageAlt', label: 'Mô tả ảnh chính', required: true },
          { key: 'image2Alt', label: 'Mô tả ảnh phụ', required: true },
          {
            key: 'stats', label: 'Số liệu', kind: 'zip', min: 2,
            hint: 'Mỗi dòng một số liệu. Dòng 2 là số di tích cấp quốc gia (cộng dồn ở đầu trang Dự án).',
            parts: [{ key: 'value', label: 'Số', shared: true }, { key: 'label', label: 'Nhãn' }],
          },
          {
            key: 'screens', label: 'Ảnh chụp màn hình sản phẩm', kind: 'zip', min: 1,
            hint: 'Mỗi dòng một ảnh (1–3 ảnh), mô tả theo đúng thứ tự dòng. Ảnh đầu tiên dùng ở Trang chủ.',
            parts: [{ key: 'src', label: 'Ảnh', shared: true, image: true }, { key: 'alt', label: 'Mô tả' }],
          },
        ],
      },
      {
        key: 'testimonials', label: 'Thông điệp (khối đỏ cuối trang)', title: 'name', min: 1,
        fields: [
          { key: 'name', label: 'Dành cho', required: true },
          { key: 'role', label: 'Ý chính', required: true },
          { key: 'quote', label: 'Thông điệp', kind: 'long', required: true },
        ],
      },
    ],
  },
  {
    slug: 'giai-phap', key: 'solutions', title: 'Trang Giải pháp', href: '/giai-phap',
    lists: [
      copy('Services'),copy('PackageCards','Gói dịch vụ'),copy('AiDemo','Minh họa AI'),copy('DataStandards','Nhãn tiêu chí dữ liệu'), copy('ServiceDetail','Nhãn trang chi tiết giải pháp'),
      {
        key: 'services', label: 'Ba nhóm giải pháp', title: 'name', min: 3, fixed: true,
        hint: 'Mỗi nhóm có trang chi tiết riêng. Tên và câu giải thích ngắn cũng hiện ở Trang chủ, menu, chân trang, bộ lọc tin tức và biểu mẫu liên hệ. Đường dẫn, biểu tượng, màu và hình minh họa giữ cố định.',
        fields: [
          { key: 'slug', label: 'Đường dẫn', kind: 'hidden', shared: true },
          { key: 'icon', label: 'Biểu tượng', kind: 'hidden', shared: true },
          { key: 'art', label: 'Hình minh họa', kind: 'hidden', shared: true },
          { key: 'tone', label: 'Màu', kind: 'hidden', shared: true },
          { key: 'status', label: 'Trạng thái chung', kind: 'select', shared: true, options: STATUS },
          { key: 'name', label: 'Tên ngắn (menu, thẻ, bộ lọc)', required: true },
          { key: 'chip', label: 'Nhãn rất ngắn (Trang chủ)', required: true },
          { key: 'title', label: 'Tên đầy đủ (tiêu đề trang chi tiết)', required: true },
          { key: 'short', label: 'Một câu giải thích', kind: 'long', required: true },
          { key: 'intro', label: 'Đoạn mở đầu', kind: 'long', required: true },
          { key: 'problem', label: 'Vấn đề cần giải quyết', kind: 'long', required: true },
          { key: 'how', label: 'Các bước triển khai (mỗi dòng một bước)', kind: 'lines' },
          { key: 'outputs', label: 'Sản phẩm đầu ra (mỗi dòng một mục)', kind: 'lines' },
          { key: 'value', label: 'Giá trị mang lại (một câu)', kind: 'long', required: true },
          { key: 'demo', label: 'Hình ảnh và demo hiện có', kind: 'long', required: true },
          { key: 'limits', label: 'Phạm vi và giới hạn (mỗi dòng một mục)', kind: 'lines' },
          { key: 'proof', label: 'Dự án thật đã dùng', optional: true, hint: 'Để trống thì trang chi tiết không hiện khối dự án.' },
          { key: 'parts', label: 'Hạng mục', kind: 'list', list: PARTS },
        ],
      },
      {
        key: 'roadmap', label: '5 giai đoạn triển khai (dùng chung cho Trang chủ, Giới thiệu, Giải pháp)', title: 'title', min: 1,
        fields: [
          { key: 'title', label: 'Tên giai đoạn', required: true },
          { key: 'solutions', label: 'Nhóm giải pháp liên quan', kind: 'multi', shared: true, options: services },
          { key: 'text', label: 'Nội dung', kind: 'long', required: true },
          { key: 'output', label: 'Kết quả bàn giao', kind: 'long', optional: true },
        ],
      },
      {
        key: 'audiences', label: '5 nhóm đối tượng phục vụ (dùng chung cho Trang chủ, Giới thiệu, Giải pháp)', title: 'title', min: 1,
        hint: 'Mục "Ai sử dụng" ở trang chi tiết mỗi nhóm giải pháp lấy từ danh sách này (theo ô Nhóm giải pháp liên quan).',
        fields: [
          { key: 'title', label: 'Nhóm đối tượng', required: true },
          { key: 'role', label: 'Chữ rất ngắn (Trang chủ, sơ đồ)', required: true },
          { key: 'icon', label: 'Biểu tượng', kind: 'select', shared: true, options: ICONS },
          { key: 'pain', label: 'Nỗi đau, nhu cầu', kind: 'long', required: true },
          { key: 'fit', label: 'Giải pháp phù hợp', kind: 'long', required: true },
          { key: 'solutions', label: 'Nhóm giải pháp liên quan', kind: 'multi', shared: true, options: services },
        ],
      },
      {
        key: 'technologies', label: '8 nhóm công nghệ nền tảng', title: 'name', min: 1,
        hint: 'Mục "Công nghệ ứng dụng" ở trang chi tiết mỗi nhóm giải pháp lấy từ danh sách này.',
        fields: [
          { key: 'name', label: 'Tên công nghệ (giữ tên tiếng Anh gốc)', required: true },
          { key: 'label', label: 'Tên tiếng Việt (bản tiếng Anh để trống)', optional: true },
          { key: 'icon', label: 'Biểu tượng', kind: 'select', shared: true, options: ICONS },
          { key: 'use', label: 'Ứng dụng', kind: 'long', required: true },
          { key: 'solutions', label: 'Nhóm giải pháp áp dụng', kind: 'multi', shared: true, options: services },
        ],
      },
      {
        key: 'packages', label: 'Gói dành cho doanh nghiệp và cộng đồng', title: 'title', min: 1,
        fields: [
          { key: 'title', label: 'Tên gói', required: true },
          { key: 'icon', label: 'Biểu tượng', kind: 'select', shared: true, options: ICONS },
          { key: 'text', label: 'Mô tả', kind: 'long', required: true },
        ],
      },
      {
        key: 'dataStandards', label: 'Tiêu chí dữ liệu đạt chuẩn (trang Hạ tầng dữ liệu và quản trị số)', title: 'title', min: 1,
        fields: [
          { key: 'title', label: 'Tiêu chí', required: true },
          { key: 'text', label: 'Giải thích', kind: 'long', required: true },
        ],
      },
      {
        key: 'dataPromise', label: 'Dòng cam kết dưới các tiêu chí', title: 'text', min: 1,
        fields: [{ key: 'text', label: 'Cam kết', required: true }],
      },
    ],
  },
  {
    slug: 'video', key: 'videos', title: 'Thư viện video', href: '/du-an#video-san-pham',
    lists: [
      {
        key: 'videos', label: 'Video sản phẩm', title: 'title', min: 1,
        hint: 'Mỗi video nhập một lần, tick chọn nơi hiện. Thứ tự ở đây là thứ tự trên mọi trang. Không chọn video nào cho Trang Giải pháp thì đầu trang hiện hình ảnh thay cho khung video. Video không tick nơi nào thì không hiện trên website.',
        fields: [
          { key: 'title', label: 'Tên video', required: true },
          { key: 'yt', label: 'Link hoặc mã video YouTube', kind: 'youtube', shared: true, required: true },
          { key: 'poster', label: 'Ảnh bìa', kind: 'image', shared: true, required: true },
          { key: 'len', label: 'Thời lượng', shared: true, hint: 'vd. 2:11' },
          { key: 'service', label: 'Thuộc nhóm giải pháp', kind: 'select', shared: true, options: services },
          { key: 'show', label: 'Hiện ở', kind: 'multi', shared: true, options: VIDEO_PLACES.map((x) => ({ ...x })) },
          { key: 'place', label: 'Địa điểm', required: true },
          { key: 'text', label: 'Mô tả', kind: 'long', required: true },
        ],
      },
    ],
  },
];

/** Nội dung đang có trong code (dùng khi database chưa có) */
export function fileItems(list: string, lang: Lang): Item[] {
  const f = lang === 'en' ? enFile : viFile;
  if (list.startsWith('copy')) return copyRows(list.slice(4) as View,lang);
  if (list === 'differences') return f.differences.items;
  if (list === 'dataStandards') return f.dataStandards.items;
  if (list === 'dataPromise') return f.dataStandards.promise.map((text) => ({ text }));
  if (list === 'videos')
    return productVideos.map((v) => ({
      service: v.service, yt: v.yt, poster: v.poster, len: v.len, show: v.show ?? VIDEO_PLACES.map((x) => x.value),
      place: v[lang][0], title: v[lang][1], text: v[lang][2],
    }));
  return (f as unknown as Record<string, Item[]>)[list];
}

const IMG = /^\/(images|media)\/\S+$/;
const ytId = (s: string) => s.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? (/^[\w-]{11}$/.test(s) ? s : '');

/** Đọc một danh sách từ form. Mỗi mục có mã riêng (__id) theo đúng thứ tự trên trang, nên thêm/xóa/đổi chỗ không lệch dữ liệu.
 *  prefix: đường dẫn tên ô (vd. "services.0.parts.p1.features"); danh sách con đọc đệ quy. */
export function parseList(f: FormData, list: ListDef, errors: string[], prefix = list.key, at = ''): Record<Lang, Item[]> {
  const out: Record<Lang, Item[]> = { vi: [], en: [] };
  const ids = f.getAll(`${prefix}.__id`).map(String);
  const name = (lang: Lang, id: string, key: string, shared?: boolean) => (shared ? `${prefix}.${id}.${key}` : `${lang}.${prefix}.${id}.${key}`);
  const lines = (n: string) => str(f, n).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const label = at ? `${at} › ${list.label}` : list.label;
  let n = 0;
  for (const id of ids) {
    const vi: Item = {};
    const en: Item = {};
    let filled = false;
    const where = () => `${label}, mục ${n + 1}`;
    for (const fd of list.fields) {
      if (fd.kind === 'list') {
        const sub = parseList(f, fd.list!, errors, `${prefix}.${id}.${fd.key}`, where());
        vi[fd.key] = sub.vi;
        en[fd.key] = sub.en;
        if (sub.vi.length) filled = true;
        continue;
      }
      if (fd.kind === 'zip') {
        const cols = fd.parts!.map((p) => ({ p, vi: lines(name('vi', id, `${fd.key}.${p.key}`, p.shared)), en: lines(name('en', id, `${fd.key}.${p.key}`, p.shared)) }));
        const rows = Math.max(...cols.map((c) => c.vi.length));
        const build = (lang: Lang) =>
          Array.from({ length: rows }, (_, i) => Object.fromEntries(cols.map((c) => [c.p.key, c[lang][i] ?? c.vi[i] ?? ''])));
        vi[fd.key] = build('vi');
        en[fd.key] = build('en');
        if (rows) filled = true;
        for (const c of cols) if (c.p.image && c.vi.some((s) => !IMG.test(s))) errors.push(`${where()}: ${fd.label}, ảnh phải bắt đầu bằng /media/ hoặc /images/.`);
        for (const c of cols) if (!c.p.shared && c.vi.length < rows) errors.push(`${where()}: ${fd.label}, cột "${c.p.label}" thiếu dòng (tiếng Việt).`);
        if (fd.min && rows < fd.min) errors.push(`${where()}: ${fd.label} cần ít nhất ${fd.min} dòng.`);
        continue;
      }
      for (const lang of ['vi', 'en'] as const) {
        const raw = fd.kind === 'lines' ? lines(name(lang, id, fd.key, fd.shared)) : str(f, name(lang, id, fd.key, fd.shared));
        let v: unknown = raw;
        if (fd.kind === 'bool') v = f.get(name(lang, id, fd.key, true)) === 'on';
        else if (fd.kind === 'multi') v = f.getAll(name(lang, id, fd.key, true)).map(String).filter((x) => fd.options!.some((o) => o.value === x));
        else if (fd.kind === 'select' && raw && !fd.options!.some((o) => o.value === raw)) v = fd.options![0].value;
        else if (fd.kind === 'number') {
          v = raw === '' ? undefined : Number(String(raw).replace(',', '.'));
          if (Number.isNaN(v)) { errors.push(`${where()}: ô "${fd.label}" phải là số.`); v = undefined; }
        } else if (fd.kind === 'youtube' && raw) {
          v = ytId(raw as string);
          if (!v && lang === 'vi') errors.push(`${where()}: không nhận ra link YouTube.`);
        }
        // Bản tiếng Anh để trống thì dùng tạm bản tiếng Việt
        if (lang === 'en' && !fd.shared && (v === '' || (Array.isArray(v) && !v.length))) v = vi[fd.key];
        const item = lang === 'vi' ? vi : en;
        if (v === undefined || (fd.optional && v === '')) delete item[fd.key];
        else item[fd.key] = v;
        if (lang === 'vi' && fd.kind !== 'hidden' && fd.kind !== 'select' && fd.kind !== 'multi' && v !== '' && v !== undefined && v !== false && !(Array.isArray(v) && !v.length)) filled = true;
      }
    }
    if (!filled && !list.fixed) continue; // mục để trống hết: bỏ qua
    const slugKey = list.fields.find((fd) => fd.kind === 'slug')?.key;
    if (slugKey && !vi[slugKey]) vi[slugKey] = en[slugKey] = slugify(String(vi[list.title] ?? ''));
    for (const fd of list.fields) {
      const v = vi[fd.key];
      if (fd.required && (v === undefined || v === '')) errors.push(`${where()}: cần nhập "${fd.label}"${fd.shared ? '' : ' (tiếng Việt)'}.`);
      if (fd.kind === 'image' && v && !IMG.test(String(v))) errors.push(`${where()}: "${fd.label}" phải là ảnh trong thư viện (bắt đầu bằng /media/ hoặc /images/).`);
      if (fd.kind === 'url' && v && !/^https?:\/\/\S+$/.test(String(v))) errors.push(`${where()}: "${fd.label}" phải bắt đầu bằng https://`);
      if (fd.kind === 'list' && (v as Item[]).length < fd.list!.min) errors.push(`${where()}: cần ít nhất ${fd.list!.min} ${fd.list!.label.toLowerCase()}.`);
    }
    if (list.key === 'stats' && vi.value === undefined && !vi.text) errors.push(`${where()}: cần nhập Số hoặc Chữ thay cho số.`);
    out.vi.push(vi);
    out.en.push(en);
    n++;
  }
  if (n < list.min && !at) errors.push(`${label}: cần ít nhất ${list.min} mục.`);
  if (list.fixed) {
    // Danh sách cố định: đúng các mục trong code, ô ẩn (đường dẫn, biểu tượng…) luôn lấy lại từ code
    for (const lang of ['vi', 'en'] as const) {
      const base = fileItems(list.key, lang);
      if (out[lang].length !== base.length) { errors.push(`${label}: số mục phải giữ nguyên là ${base.length}.`); break; }
      out[lang] = out[lang].map((it, i) => {
        if (list.key.startsWith('copy')) {
          const limit = Math.max(32, Math.ceil(String(base[i].text).length * 1.4));
          if (String(it.text ?? '').length > limit)
            errors.push(`${label} · ${base[i].path} (${lang}): tối đa ${limit} ký tự để giữ bố cục.`);
        }
        const fixed = Object.fromEntries(list.fields.filter((fd) => fd.kind === 'hidden').map((fd) => [fd.key, base[i][fd.key]]));
        return { ...it, ...fixed };
      });
    }
  }
  const slugKey = list.fields.find((fd) => fd.kind === 'slug')?.key;
  if (slugKey) {
    const slugs = out.vi.map((x) => x[slugKey]).filter(Boolean);
    if (new Set(slugs).size !== slugs.length) errors.push(`${label}: hai mục đang trùng mã.`);
  }
  return out;
}

/** Mã (ô kiểu 'slug') đã có trong nội dung hiện tại, kể cả trong danh sách con: các mã này bị khóa, không sửa được nữa */
export function existingCodes(lists: ListDef[], data: Record<string, Item[]>): Set<string> {
  const out = new Set<string>();
  const walk = (list: ListDef, items: Item[] = []) => {
    for (const it of items)
      for (const fd of list.fields) {
        if (fd.kind === 'slug' && it[fd.key]) out.add(String(it[fd.key]));
        if (fd.kind === 'list') walk(fd.list!, it[fd.key] as Item[]);
      }
  };
  for (const l of lists) walk(l, data[l.key]);
  return out;
}

/** Những chỗ trên trang mà bài viết có thể gõ liên kết tới (/du-an#ma-du-an, /giai-phap/nhom#ma-hang-muc).
 *  re: biểu thức tìm trong nội dung bài (cú pháp PostgreSQL, \y là ranh giới từ) */
export type LinkTarget = { key: string; label: string; re: string };
export function linkTargets(pageKey: PageDef['key'], vi: Record<string, Item[]>): LinkTarget[] {
  if (pageKey === 'projects')
    return (vi.caseStudies ?? []).map((c) => ({ key: `du-an#${c.slug}`, label: `dự án "${c.name}"`, re: `(du-an|projects)#${c.slug}\\y` }));
  if (pageKey === 'solutions')
    return (vi.services ?? []).flatMap((s) =>
      ((s.parts as Item[]) ?? []).map((p) => ({ key: `${s.slug}#${p.id}`, label: `hạng mục "${p.name}" (${s.name})`, re: `${s.slug}#${p.id}\\y` })),
    );
  return [];
}
