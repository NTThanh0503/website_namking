// =============================================================
//  NỘI DUNG TIẾNG ANH – bản dịch của src/data/site.ts
//  Khi sửa nội dung tiếng Việt ở site.ts, nhớ sửa phần tương ứng ở đây.
//  Thông tin không cần dịch (điện thoại, email, mạng xã hội...) được lấy
//  thẳng từ site.ts nên chỉ cần sửa một nơi.
// =============================================================
import { photos } from './photos';
import * as vi from './site';
import type { Service } from './site';

export const company: typeof vi.company = {
  ...vi.company,
  community: 'Ke Mien Di San',
  positioning: 'A heritage digitization partner working to a standard roadmap',
  positioningLong:
    'Nam Kinh Digital is a heritage digitization partner working to a standard roadmap, helping localities and businesses turn heritage into reliable data and a resource for development.',
  tagline: 'Awakening the value of heritage and brands through technology',
  description:
    'Nam Kinh Digital, the technology brand of Nam Kinh Group, builds solutions to digitize, manage, preserve and promote cultural heritage, craft villages, museums and destinations.',
  address: '158 Chua Lang Street, Lang Ward, Hanoi',
  slogan: 'Digitized to standard – Heritage alive',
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
    slug: 'du-lieu-di-san',
    name: 'Heritage data',
    chip: 'Heritage data',
    title: 'Heritage data',
    short: 'Inventory, digital records and standardized heritage data, stored in a structure, with every original file handed to the owner.',
    intro:
      'Every heritage site or artefact gets a digital record in one consistent set of fields: name, location, ranking, sources, images and stories, with who entered and who verified it. Records live in a structured database that feeds heritage portals, digital maps, 360° tours and other products.',
    icon: 'database',
    art: 'co-so-du-lieu',
    tone: 'jade',
    status: 'live',
    problem:
      'Records of sites and artefacts are often scattered across paper files, one-off photos and the memory of caretakers. Once digitized, they end up in many files and websites, each recorded differently, with no clear current version or source.',
    how: [
      'Survey the site and agree on the register and data structure with the managing body',
      'Gather documents, take photos and record stories on site',
      'Check sources and enter records in the standard fields, naming the reviewer',
      'The owner approves; we store the data, set update permissions and hand over the originals',
    ],
    parts: [
      {
        id: 'kiem-ke-ho-so',
        name: 'Inventory and digital records',
        text: 'A complete heritage register and a digital record for each site or artefact; every fact names its source and reviewer.',
        features: [
          { title: 'A shared heritage register', text: 'The local register of sites, filterable by ranking, type and area.', status: 'live' },
          { title: 'Digital site and artefact records', text: 'Name, location, period, ranking, sources, images and stories, each naming its sources and reviewer.', status: 'live' },
          { title: 'Original archive storage', text: 'Photos, video and document scans kept in full and handed to the owner.', status: 'live' },
        ],
      },
      {
        id: 'kho-du-lieu',
        name: 'Database and connection',
        text: 'Structured data that can be exported at handover, with search, permissions and system links added step by step.',
        features: [
          { title: 'Structured records', text: 'Sites, artefacts, festivals, people, coordinates and media under one consistent structure.', status: 'live' },
          { title: 'Data for tourism', text: 'Destinations, routes and usage information compiled to support planning and promotion.', status: 'custom' },
          { title: 'Standards and governance', text: 'Version history, review workflows and permissions for who may update what.', status: 'dev' },
          { title: 'Links to provincial systems', text: 'Open-format export and API sync following the competent authority’s guidance.', status: 'dev' },
          { title: 'Engagement analytics', text: 'Reports on visits, QR scans and popular content. QR scans are never reported as visitor numbers.', status: 'dev' },
        ],
      },
    ],
    outputs: ['A shared heritage register', 'A digital record for each site or artefact', 'A structured records database', 'Every original file and exportable data at handover'],
    forWho: ['Provincial and city authorities; Departments of Culture, Sports and Tourism', 'Commune and ward authorities; site management boards', 'Museums and archives', 'Clans and businesses with archives or collections to preserve'],
    demo: 'The heritage registers and site records on the Binh Minh and Dai Xuyen commune portals.',
    limits: [
      'Content is published only after sources are checked and the managing body or owner approves it',
      'Ownership, usage rights, backup and data export are agreed in writing before work starts',
      'We never use or commercialize heritage data without permission; any personal data is handled under the rules',
    ],
    proof: 'Heritage registers on the Binh Minh and Dai Xuyen commune portals',
  },
  {
    slug: 'trai-nghiem-so',
    name: 'Digital experiences',
    chip: 'Digital experiences',
    title: 'Digital experiences',
    short: 'Heritage portals, digital maps, QR codes, 360° virtual tours, drone imagery and 3D models that bring heritage closer to residents and visitors.',
    intro:
      'From approved records we build heritage portals, maps, 360° tours and 3D models so residents, students and visitors can explore sites remotely or on the spot. When measured data is needed for research or restoration, that is a digital twin.',
    icon: 'compass',
    art: 'trai-nghiem-360-3d',
    tone: 'lantern',
    status: 'live',
    problem:
      'Many people cannot visit in person, and many shrines and artefacts are not open regularly. Ordinary photos cannot show the space of a whole building, and site information is hard to find on a phone.',
    how: [
      'Survey the site and choose capture points and content to present',
      'Shoot 360° and drone imagery; photograph or scan artefacts for 3D',
      'Build the portal, map and tours, with annotations from approved records',
      'Place QR codes on site and embed content in display screens',
    ],
    parts: [
      {
        id: 'cong-di-san',
        name: 'Heritage portals, maps and QR codes',
        text: 'Every site gets a mobile-friendly page, placed on a digital map and opened from a QR code on the spot.',
        features: [
          { title: 'Heritage site pages', text: 'Every site has its own mobile-friendly page.', status: 'live' },
          { title: 'Digital map', text: 'Sites on a map, filterable by type and ranking, with local boundaries.', status: 'live' },
          { title: 'On-site QR codes', text: 'Scan a code at the site to open its page, with no app to install.', status: 'custom' },
        ],
      },
      {
        id: 'tham-quan-360',
        name: '360° virtual tours and 3D models',
        text: 'Walk through each space remotely, see the site from above and rotate the form of buildings and artefacts.',
        features: [
          { title: '360° photo tours', text: 'Move through each space, from the gate to every hall, with annotated hotspots.', status: 'live' },
          { title: 'Drone imagery', text: 'Aerial views of the site and the village landscape.', status: 'live' },
          { title: '3D models of buildings and artefacts', text: 'Models you can rotate, displayed online with notes.', status: 'custom' },
          { title: 'Multi-channel embedding', text: 'Tours and models placed in site pages, the digital map and display screens.', status: 'live' },
        ],
      },
      {
        id: 'ban-sao-so',
        name: 'Digital twins',
        text: 'Models built from survey measurements and linked to records and condition data for research, management and restoration, made with specialist surveyors.',
        features: [
          { title: 'Models matched to their purpose', text: 'Accuracy agreed by purpose: archiving, research or restoration.', status: 'custom' },
          { title: 'Data layers on the model', text: 'Records, condition and documents attached to each part of the building.', status: 'custom' },
          { title: 'Standards description', text: 'Measurement method, accuracy and data formats documented.', status: 'custom' },
        ],
      },
      {
        id: 'tro-ly-thuyet-minh',
        name: 'Guide assistant (in development)',
        text: 'Q&A and multilingual guides drawn only from approved data, citing sources and reviewed by people. Not yet a finished product.',
        features: [
          { title: 'Q&A assistant', text: 'Answers about sites only from approved sources, saying clearly when the data is not enough.', status: 'dev' },
          { title: 'Multilingual guides', text: 'Text and audio guides from verified content.', status: 'dev' },
          { title: 'Smart search', text: 'Find sites, artefacts and festivals with natural-language questions.', status: 'dev' },
        ],
      },
    ],
    outputs: ['A heritage portal and site pages', 'A digital map and on-site QR codes', 'Annotated 360° tours and drone imagery', '3D models and digital twins (per project)'],
    forWho: ['Commune and ward authorities; site boards and museums', 'Tourist areas, spiritual sites and ancient villages', 'Hotels, resorts and company showrooms', 'Schools, as learning material'],
    demo: '360° tours of Dinh Noi, Dinh Ngoai, Vi Temple, Khe Tang Pagoda and Thuong Thanh Shrine, and the digital map on the Binh Minh portal.',
    limits: [
      '360° tours and 3D models are for presentation, not survey records; digital twins are made with specialist surveyors',
      'Photography in places of worship requires the managing body’s consent',
      'The guide assistant answers only within approved data; AI can be wrong, so everything published is reviewed by people',
    ],
    proof: '360° tours and digital maps on the Binh Minh and Dai Xuyen commune portals',
  },
  {
    slug: 'kinh-te-di-san',
    name: 'Heritage and night-time economy',
    chip: 'Heritage economy',
    title: 'Heritage and night-time economy',
    short: 'Visitor routes, craft-village products, cultural content and products; night-time heritage routes and data developed step by step.',
    intro:
      'Once heritage has data, the next step is bringing residents and visitors to experience it and turning cultural value into products. We retell heritage stories through film, images and visual identity, design visitor routes and connect information on local products and services.',
    icon: 'map',
    art: 'du-lich-di-san',
    tone: 'lagoon',
    status: 'custom',
    problem:
      'Many sites and craft villages sit close together but are not linked into journeys; their stories lack the images, films and products to share them. Visitors do not know where to go, and local products struggle to reach them.',
    how: [
      'Survey heritage resources, local products and services',
      'Choose stories from approved records; design themed routes and experiences',
      'Produce films, images, identity and sample products, stating sources',
      'Review with the managing body; connect local partners where they agree',
    ],
    parts: [
      {
        id: 'noi-dung-van-hoa',
        name: 'Cultural content and products',
        text: 'Heritage stories retold through articles, film, animation and visual identity, separating historical fact, legend and creative work.',
        features: [
          { title: 'Stories and introductions', text: 'Stories of sites, festivals and crafts, written clearly and sourced.', status: 'live' },
          { title: 'Film, animation, guides', text: 'Introductory films, storytelling animation and guides for sites and craft villages.', status: 'custom' },
          { title: 'Visual identity', text: 'Logos, colours and graphic templates for craft villages, destinations and events.', status: 'custom' },
          { title: 'Publications and souvenirs', text: 'Guidebooks, printed maps and souvenirs inspired by local motifs.', status: 'dev' },
        ],
      },
      {
        id: 'tuyen-tham-quan',
        name: 'Visitor routes and experiences',
        text: 'Sites, craft villages and festivals linked into journeys, with destination information, festival calendars and activities.',
        features: [
          { title: 'Destination information', text: 'Destination details, festival calendars and visitor guides.', status: 'live' },
          { title: 'Experience design', text: 'Activities tied to traditional crafts, festivals and local food.', status: 'custom' },
          { title: 'Journey maps', text: 'Themed routes by length of visit, viewable on a phone.', status: 'pilot' },
          { title: 'Local products and services', text: 'Craft products, places to eat and stay around the destination.', status: 'dev' },
        ],
      },
      {
        id: 'kinh-te-dem',
        name: 'Night-time economy (in development)',
        text: 'Night-time heritage routes, maps and data by area and route, for localities with a night-time economy plan. In preparation, not yet a finished product.',
        features: [
          { title: 'Night-time heritage routes', text: 'Evening journeys linked to sites and festivals.', status: 'dev' },
          { title: 'Night-time economy map', text: 'Evening destinations and services mapped by area and route.', status: 'dev' },
          { title: 'Night-time economy data', text: 'Data compiled by area and route for local monitoring.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Sourced stories and introductions', 'Films, animation and guides', 'Visual identity and sample products', 'Visitor routes, destination information and festival calendars'],
    forWho: ['Localities with tourism and night-time economy areas', 'Craft villages, cooperatives and cultural organizations', 'Tourist areas and tour operators', 'Businesses telling a brand story rooted in local culture'],
    demo: 'The heritage handbook, archive films and festival and craft stories on the Binh Minh and Dai Xuyen portals.',
    limits: [
      'Content clearly separates historical fact, legend and creative work',
      'Heritage images and motifs may only be used with the managing body’s consent',
      'We do not replace tour operators in running tours; service information is published only with the provider’s consent',
    ],
  },
];

export const valueChain: typeof vi.valueChain = [
  { icon: 'scan', title: 'Gather and digitize', text: 'Survey, photograph, record and move heritage archives into digital form.', solutions: ['du-lieu-di-san'] },
  { icon: 'database', title: 'Standardize and manage data', text: 'Organize data in one structure, with sources, versions, review workflows and permissions.', solutions: ['du-lieu-di-san'] },
  { icon: 'spark', title: 'Experiences and AI', text: 'Turn approved data into heritage portals, 360° tours, 3D models and guides.', solutions: ['trai-nghiem-so'] },
  { icon: 'film', title: 'Create products', text: 'Retell heritage stories through film, images, publications and cultural products.', solutions: ['kinh-te-di-san'] },
  { icon: 'map', title: 'Promote culture and tourism', text: 'Link heritage to routes, experiences and local products.', solutions: ['kinh-te-di-san'] },
];

export const interestExtras: typeof vi.interestExtras = ['Business and clan packages', 'Digitization self-assessment'];

export const audiences: typeof vi.audiences = [
  { icon: 'temple', title: 'Authorities, communes, site boards and museums', text: 'Need reliable records and data to manage and preserve heritage: a structured database with search, permissions, updates and clean handover.', product: 'Heritage data · Digital experiences' },
  { icon: 'compass', title: 'Tourist areas, ancient villages, destinations, travel businesses', text: 'Need to present destinations and experiences: mobile-friendly, 360°/3D visits, guides and multilingual information.', product: 'Digital experiences · Heritage and night-time economy' },
  { icon: 'leaf', title: 'Craft villages, cooperatives, cultural organizations', text: 'Need stories, images, identity and introductions that link local character to cultural products.', product: 'Heritage and night-time economy' },
  { icon: 'users', title: 'Visitors, students, communities', text: 'Explore, ask and learn: information that is clear, sourced, friendly and easy to reach.', product: 'Digital experiences · Heritage and night-time economy' },
];

export const differences: typeof vi.differences = {
  chain: valueChain.map((v) => v.title),
  items: [
    { vs: 'Unlike a web agency', text: 'A website is only a display. We start from data: sourced records, a consistent structure and review workflows, so content can be reused for maps, 360° tours, AI and publications, and stays up to date after handover.' },
    { vs: 'Unlike a 360° photography studio', text: 'A 360° tour is part of the experience, not the goal. Every annotation in the tour comes from an approved record and links to the site’s map and database.' },
    { vs: 'Unlike a standalone AI product', text: 'AI is only as trustworthy as its data. Our guide assistant is still a direction we are developing, not a product: we prepare an approved knowledge base first, and only then let AI answer within it.' },
  ],
};

export const stats: typeof vi.stats = [
  { value: 140, suffix: '+', label: 'Sites in digital registers' },
  { value: 28, label: 'National-level sites' },
  { value: 5, suffix: '+', label: '360° tours delivered' },
  { text: 'Nationwide', label: 'Service area' },
];

export const comingSoon = 'Coming soon';

export const caseStudies: typeof vi.caseStudies = [
  {
    slug: 'binh-minh',
    name: 'Binh Minh Heritage',
    tagline: 'Commune digital heritage portal',
    location: 'Binh Minh commune, Hanoi',
    status: 'Launched',
    live: true,
    url: 'https://disanbinhminh.com/',
    summary: 'The commune’s heritage register, digitized: a sourced profile for every site, a digital map with the commune boundary, 360° tours, and records of intangible heritage such as the Binh Da festival and Cu Da soy-sauce making.',
    stats: [
      { value: '72', label: 'listed heritage sites' },
      { value: '14', label: 'national-level sites' },
      { value: '360°', label: 'virtual 360° visits, drone footage' },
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
    tagline: 'Commune digital heritage portal',
    location: 'Dai Xuyen commune, Hanoi',
    status: 'Coming soon',
    live: false,
    url: '',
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

export const testimonials: typeof vi.testimonials = [
  { quote: 'Heritage records that are sourced, structured, kept current, with every original file handed over to the owner.', name: 'For authorities', role: 'Reliable heritage data' },
  { quote: 'Present your destination with real imagery, 360° visits and information that works on a phone.', name: 'For destinations', role: 'Experiences built on real data' },
  { quote: 'Tell your craft village’s story through images, identity and products with character.', name: 'For craft villages and cultural groups', role: 'Identity into content and products' },
  { quote: 'Explore heritage that is clear, sourced and available in several languages.', name: 'For communities', role: 'Bringing heritage closer to everyone' },
];

export const faqs: typeof vi.faqs = [
  { q: 'How is Nam Kinh Digital different from a web agency or a 360° studio?', a: 'We start from heritage data: sourced records, a consistent structure and review workflows. Websites, 360° tours, maps and AI all draw on that same data and stay up to date after handover.' },
  { q: 'What is the difference between a 360° tour, a 3D model and a digital twin?', a: 'A 360° tour lets you visit a space remotely. A 3D model shows the form of a building or artefact. A digital twin is built to measured requirements, with a data structure and standards for research and management.' },
  { q: 'Who owns heritage data after digitization?', a: 'Ownership, usage rights, backup and export are agreed in writing with the managing body before work starts. We never use or commercialize heritage data without permission.' },
  { q: 'Can the AI assistant get things wrong?', a: 'Yes. That is why it only answers within approved sources, cites them where possible, says so when data is missing, and every demo has a named reviewer. AI features are currently in development.' },
  { q: 'Can we start with just one part?', a: 'Yes. Each of the three solution groups can be deployed on its own. Many organizations start with an inventory and digital records, then extend to digital experiences and the heritage economy.' },
  { q: 'What is Ke Mien Di San?', a: 'Ke Mien Di San (Heritage Stories) is our community content channel, run by Nam Kinh Digital, presenting heritage sites, craft villages and local stories.' },
];

export const values: typeof vi.values = [
  { title: 'Authentic', text: 'We use real heritage archives and imagery, with correct sources, and only present what we have actually delivered. 360° and drone imagery is shot on location, so visitors find exactly what they saw online.' },
  { title: 'Respect for culture', text: 'Technology serves heritage and never overshadows it. Content separates historical fact, legend and creative work, and nothing is published until sources are checked and the managing body or owner has approved it.' },
  { title: 'Transparent data', text: 'We only use data whose source and usage rights are clear. Ownership, backup and export are agreed with the managing body, and each organization’s data is access-controlled separately.' },
];

export const milestones: typeof vi.milestones = [
  { year: 2026, text: 'Launched the Binh Minh commune heritage portal and built the Dai Xuyen portal (coming soon) in Hanoi, bringing more than 140 heritage sites into digital registers along with village festivals and crafts.' },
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

// Content from the 12/2026 change request (Part D), placed on inner pages (see site.ts)
export const roadmap: typeof vi.roadmap = [
  { title: 'Inventory and data standardization', text: 'A complete heritage register, digital records in a standard field set, original materials stored safely.', solutions: ['du-lieu-di-san'] },
  { title: 'Digitization and experiences', text: 'Heritage portal, digital map, on-site QR codes, multilingual commentary, 360° imagery, 3D models.', solutions: ['trai-nghiem-so'] },
  { title: 'Digital platform and interoperability', text: 'Data repository, access control, updates; connection to provincial and city systems via API.', solutions: ['du-lieu-di-san'] },
  { title: 'Creating value', text: 'Visitor routes, cultural products, craft villages, digital content, events; links with businesses.', solutions: ['kinh-te-di-san'] },
  { title: 'Governance and operation', text: 'Regular updates, site condition monitoring, reporting, staff training.', solutions: [] },
];

export const packages: typeof vi.packages = [
  { title: 'Digital destination', text: '360° tour, map, commentary, QR codes and short content for tourist and spiritual areas.', icon: 'pin' },
  { title: 'Digital family register', text: 'Digitized family registers, royal decrees and steles; an online family tree for clans.', icon: 'database' },
  { title: 'Digital brand museum', text: 'Company history, archives and anniversary films on one digital showcase.', icon: 'film' },
  { title: 'Digital artefact catalogue', text: 'Photography, descriptions and 3D models of artefacts for private museums and collectors.', icon: 'cube' },
];

export const customerGroups: typeof vi.customerGroups = [
  { title: 'Public bodies and public service units', items: ['Provincial and city People’s Committees; Departments of Culture, Sports and Tourism', 'Commune and ward People’s Committees', 'Public heritage site boards and museums', 'Schools and research institutes'], need: 'Standard data, connected systems, making the most of heritage.' },
  { title: 'Businesses and communities', items: ['Tourist, spiritual and resort areas', 'Businesses with a long brand history', 'Families, clans and ancestral halls', 'Private museums and collectors; craft villages and cooperatives'], need: 'Attracting visitors, telling brand stories, preserving family and clan records.' },
];

export const dataStandards: typeof vi.dataStandards = {
  items: [
    { title: 'Identification', text: 'Each heritage item has its own code, matched to the code used by the managing authority.' },
    { title: 'Provenance', text: 'Every piece of information names its source, who entered it and who verified it.' },
    { title: 'Technical standards', text: 'Image formats, coordinates and metadata follow the guidance of the competent authority.' },
    { title: 'Search', text: 'Look up by name, type, ranking level and location.' },
    { title: 'Connection', text: 'Open-format export, API sync with provincial, city and national systems.' },
    { title: 'Reuse', text: 'Usable for management, education, tourism and creative products.' },
  ],
  promise: ['Data belongs to its owner', 'Servers located in Vietnam', 'All original files and admin accounts handed over'],
};
