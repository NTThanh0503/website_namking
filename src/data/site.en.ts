// =============================================================
//  NỘI DUNG TIẾNG ANH – bản dịch của src/data/site.ts
//  Khi sửa nội dung tiếng Việt ở site.ts, nhớ sửa phần tương ứng ở đây.
//  Thông tin không cần dịch (điện thoại, email, mạng xã hội...) được lấy
//  thẳng từ site.ts nên chỉ cần sửa một nơi.
// =============================================================
import { photos } from './photos';
import * as vi from './site';
import type { Service, Project } from './site';

export const company: typeof vi.company = {
  ...vi.company,
  community: 'Ke Mien Di San',
  positioning: 'The platform for digitizing and connecting travel businesses',
  tagline: 'Digitize destinations – Connect experiences – Add value',
  description:
    'Nam Kinh Digital, the travel technology brand of NAM KINH GROUP, takes destinations and travel services online.',
  address: '158 Chua Lang, Ba Dinh District, Hanoi, Vietnam',
  hours: 'Mon – Sat, 8:30 AM – 5:30 PM',
  mapEmbed: vi.company.mapEmbed.replaceAll('!1svi!2s', '!1sen!2s'), // bản đồ hiển thị tiếng Anh
};

export const nav: typeof vi.nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/gioi-thieu' },
  { label: 'Solutions', href: '/giai-phap' },
  { label: 'Projects', href: '/du-an' },
  { label: 'News', href: '/tin-tuc' },
  { label: 'Contact', href: '/lien-he' },
];

export const services: Service[] = [
  {
    slug: 'diem-den-so',
    name: 'Digital Destination',
    title: 'Nam Kinh Digital Destination – destination digitization',
    short:
      'Bring a destination’s images, spaces and stories online.',
    intro:
      'We turn a destination’s spaces, archives and stories into 360° imagery, a website, a digital map and multilingual guides. Travellers can explore before they come, on site and after they leave, and managers get an official channel they can update themselves.',
    icon: 'scan',
    tone: 'lagoon',
    features: [
      { title: '360° imagery & virtual tours', text: 'We shoot and build a virtual tour of the whole site, from the gate to each hall, with annotated hotspots. Tours embed on websites, Google Maps and social media, so visitors can look around before deciding to come.' },
      { title: 'Destination website & digital map', text: 'A dedicated, mobile-first website with an interactive map of routes, sights and amenities. Managers edit content and post news and events themselves, with no developer needed.' },
      { title: 'Multilingual guides via QR/NFC', text: 'QR codes or NFC tags at each point let visitors hear or read the story in their own language on their phone. No app to install and no extra guide needed for every group.' },
      { title: 'Archive digitization & 3D models', text: 'We photograph, scan and catalogue royal decrees, steles and artefacts into a searchable digital archive. Key objects and buildings get 3D models for online display and long-term preservation.' },
    ],
    outcomes: [
      'Travellers explore the destination remotely or on site',
      'History and culture told in full, in many languages',
      'Managers update content themselves and see engagement reports',
    ],
    forWho: ['Historic sites, museums, heritage houses', 'Craft villages, cultural spaces, tourist areas', 'Site management boards and local tourism authorities'],
    proof: 'Delivered: digital heritage portals for Binh Minh and Dai Xuyen communes',
  },
  {
    slug: 'ket-noi-du-lich',
    name: 'Travel Connect',
    title: 'Nam Kinh Travel Connect – the destination business platform',
    short:
      'Subscription software: travellers book online, owners manage orders and revenue.',
    intro:
      'Turn traveller interest into bookings: visitors browse, choose and book on the destination’s own page, and orders go straight to the owner. Owners manage services, guests and revenue on one screen, for a monthly subscription instead of building their own software.',
    icon: 'ticket',
    tone: 'jade',
    features: [
      { title: 'Booking page for travellers', text: 'Visitors see photos, 360° tours, prices and open slots, pick a date, time and party size, and book in a few steps. The page works well on phones and in several languages for international guests.' },
      { title: 'Admin account for providers', text: 'Each provider gets an account to manage services, prices, schedules and capacity. New orders arrive instantly and can be confirmed or declined with one tap.' },
      { title: 'Payments, arrivals & revenue', text: 'Guests pay a deposit or in full online; on site, staff scan a code to check them in. Reports on revenue, visitor numbers and best-selling services update daily.' },
      { title: 'Works with existing systems', text: 'Connects to the booking software, POS or sales channels you already use, so nothing has to be replaced. Data syncs both ways, avoiding double bookings and double entry.' },
    ],
    outcomes: [
      'Take bookings, sell tickets and experiences online around the clock',
      'Booking requests reach the owner automatically',
      'Customers, orders and revenue on a single screen',
    ],
    forWho: ['Craft workshops, educational farms', 'Eco-tourism sites, attractions, ticketed venues', 'Homestays, villas, restaurants serving travellers'],
  },
  {
    slug: 'trai-nghiem-so',
    name: 'Smart Experiences',
    title: 'Smart travel experiences',
    short:
      'AI assistants, AR/VR, discovery games and smart journey maps.',
    intro:
      'Help visitors interact with a destination, not just look at it: ask an AI assistant, step into history with AR/VR, play discovery games and follow suggested routes. Each project is designed around the destination’s story, scale and budget.',
    icon: 'spark',
    tone: 'lantern',
    features: [
      { title: 'AI travel assistant', text: 'An assistant trained on the destination’s own material answers visitors’ questions in many languages, at any hour. It also suggests routes, food and nearby services based on each person’s time and interests.' },
      { title: 'AR/VR & advanced 360° tours', text: 'Augmented and virtual reality bring back buildings, festivals and historical events that can no longer be seen. Advanced 360° tours add sound, archive film and information layers, ideal for on-site exhibits.' },
      { title: 'Discovery games via QR/NFC', text: 'Turn a visit into a quest: scan codes at each point, solve puzzles, collect badges and win rewards. Visitors, especially families and students, stay longer and remember more.' },
      { title: 'Journey maps, 3D models & digital twins', text: 'Visit routes suggested by each traveller’s time and interests. 3D models and a digital twin of the whole destination for exhibitions, planning and promotion.' },
    ],
    outcomes: [
      'Visitors engage more and stay longer',
      'A distinctive experience product for the destination',
      'Delivered project by project, scaled to fit',
    ],
    forWho: ['Large tourist areas', 'Museums and heritage sites with high visitor numbers', 'Tourism, culture and retail complexes'],
  },
];

export const tiers: typeof vi.tiers = [
  { icon: 'scan', title: 'Digitize', text: 'Put destinations online.' },
  { icon: 'ticket', title: 'Commercial connection', text: 'Travellers book; providers run their business.' },
  { icon: 'chart', title: 'Data & ecosystem', text: 'A destination network and lawful data products.' },
];

export const ecosystem: typeof vi.ecosystem = [
  { icon: 'scan', name: 'Nam Kinh Digital Destination', text: '360° imagery, virtual tours, websites, digital maps, multilingual guides.', status: 'Available now', href: '/giai-phap/diem-den-so' },
  { icon: 'ticket', name: 'Nam Kinh Travel Connect', text: 'Travellers book; owners manage orders and revenue.', status: 'Core product', href: '/giai-phap/ket-noi-du-lich' },
  { icon: 'spark', name: 'Smart travel experiences', text: 'AI assistants, AR/VR, discovery games, journey maps.', status: 'Project-based', href: '/giai-phap/trai-nghiem-so' },
  { icon: 'temple', name: 'Ke Mien Di San', text: 'A community for heritage sites, craft villages and local stories.', status: 'Community', href: '/gioi-thieu#hai-thuong-hieu' },
  { icon: 'map', name: 'Travel & night-economy data', text: 'Tourism and night-economy maps, trend reports.', status: 'Long-term direction', href: '/gioi-thieu#chang-duong' },
];

export const audiences: typeof vi.audiences = [
  { icon: 'temple', title: 'Cultural & heritage destinations', text: 'Historic sites, museums and craft villages needing virtual tours and multilingual guides.', product: 'Digital Destination' },
  { icon: 'ticket', title: 'Experience providers', text: 'Workshops, eco-sites and attractions needing bookings and ticketing.', product: 'Travel Connect' },
  { icon: 'bed', title: 'Hospitality & local services', text: 'Homestays, small hotels and restaurants needing 360° showcases and bookings.', product: 'Digital Destination + Connect' },
  { icon: 'map', title: 'Destination authorities', text: 'Tourism authorities and boards needing digital maps and data reports.', product: 'Project-based solutions' },
];

export const differences: typeof vi.differences = {
  chain: ['Showcase', 'Digital experience', 'Booking', 'Management', 'Data analysis'],
  items: [
    { vs: 'Not just a web agency', text: 'A web agency usually hands over a design and moves on. We provide the whole system, with showcase, digital experience, booking, management and reporting working together, so the website actually brings in visitors and revenue.' },
    { vs: 'Not just a booking platform', text: 'Booking platforms keep the customer and take a commission on every order. We put the technology in the owner’s hands: direct bookings, their own customer and revenue data, and it works with the booking software or POS they already use.' },
    { vs: 'Not just a heritage digitizer', text: 'Heritage digitization often stops at a set of 360° photos or 3D models. For Binh Minh and Dai Xuyen we also built sourced site profiles, digital maps, festival records and village calendars, and keep updating them on the platform after handover.' },
  ],
};

export const stats: typeof vi.stats = [
  { value: 3, suffix: '', label: 'Value tiers' },
  { value: 5, suffix: '', label: 'Solution groups' },
  { value: 4, suffix: '', label: 'Customer groups' },
  { value: 2, suffix: '', label: 'Brands' },
];

export const process: typeof vi.process = [
  { title: 'Digitize the destination', text: 'Survey, 360° capture, digitize information and stories.' },
  { title: 'Go live on the platform', text: 'Its own website, booking page and admin account.' },
  { title: 'Travellers book', text: 'Travellers book via Google, Facebook or the website; orders go to the owner.' },
  { title: 'Manage & report', text: 'Owners confirm, serve and track revenue.' },
];

export const caseStudies: typeof vi.caseStudies = [
  {
    slug: 'binh-minh',
    name: 'Binh Minh Heritage',
    tagline: 'Digital heritage portal for Binh Minh commune',
    location: 'Binh Minh commune, Hanoi',
    status: 'Live',
    live: true,
    url: 'https://disanbinhminh.com/',
    summary: 'The commune’s full heritage register, digitized: a sourced profile for every site, a digital map with the commune boundary, 360° tours, and records of intangible heritage such as the Binh Da festival and Cu Da soy-sauce making.',
    stats: [
      { value: '72', label: 'listed heritage sites' },
      { value: '14', label: 'national-level sites' },
      { value: '5', label: '360° tours' },
    ],
    features: ['Site profiles', 'Digital map', '360° tours', 'Drone footage', 'Festivals & crafts', 'Visitor guide'],
    highlights: '360° tours: Dinh Noi, Dinh Ngoai, Vi Temple, Khe Tang Pagoda, Thuong Thanh Shrine',
    image: '/images/du-an/binh-minh-dinh-noi.webp',
    imageAlt: 'Dinh Noi communal house and its lotus pond from above, among the roofs of Binh Da village',
    image2: '/images/du-an/binh-minh-den-vi.webp',
    image2Alt: 'The front hall of Vi Temple seen from the courtyard',
  },
  {
    slug: 'dai-xuyen',
    name: 'Dai Xuyen Heritage Space',
    tagline: 'Digital heritage portal for Dai Xuyen commune',
    location: 'Dai Xuyen commune, Hanoi',
    status: 'In final build',
    live: false,
    url: 'https://dai-xuyen-di-san-dev.vercel.app/',
    summary: 'The heritage of a Red River commune formed from seven villages: a register of 74 sites, a map, in-depth profiles, 360° tours, Phuc Lam trong quan singing, a village festival calendar and a cultural-spiritual day trip.',
    stats: [
      { value: '74', label: 'listed heritage sites' },
      { value: '14', label: 'national-level sites' },
      { value: '7', label: 'villages' },
    ],
    features: ['Site profiles', 'Digital map', '360° tours', 'Festival calendar', 'Trong quan singing', 'Visitor journeys'],
    highlights: 'Highlights: Co Che and Kim Quy communal houses, Vien Quang and Vien Minh pagodas',
    image: '/images/du-an/dai-xuyen-dinh-co-che.webp',
    imageAlt: 'Co Che communal house beside its lake, red tile roofs among the village and fields, from above',
    image2: '/images/du-an/dai-xuyen-dinh-kim-quy.webp',
    image2Alt: 'The front of Kim Quy communal house with two stone lanterns, at sunset',
  },
];

export const projects: Project[] = [
  { slug: 'di-tich-360', title: 'Virtual tour & guide for a heritage site', client: 'Pilot model – Historic site', location: 'Hanoi', category: 'diem-den-so', year: 2027, summary: 'A 360° tour, digital map and multilingual QR guides.', result: 'Goal: explore in your own language', image: photos.projHeritage.src },
  { slug: 'lang-nghe-dat-lich', title: 'Craft village experience booking', client: 'Pilot model – Pottery workshop', location: 'Bat Trang', category: 'ket-noi-du-lich', year: 2027, summary: 'Book pottery sessions by time slot; the owner confirms by phone.', result: 'Goal: sell experiences online every day', image: photos.projCraft.src },
  { slug: 'bao-tang-3d', title: 'Digital museum and 3D artefacts', client: 'Pilot model – Museum', location: 'Hue', category: 'trai-nghiem-so', year: 2027, summary: '3D artefacts with an AI guide.', result: 'Goal: an exhibition open online', image: photos.projMuseum.src },
  { slug: 'homestay-360-dat-phong', title: '360° homestay with connected booking', client: 'Pilot model – Homestay', location: 'Da Lat', category: 'ket-noi-du-lich', year: 2027, summary: '360° showcase linked to existing booking software.', result: 'Goal: more direct bookings', image: photos.projStay.src },
  { slug: 'khu-sinh-thai-kham-pha', title: 'Eco-site discovery journey', client: 'Pilot model – Eco-tourism site', location: 'Ninh Binh', category: 'trai-nghiem-so', year: 2028, summary: 'A QR/NFC discovery game and journey map.', result: 'Goal: visitors stay longer', image: photos.projEco.src },
  { slug: 'ban-do-so-dia-phuong', title: 'Local digital tourism map', client: 'Pilot model – Tourism authority', location: 'Provincial', category: 'diem-den-so', year: 2028, summary: 'A digital map of local destinations with management reports.', result: 'Goal: data-driven management', image: photos.projMap.src },
];

export const testimonials: typeof vi.testimonials = [
  { quote: 'Take your destination online so travellers can book and you can run your business more easily.', name: 'For destination owners', role: 'Digitize and sell on one platform' },
  { quote: 'Digitize, promote and manage destinations with data.', name: 'For authorities', role: 'Data-driven destination management' },
  { quote: 'Connecting destinations, providers and travellers in one digital ecosystem.', name: 'For partners', role: 'Building a digital travel ecosystem together' },
  { quote: 'Project revenue plus subscription software, building long-term technology assets.', name: 'For investors', role: 'Recurring revenue, long-term technology assets' },
];

export const faqs: typeof vi.faqs = [
  { q: 'How is Nam Kinh Digital different from a web agency?', a: 'We don’t just hand over a website; we provide the full system: showcase, booking, management and data, and stay with you.' },
  { q: 'I already use booking software or a POS. Do I have to replace it?', a: 'No. We integrate with the booking software or POS you already use.' },
  { q: 'How is pricing structured?', a: 'Digitization: package plus maintenance. Travel Connect: setup fee plus monthly subscription. Advanced solutions: quoted per project.' },
  { q: 'How do travellers pay?', a: 'Through a payment gateway on the booking page; owners track revenue in their admin account.' },
  { q: 'How is destination and traveller data used?', a: 'Only within permitted scope and with a legal basis. Each destination’s data is access-controlled separately.' },
  { q: 'What is Ke Mien Di San?', a: 'A community run by Nam Kinh Digital for exploring heritage sites, craft villages and local stories.' },
];

export const values: typeof vi.values = [
  { title: 'Authentic', text: 'The digital image matches the real experience. Every heritage site we digitize has a sourced profile and 360° and drone imagery shot on location, so visitors find exactly what they saw online.' },
  { title: 'In it for the long run', text: 'Handover is not the end. We keep updating content, supporting operations and adding features on the platform, so destinations are never left on their own once the project is done.' },
  { title: 'Transparent data', text: 'We only use data with a legal basis. Each destination’s and traveller’s data is access-controlled separately, and owners know exactly what is collected and what it is used for.' },
];

export const milestones: typeof vi.milestones = [
  { year: 2026, text: 'Launched the digital heritage portals for Binh Minh and Dai Xuyen communes in Hanoi, digitizing more than 140 heritage sites along with village festivals and crafts. These are our first pilot sites, proving the commune-level destination model.' },
  { year: 2027, text: 'Complete the Digital Destination and Travel Connect product suite and roll the heritage portal model out to more communes and destinations. Launch Ke Mien Di San to bring the stories of heritage sites and craft villages to the community.' },
  { year: 2028, text: 'Grow subscription software customers: tourist areas, craft villages, homestays and restaurants. Build partner channels with tour operators, local authorities and service providers.' },
  { year: 2029, text: 'Extend the digital destination network across more provinces. Launch travel data products that help authorities and businesses track visitor numbers, trends and marketing performance.' },
];

export const team: typeof vi.team = [
  { name: 'Nguyen Van A', role: 'Chief Executive Officer', bio: 'Leads strategy and partnerships for Nam Kinh Digital.' },
  { name: 'Tran Thi B', role: 'Chief Technology Officer', bio: 'Leads the Travel Connect platform and system integrations.' },
  { name: 'Le Van C', role: 'Head of Destination Digitization', bio: 'Leads 360° capture, virtual tours, digital maps and multilingual guides.' },
  { name: 'Pham Thi D', role: 'Head of Community', bio: 'Grows the Ke Mien Di San community and its content.' },
];

export const partners = ['Historic sites', 'Museums', 'Craft villages', 'Heritage houses', 'Eco-tourism sites', 'Educational farms', 'Experience attractions', 'Homestays', 'Villas & resorts', 'Restaurants', 'Destination boards'];
