// =============================================================
//  NỘI DUNG TIẾNG ANH – bản dịch của src/data/site.ts
//  Khi sửa nội dung tiếng Việt ở site.ts, nhớ sửa phần tương ứng ở đây.
//  Thông tin không cần dịch (điện thoại, email, mạng xã hội...) được lấy
//  thẳng từ site.ts nên chỉ cần sửa một nơi.
// =============================================================
import { photos } from './photos';
import * as vi from './site';
import type { Service, Project, Status } from './site';

export const company: typeof vi.company = {
  ...vi.company,
  community: 'Ke Mien Di San',
  positioning: 'The technology platform for developing heritage value',
  tagline: 'Awakening the value of heritage and brands through technology',
  description:
    'Nam Kinh Digital, the technology brand of NAM KINH GROUP, builds solutions to digitize, manage, preserve and promote cultural heritage, craft villages, museums and destinations.',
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

export const statusLabels: Record<Status, string> = {
  live: 'Deployed',
  pilot: 'Pilot',
  dev: 'In development',
  custom: 'On request',
};

export const services: Service[] = [
  {
    slug: 'so-hoa-di-san',
    name: 'Heritage digitization',
    title: 'Heritage digitization',
    short: 'Move archives, information, images and site records into digital form.',
    intro:
      'Every heritage site or artefact gets an organized digital record: its name, location, sources, images, video, stories and related information. The record is used to manage files, introduce the site to the public and serve as the base for our data, experience and AI solutions.',
    icon: 'scan',
    tone: 'lagoon',
    status: 'live',
    problem:
      'Heritage records are often scattered across paper files, one-off photos and the memory of caretakers. They are hard to look up, easily lost and rarely reach residents, students or visitors.',
    how: [
      'Survey the site and agree on the scope of records and who approves content',
      'Gather documents, take photos and video, record stories on site',
      'Check sources, edit and turn everything into digital records',
      'Publish site pages and a digital map, and place QR codes on site',
    ],
    features: [
      { title: 'Digital site and artefact records', text: 'Name, location, period, heritage ranking, sources, images and stories; each record names its sources and its reviewer.', status: 'live' },
      { title: 'Heritage site pages', text: 'Every site has its own mobile-friendly page for residents, students and visitors to explore.', status: 'live' },
      { title: 'Digital map', text: 'Sites on a map, filterable by type and ranking, with local boundaries.', status: 'live' },
      { title: 'On-site QR codes', text: 'Scan a code at the site to open its page, with no app to install.', status: 'custom' },
    ],
    outputs: ['A digital record for each site or artefact', 'Heritage site pages', 'A digital map', 'QR codes placed on site'],
    forWho: ['Commune and ward authorities; site management boards', 'Museums and cultural organizations', 'Craft villages and tourist areas with heritage sites'],
    demo: 'Site records and digital maps on the Binh Minh and Dai Xuyen commune heritage portals.',
    limits: [
      'Content is published only after sources are checked and the managing body approves it',
      'Materials supplied by the managing body remain its property',
      'Precise measurement for research or restoration belongs to the Digital twin solution',
    ],
    proof: 'Delivered: digital heritage portals for Binh Minh and Dai Xuyen communes',
  },
  {
    slug: 'co-so-du-lieu',
    name: 'Heritage database',
    title: 'Heritage database and data management',
    short: 'Standardize, store, control access to, search, link, update and analyse heritage data.',
    intro:
      'Data is valuable when it is organized, usable, kept up to date and controlled over time. This is a solution in its own right, not a photography or website service: we build structured databases of sites, artefacts, festivals, people and documents, with review workflows and update permissions.',
    icon: 'database',
    tone: 'jade',
    status: 'dev',
    problem:
      'After digitization, data often sits in many files and websites, each recorded differently. Nobody knows which version is current, who may edit it or where it came from, so it is hard to reuse, hard to hand over and not reliable enough to support AI.',
    how: [
      'Define the data structure and shared categories with the managing body',
      'Import and standardize records, tagging their origin and version',
      'Set up review workflows and update permissions',
      'Open up search, data linking and engagement reports',
    ],
    features: [
      { title: 'Structured records', text: 'Sites, artefacts, festivals, people, documents, coordinates and media gathered under one consistent structure.', status: 'live' },
      { title: 'Standards and governance', text: 'Shared categories, provenance, version history, review workflows and permissions for who may update what.', status: 'dev' },
      { title: 'Search and linking', text: 'Search by place, period and theme; link data across sites where the managing body allows it.', status: 'dev' },
      { title: 'Engagement analytics', text: 'Reports on visits, QR scans, languages and popular content. QR scans are never reported as actual visitor numbers.', status: 'dev' },
      { title: 'Data for tourism', text: 'Destinations, routes, products and usage information compiled to support planning and promotion.', status: 'custom' },
      { title: 'Knowledge base for AI', text: 'Classified, approved data that serves as the source for Q&A, search and guides.', status: 'dev' },
    ],
    outputs: ['A data structure and shared categories', 'An admin screen with access control', 'Review and update workflows', 'Sample engagement reports', 'Data that can be exported at handover'],
    forWho: ['Culture and tourism authorities', 'Commune and ward authorities; site management boards', 'Museums and archives'],
    demo: 'The structured heritage registers on the Binh Minh and Dai Xuyen portals. A database diagram, admin screens and sample reports are being prepared for presentation.',
    limits: [
      'Ownership, usage rights, backup and data export are agreed in writing before work starts',
      'We never use or commercialize heritage data managed by another body without permission',
      'Any personal data is handled under personal data protection rules',
    ],
  },
  {
    slug: 'trai-nghiem-360-3d',
    name: '360° and 3D experiences',
    title: '360° virtual tours and 3D models',
    short: 'Show spaces through 360° imagery; model the geometry of buildings and artefacts.',
    intro:
      '360° imagery lets people visit a heritage site remotely, as if standing there. 3D models show the form of a building or artefact from every angle. Both serve presentation and learning; when measured data is needed for research or management, that is our Digital twin solution.',
    icon: 'compass',
    tone: 'lantern',
    status: 'live',
    problem:
      'Many people cannot visit in person, and many shrines and artefacts are not open regularly. Ordinary photos cannot show the space and layout of a whole building.',
    how: [
      'Survey the site and choose capture points and details to annotate',
      'Shoot 360° and drone imagery; photograph or scan artefacts for 3D',
      'Build the tour with annotations drawn from approved records',
      'Embed it in site pages, the digital map and on-site displays',
    ],
    features: [
      { title: '360° photo tours', text: 'Move through each space, from the gate to every hall, with annotated hotspots.', status: 'live' },
      { title: 'Drone imagery', text: 'Aerial views of the site and the surrounding village landscape.', status: 'live' },
      { title: '3D models of buildings and artefacts', text: 'Models you can rotate and view from any angle, displayed online with notes.', status: 'custom' },
      { title: 'Multi-channel embedding', text: 'Tours and models placed in site pages, the digital map and on-site display screens.', status: 'live' },
    ],
    outputs: ['Annotated 360° tours', 'Drone imagery', 'Annotated 3D models (on request)'],
    forWho: ['Site management boards and museums', 'Tourist areas, ancient villages and destinations', 'Schools, as learning material'],
    demo: '360° tours of Dinh Noi, Dinh Ngoai, Vi Temple, Khe Tang Pagoda and Thuong Thanh Shrine on the Binh Minh heritage portal.',
    limits: [
      '360° tours and 3D models are for presentation, not a substitute for survey records',
      'A virtual tour is not a digital twin',
      'Photography in places of worship requires the managing body’s consent',
    ],
    proof: 'Delivered: 360° tours on the Binh Minh and Dai Xuyen commune heritage portals',
  },
  {
    slug: 'ban-sao-so',
    name: 'Digital twins',
    title: 'Digital twins of buildings and artefacts',
    short: 'Measured digital models linked to records and data for research and management.',
    intro:
      'A digital twin differs from a 360° tour or a presentation 3D model: it is built to measured requirements, with a data structure and standards matched to its purpose, and linked to the site’s records to support research, management and restoration.',
    icon: 'cube',
    tone: 'lagoon',
    status: 'custom',
    problem:
      'For restoration, research or monitoring deterioration, managing bodies need reliable dimensions and condition data that last and can be compared over time.',
    how: [
      'Agree on the intended use and the accuracy required',
      'Measure and scan the current state of the building or artefact',
      'Build the model and attach data layers: records, condition, archives',
      'Hand over the model, the data and a description of the standards used',
    ],
    features: [
      { title: 'Models built to measured requirements', text: 'Accuracy agreed according to purpose: archiving, research or restoration.', status: 'custom' },
      { title: 'Data layers on the model', text: 'Records, condition, historical documents and notes attached to each part of the building.', status: 'custom' },
      { title: 'Standards description', text: 'Measurement method, accuracy and data formats documented for future reuse.', status: 'custom' },
    ],
    outputs: ['A digital model with data layers', 'A description of standards and methods', 'Data in long-term archival formats'],
    forWho: ['Heritage management authorities', 'Research and restoration units', 'Museums'],
    demo: 'No digital twin project has been published yet. A sample model and standards description will be added when ready.',
    limits: [
      'Delivered project by project; scope and accuracy are agreed up front',
      'Specialist measurement may be carried out with expert partners',
      'A presentation model is never called a digital twin',
    ],
  },
  {
    slug: 'tri-tue-nhan-tao',
    name: 'Artificial intelligence',
    title: 'AI integration',
    short: 'Q&A from sources, smart search, multilingual guides and editorial support.',
    intro:
      'Artificial intelligence (AI) is a layer on top of approved heritage data, not a standalone product that must be deployed straight away. Once the data is reliable, AI helps people ask questions, search and listen to guides in their own language, and helps editors work faster.',
    icon: 'spark',
    tone: 'jade',
    status: 'dev',
    problem:
      'People want to ask a question and get an answer rather than read a whole file. But AI answering from unverified sources can distort history, which is unacceptable for heritage.',
    how: [
      'Prepare a knowledge base from approved data',
      'Define the data scope and a list of test questions',
      'Test missing-source cases and out-of-scope questions too',
      'A named reviewer signs off before anything opens to users',
    ],
    features: [
      { title: 'Q&A assistant', text: 'Answers questions about sites from approved sources, cites them where possible and says so when the data is not enough.', status: 'dev' },
      { title: 'Multilingual guides', text: 'Text and audio guides generated from verified content; important translations are checked by people.', status: 'dev' },
      { title: 'Smart search', text: 'Find sites, artefacts, people and festivals with natural-language questions.', status: 'dev' },
      { title: 'Content production support', text: 'Drafts of stories, scripts and introductions for staff to edit and approve.', status: 'dev' },
    ],
    outputs: ['A knowledge base and data scope', 'A test question set', 'A reviewed demo', 'Multilingual guides checked by people'],
    forWho: ['Site management boards and museums', 'Destinations welcoming international visitors', 'Cultural content editorial teams'],
    demo: 'The preview below shows how the assistant answers: only from approved records, always citing sources, and saying clearly when the records have no answer. A working demo is being prepared with a test question list and a named reviewer.',
    limits: [
      'AI only answers within approved data',
      'AI can be wrong; everything published is reviewed by people',
      'This is a capability in development, not a finished one',
    ],
  },
  {
    slug: 'noi-dung-van-hoa',
    name: 'Cultural content & products',
    title: 'Cultural content and product creation',
    short: 'Films, animation, guides, visual identities, publications and souvenirs rooted in local identity.',
    intro:
      'From digitized archives we retell heritage stories through images, film, guides and cultural products with a local identity. Every piece states clearly what is historical fact, what is legend and what is creative interpretation.',
    icon: 'film',
    tone: 'lantern',
    status: 'custom',
    problem:
      'Craft villages and heritage sites have great stories but lack images, video and products to share them. Home-made content is often inconsistent and mixes history with legend.',
    how: [
      'Choose stories from approved records and archives',
      'Write scripts and design, stating sources and the nature of the content',
      'Produce images, film, publications or sample products',
      'Review with the managing body before release',
    ],
    features: [
      { title: 'Stories and introductions', text: 'Stories of sites, festivals and traditional crafts, written clearly and sourced.', status: 'live' },
      { title: 'Film, animation, guides', text: 'Introductory films, storytelling animation and guides for sites and craft villages.', status: 'custom' },
      { title: 'Visual identity', text: 'Logos, colours and graphic templates for craft villages, destinations and cultural events.', status: 'custom' },
      { title: 'Publications and souvenirs', text: 'Guidebooks, printed maps and souvenirs inspired by local motifs and stories.', status: 'dev' },
    ],
    outputs: ['Sourced stories and introductions', 'Video, animation and guides', 'Visual identity, publications, sample products'],
    forWho: ['Craft villages and cooperatives', 'Cultural organizations and site management boards', 'Destinations and tourist areas'],
    demo: 'Festival and craft stories on the Binh Minh portal (Binh Da festival, Cu Da soy-sauce making) and the Dai Xuyen portal (Phuc Lam trong quan singing).',
    limits: [
      'Content clearly separates historical fact, legend and creative work',
      'Using heritage images and motifs requires the managing body’s consent',
      'Cultural products under research are labelled as direction or pilot',
    ],
  },
  {
    slug: 'du-lich-di-san',
    name: 'Heritage tourism & economy',
    title: 'Heritage tourism and economy',
    short: 'Design experiences and routes, and connect local information, products and services.',
    intro:
      'Once heritage is digitized and its data organized, the next step is helping residents and visitors come and experience it. We design routes and journey maps and connect information on local products and services, so cultural value reaches the community.',
    icon: 'map',
    tone: 'lagoon',
    status: 'custom',
    problem:
      'Many heritage sites and craft villages sit close together but are not linked into journeys. Visitors do not know where to go or what to see, and local products and services struggle to reach them.',
    how: [
      'Survey heritage resources, local products and services',
      'Design themed routes and experiences',
      'Build journey maps and destination information',
      'Connect information with local partners where they agree',
    ],
    features: [
      { title: 'Journey maps', text: 'Themed routes by length of visit, viewable on a phone.', status: 'pilot' },
      { title: 'Destination information', text: 'Destination details, festival calendars and visitor guides.', status: 'live' },
      { title: 'Experience design', text: 'Activities tied to traditional crafts, festivals and local food.', status: 'custom' },
      { title: 'Local products and services', text: 'Craft products, places to eat and stay, and services around the destination.', status: 'dev' },
    ],
    outputs: ['Journey maps', 'Experience diagrams', 'Destination information and festival calendars'],
    forWho: ['Tourist areas, ancient villages and destinations', 'Tour operators', 'Communes and wards with tourism potential'],
    demo: 'The village festival calendar and cultural-spiritual journey on the Dai Xuyen heritage portal (in final build).',
    limits: [
      'We do not replace tour operators in running tours',
      'Local service information is published only with the provider’s consent',
      'Models under research are labelled as direction or pilot',
    ],
  },
];

export const valueChain: typeof vi.valueChain = [
  { icon: 'scan', title: 'Gather and digitize', text: 'Survey, photograph, record and move heritage archives into digital form.', solutions: ['so-hoa-di-san', 'trai-nghiem-360-3d'] },
  { icon: 'database', title: 'Standardize and manage data', text: 'Organize data in one structure, with sources, versions, review workflows and permissions.', solutions: ['co-so-du-lieu', 'ban-sao-so'] },
  { icon: 'spark', title: 'Experiences and AI', text: 'Turn approved data into 360° tours, 3D models, Q&A and multilingual guides.', solutions: ['trai-nghiem-360-3d', 'tri-tue-nhan-tao'] },
  { icon: 'film', title: 'Create products', text: 'Retell heritage stories through film, images, publications and cultural products.', solutions: ['noi-dung-van-hoa'] },
  { icon: 'map', title: 'Promote culture and tourism', text: 'Link heritage to routes, experiences and local products.', solutions: ['du-lich-di-san'] },
];

export const audiences: typeof vi.audiences = [
  { icon: 'temple', title: 'Authorities, communes, site boards and museums', text: 'Need reliable records and data to manage and preserve heritage: a structured database with search, permissions, updates and clean handover.', product: 'Digitization · Database · Digital twins' },
  { icon: 'compass', title: 'Tourist areas, ancient villages, destinations, travel businesses', text: 'Need to present destinations and experiences: mobile-friendly, 360°/3D visits, guides and multilingual information.', product: '360°/3D · AI · Heritage tourism' },
  { icon: 'leaf', title: 'Craft villages, cooperatives, cultural organizations', text: 'Need stories, images, identity and introductions that link local character to cultural products.', product: 'Cultural content & products' },
  { icon: 'users', title: 'Visitors, students, communities', text: 'Explore, ask and learn: information that is clear, sourced, friendly and easy to reach.', product: 'End users' },
];

export const differences: typeof vi.differences = {
  chain: valueChain.map((v) => v.title),
  items: [
    { vs: 'Unlike a web agency', text: 'A website is only a display. We start from data: sourced records, a consistent structure and review workflows, so content can be reused for maps, 360° tours, AI and publications, and stays up to date after handover.' },
    { vs: 'Unlike a 360° photography studio', text: 'A 360° tour is part of the experience, not the goal. Every annotation in the tour comes from an approved record and links to the site’s map and database.' },
    { vs: 'Unlike a standalone AI product', text: 'AI is only as trustworthy as its data. We prepare an approved knowledge base first; AI answers within it, cites sources and says so when the data is not enough.' },
  ],
};

export const stats: typeof vi.stats = [
  { value: 146, suffix: '', label: 'Sites in digital registers' },
  { value: 28, suffix: '', label: 'National-ranked sites' },
  { value: 2, suffix: '', label: 'Commune heritage portals' },
  { value: 5, suffix: '+', label: '360° tours published' },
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
    screens: [
      { src: '/images/san-pham/binh-minh-trang-chu.webp', alt: 'The Binh Minh heritage portal home page: drone video and site figures' },
      { src: '/images/san-pham/binh-minh-ban-do.webp', alt: 'The digital map of 72 sites in Binh Minh commune with boundary and filters' },
    ],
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
    screens: [
      { src: '/images/san-pham/dai-xuyen-danh-muc.webp', alt: 'The Dai Xuyen register of 74 sites, searchable and filterable by rank, type and village' },
      { src: '/images/san-pham/dai-xuyen-tour-360.webp', alt: 'The Co Che 360° tour: guided route or free exploration' },
      { src: '/images/san-pham/dai-xuyen-trang-chu.webp', alt: 'The Dai Xuyen heritage portal home page' },
    ],
  },
];

export const projects: Project[] = [
  { slug: 'di-tich-360', title: 'Virtual tour & guide for a heritage site', client: 'Pilot model – Historic site', location: 'Hanoi', category: 'trai-nghiem-360-3d', year: 2027, summary: 'A 360° tour annotated from approved records and linked to the site’s digital map.', result: 'Goal: visit the site’s spaces remotely', image: photos.projHeritage.src },
  { slug: 'csdl-di-tich-xa', title: 'Commune heritage database', client: 'Pilot model – Commune authority', location: 'Hanoi', category: 'co-so-du-lieu', year: 2027, summary: 'Site, festival, people and coordinate records in one database with review workflows and update permissions.', result: 'Goal: data managed and kept current over time', image: photos.audAuthority.src },
  { slug: 'lang-nghe-cau-chuyen', title: 'Telling a craft village’s story', client: 'Pilot model – Pottery village', location: 'Bat Trang', category: 'noi-dung-van-hoa', year: 2027, summary: 'Records of the craft, its artisans and pottery process, an introductory video and a visual identity.', result: 'Goal: preserve and share the village’s identity', image: photos.projCraft.src },
  { slug: 'bao-tang-ai', title: 'Museum artefact Q&A', client: 'Pilot model – Museum', location: 'Hue', category: 'tri-tue-nhan-tao', year: 2027, summary: 'A Q&A assistant and multilingual guides based on artefact records approved by the museum.', result: 'Goal: sourced answers, reviewed by people', image: photos.projMuseum.src },
  { slug: 'hanh-trinh-di-san', title: 'Heritage experience journey', client: 'Pilot model – Tourist area', location: 'Ninh Binh', category: 'du-lich-di-san', year: 2028, summary: 'A themed journey map, stops with QR codes and information on local products.', result: 'Goal: link the destination to local experiences', image: photos.projEco.src },
  { slug: 'so-hoa-ho-so-tinh', title: 'Digitizing local heritage records', client: 'Pilot model – Culture authority', location: 'Provincial', category: 'so-hoa-di-san', year: 2028, summary: 'Digital records of local heritage sites, site pages and a shared digital map.', result: 'Goal: centralized, searchable site records', image: photos.projMap.src },
];

export const testimonials: typeof vi.testimonials = [
  { quote: 'Heritage records that are sourced, structured, kept current and ready to hand over.', name: 'For authorities', role: 'Reliable heritage data' },
  { quote: 'Present your destination with real imagery, 360° visits and information that works on a phone.', name: 'For destinations', role: 'Experiences built on real data' },
  { quote: 'Tell your craft village’s story through images, identity and products with character.', name: 'For craft villages and cultural groups', role: 'Identity into content and products' },
  { quote: 'Explore heritage that is clear, sourced and in your own language.', name: 'For communities', role: 'Bringing heritage closer to everyone' },
];

export const faqs: typeof vi.faqs = [
  { q: 'How is Nam Kinh Digital different from a web agency or a 360° studio?', a: 'We start from heritage data: sourced records, a consistent structure and review workflows. Websites, 360° tours, maps and AI all draw on that same data and stay up to date after handover.' },
  { q: 'What is the difference between a 360° tour, a 3D model and a digital twin?', a: 'A 360° tour lets you visit a space remotely. A 3D model shows the form of a building or artefact. A digital twin is built to measured requirements, with a data structure and standards for research and management.' },
  { q: 'Who owns heritage data after digitization?', a: 'Ownership, usage rights, backup and export are agreed in writing with the managing body before work starts. We never use or commercialize heritage data without permission.' },
  { q: 'Can the AI assistant get things wrong?', a: 'Yes. That is why it only answers within approved sources, cites them where possible, says so when data is missing, and every demo has a named reviewer. AI features are currently in development.' },
  { q: 'Can we start with just one part?', a: 'Yes. Each solution group works on its own. Many organizations start by digitizing site records, then extend to a database, 360° experiences or AI.' },
  { q: 'What is Ke Mien Di San?', a: 'A community run by Nam Kinh Digital for exploring heritage sites, craft villages and local stories.' },
];

export const values: typeof vi.values = [
  { title: 'Authentic', text: 'We use real heritage archives and imagery, with correct sources and an accurate deployment status. 360° and drone imagery is shot on location, so visitors find exactly what they saw online.' },
  { title: 'Respect for culture', text: 'Technology serves heritage and never overshadows it. Content separates historical fact, legend and creative work, and every article has a reviewer.' },
  { title: 'Transparent data', text: 'We only use data whose source and usage rights are clear. Ownership, backup and export are agreed with the managing body, and each organization’s data is access-controlled separately.' },
];

export const milestones: typeof vi.milestones = [
  { year: 2026, text: 'Launched the digital heritage portals for Binh Minh and Dai Xuyen communes in Hanoi, digitizing more than 140 heritage sites along with village festivals and crafts. These first sites prove the commune-level heritage digitization model.' },
  { year: 2027, text: 'Complete the heritage database with review and update workflows run together with managing bodies. Extend the portal model to more communes and destinations, and pilot a Q&A assistant on approved data.' },
  { year: 2028, text: 'Direction: extend to museums, craft villages and tourist areas with 360°/3D experiences, multilingual guides, cultural content and products.' },
  { year: 2029, text: 'Direction: link data across destinations where permitted, and support route design and the local heritage economy.' },
];

export const team: typeof vi.team = [
  { name: 'Nguyen Van A', role: 'Chief Executive Officer', bio: 'Leads strategy and partnerships for Nam Kinh Digital.' },
  { name: 'Tran Thi B', role: 'Chief Technology Officer', bio: 'Leads the heritage data platform and system integrations.' },
  { name: 'Le Van C', role: 'Head of Heritage Digitization', bio: 'Leads record digitization, 360° and drone capture, and digital maps.' },
  { name: 'Pham Thi D', role: 'Head of Content', bio: 'Leads cultural content editing and the Ke Mien Di San community.' },
];

export const partners = ['Historic sites', 'Communal houses, temples, pagodas', 'Museums', 'Craft villages', 'Ancient villages', 'Traditional festivals', 'Cooperatives', 'Cultural organizations', 'Tourist areas', 'Commune authorities', 'Site management boards'];
