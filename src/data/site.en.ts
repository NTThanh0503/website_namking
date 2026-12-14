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
  positioning: 'Technology for Heritage & Cultural Industries',
  positioningLong:
    'Nam Kinh Digital is the technology brand of Nam Kinh Group, applying digital technology, AI and spatial data to heritage, cultural industries and tourism.',
  tagline: 'Technology for Heritage & Cultural Industries',
  description:
    'Nam Kinh Digital, the technology brand of Nam Kinh Group, develops and applies digital technology, spatial data and smart management platforms for heritage, cultural industries and tourism.',
  address: '158 Chua Lang Street, Lang Ward, Hanoi',
  slogan: 'Digitize once – Create value many times',
  hours: 'Mon – Sat, 8:30 AM – 5:30 PM',
  mapEmbed: vi.company.mapEmbed.replaceAll('!1svi!2s', '!1sen!2s'), // bản đồ hiển thị tiếng Anh
};

export const serviceTopics: typeof vi.serviceTopics = [
  {
    slug: 'diem-den-so', name: 'Nam Kinh Digital Destination', short: 'Digital Destination', desc: 'Destination digitization: 360°, virtual tours, maps',
    lead: 'Digital Destination gives a heritage site, museum, craft village or tourist area its own “digital version” online. We shoot 360° imagery and build virtual tours, digital maps and an introduction site, with audio guides in several languages. Visitors can preview the place on a phone or computer while planning; on site, they scan a QR code to hear the guide and find their way. The site’s managers gain an always-open channel to present the destination, even to visitors far away.',
    items: ['360° photography', 'Virtual tours', 'Destination website', 'Digital map', 'Digitized information and records', 'Multilingual audio guides', 'On-site QR/NFC', 'Images, video and audio integration', '3D models on request'],
    fit: ['Heritage sites', 'Museums', 'Craft villages', 'Tourist areas', 'Local authorities'],
    solutions: ['du-lieu-di-san', 'trai-nghiem-so'],
  },
  {
    slug: 'ket-noi-du-lich', name: 'Nam Kinh Travel Connect', short: 'Travel Connect', desc: 'Online showcase, bookings and ticketing',
    lead: 'Travel Connect lets a destination present and sell its experiences online, like a ticket counter that never closes. Visitors browse photos, videos, prices and schedules, send a booking and receive a confirmation with experience instructions. Owners manage services, prices, schedules, capacity and orders from one account, and can connect the booking software or POS they already use.',
    items: ['Destination page with images, video and 360°', 'Experience catalogue, prices and schedules', 'Bookings, confirmations and visit instructions', 'Payment through a suitable payment provider', 'Manage services, prices, schedules and capacity', 'Receive, confirm orders and check visitors in', 'Integration with existing booking and POS software'],
    fit: ['Craft village workshops', 'Eco-tourism areas, educational farms', 'Leisure parks, old houses open to visitors', 'Homestays, small hotels, restaurants serving visitors'],
    note: 'First version in development.', tag: 'In development',
    solutions: ['kinh-te-di-san'],
  },
  {
    slug: 'trai-nghiem-thong-minh', name: 'Smart travel experiences', short: 'Smart experiences', desc: 'AI assistant, interactive guides, AR/VR',
    lead: 'For destinations that already have basic digital tools and want visits to be richer and more engaging. Visitors can ask an AI assistant about history or directions, follow interactive audio guides, explore spaces in AR/VR, advanced 360° tours or 3D models, and play discovery games along the route. Each destination picks the items that suit its visitor numbers and goals.',
    items: ['AI travel assistant', 'Interactive audio guides', 'AR/VR', 'Advanced 360° tours', 'Destination discovery games', 'QR/NFC interactions', 'Smart itinerary maps', '3D models', 'Digital twins where suitable operating data exists'],
    fit: ['Large tourist areas', 'Museums', 'High-traffic heritage sites', 'Tourism, culture and retail complexes'],
    note: 'In-depth 3D work may be delivered with technology partners.',
    solutions: ['trai-nghiem-so'],
  },
  {
    slug: 'quan-tri-bao-cao', name: 'Management, reporting & data', short: 'Management & data', desc: 'Dashboards, reports, tourism data',
    lead: 'Instead of tracking things across scattered notebooks and spreadsheets, all content, services, orders and visits come together in one management system. Dashboards show how operations are going; reports on traffic, orders, revenue and management statistics are available when needed, without manual compiling. Organizations with several sites can set access by person and by location. In the long run, a destination data warehouse and trend analysis support data-driven decisions.',
    items: ['Content and digital asset management', 'Activity dashboards', 'Traffic and engagement reports', 'Orders, revenue and sales performance reports', 'Statistics and reports for management bodies', 'User roles, multi-site management', 'Destination data warehouse, tourism maps', 'Market, service distribution and booking trend analysis', 'Data exchange and APIs for partners'],
    fit: ['Heritage site and visitor area management boards', 'Tourism authorities, local governments', 'Destination owners and tourism businesses', 'Tour operators, tourism investors'],
    note: 'Data products and market analysis are a long-term direction. Only data with a legal basis and usage rights is used.',
    solutions: ['du-lieu-di-san', 'kinh-te-di-san'],
  },
  {
    slug: 'ke-mien-di-san', name: 'Ke Mien Di San', short: 'Ke Mien Di San', desc: 'Community platform for heritage discovery',
    lead: 'Ke Mien Di San is a community brand developed by Nam Kinh Digital, where people explore and retell the heritage of their home regions together. Users find places on the map, view 360° imagery and read cultural stories; anyone with photos, records or new information can contribute. Destinations reach more people, and valuable records are kept with a clear source. Awakening heritage through technology.',
    itemsTitle: 'Features',
    items: ['Discover places', '360° photos and maps', 'Cultural stories', 'Contribute photos and records', 'Add or correct place information', 'Vote on content, credit contributors'],
    fit: ['Residents and visitors', 'People who love culture and heritage', 'Destinations that want wider reach'],
    note: 'Community material is reviewed by Nam Kinh Digital, with usage rights managed before publication.',
    solutions: [],
  },
  {
    slug: 'doi-ngu-hop-tac', name: 'Team & partnership models', short: 'Team & partnership', desc: 'How we work with clients',
    lead: 'Every project starts with listening: the Nam Kinh Digital team surveys the current situation and the client’s needs and resources before proposing a scope. Work follows 5 stages, and clients can start with the part they need most. Where deep expertise is needed, we work with specialists and technology partners, with each party’s role made clear. After deployment come training, documentation handover and operational support.',
    itemsTitle: 'How we work together',
    items: ['Surveys and advice based on each client’s problem and resources', 'Delivery in five stages, with the scope that fits', 'Specialists and technology partners, with each party’s role made clear', 'Training, documentation handover and operating support'],
    fit: [],
    solutions: [],
  },
];
export const topicSlugs = vi.topicSlugs;

export const nav: typeof vi.nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/gioi-thieu' },
  { label: 'Solutions', href: '/giai-phap' },
  { label: 'Services', href: '/dich-vu' },
  { label: 'News', href: '/tin-tuc' },
  { label: 'Contact', href: '/lien-he' },
];

export const services: Service[] = [
  {
    slug: 'du-lieu-di-san',
    name: 'Digital Data Infrastructure & Management',
    chip: 'Data infrastructure',
    title: 'Digital Data Infrastructure & Management',
    short: 'Digitizing and standardizing tangible and intangible heritage data; databases, GIS and digital maps; management, analytics and data exchange added step by step.',
    intro:
      'Every heritage site, artefact or festival gets a digital record in one consistent set of fields: name, location, ranking, sources, images and stories, with who entered and who verified it. Records live in a structured database, placed on a digital map, and feed portals, 360° tours and other products.',
    icon: 'database',
    art: 'co-so-du-lieu',
    tone: 'jade',
    status: 'live',
    value: 'Preserve, manage and use digital resources for the long term.',
    problem:
      'Records of sites and artefacts are often scattered across paper files, one-off photos and the memory of caretakers. Once digitized, they end up in many files and websites, each recorded differently; they are hard to inventory, count, report on and share.',
    how: [
      'Survey the site and agree on the register and data structure with the managing body',
      'Gather documents, take photos and record stories on site',
      'Check sources and enter records in the standard fields, naming the reviewer',
      'The owner approves; we store the data, set update permissions and hand over the originals',
    ],
    parts: [
      {
        id: 'kiem-ke-ho-so',
        name: 'Heritage data digitization and standards',
        text: 'A complete register and digital records for tangible and intangible heritage; every fact names its source and reviewer.',
        features: [
          { title: 'A shared heritage register', text: 'The local register of sites, filterable by ranking, type and area.', status: 'live' },
          { title: 'Digital site and artefact records', text: 'Name, location, period, ranking, sources, images and stories, each naming its sources and reviewer.', status: 'live' },
          { title: 'Intangible heritage records', text: 'Festivals, traditional crafts and performing arts: sourced stories, images and video.', status: 'live' },
          { title: 'Original archive storage', text: 'Photos, video and document scans kept in full and handed to the owner.', status: 'live' },
        ],
      },
      {
        id: 'kho-du-lieu',
        name: 'Database, GIS and digital management',
        text: 'A structured digital repository with spatial data; content management, analytics, security and data exchange added step by step.',
        features: [
          { title: 'Structured records', text: 'Sites, artefacts, festivals, people, coordinates and media under one consistent structure.', status: 'live' },
          { title: 'GIS and spatial data', text: 'Coordinates, local boundaries and heritage map layers, shared by digital maps and reports.', status: 'live' },
          { title: 'Data for tourism', text: 'Destinations, routes and usage information compiled to support planning and promotion.', status: 'custom' },
          { title: 'Content and digital asset management (CMS/DAM)', text: 'One place for articles, photos, video and documents, with version history and review workflows.', status: 'dev' },
          { title: 'Cloud storage, permissions and security', text: 'Backups, permissions for who may update what, and a change log.', status: 'dev' },
          { title: 'API integration and data exchange', text: 'Open-format export and API sync with provincial and city systems, following the competent authority’s guidance.', status: 'dev' },
          { title: 'Data analytics and reporting', text: 'Reports on visits, QR scans and popular content. QR scans are never reported as visitor numbers.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Heritage register and digital records', 'Structured database and spatial data', 'Digital map', 'Management system and reports (within project scope)'],
    demo: 'The heritage registers, site records and digital maps on the Binh Minh and Dai Xuyen commune portals.',
    limits: [
      'Content is published only after sources are checked and the managing body or owner approves it',
      'Ownership, usage rights, backup and data export are agreed in writing before work starts',
      'We never use or commercialize heritage data without permission; any personal data is handled under the rules',
    ],
    proof: 'Heritage registers on the Binh Minh and Dai Xuyen commune portals',
  },
  {
    slug: 'trai-nghiem-so',
    name: 'Spatial Technology & Intelligent Experience',
    chip: 'Intelligent experience',
    title: 'Spatial Technology & Intelligent Experience',
    short: 'Digital portals, QR codes, 360° virtual tours, drone imagery and 3D models; 3D scanning and digital twins with specialist surveyors; AI, virtual reality and digital museums in development.',
    intro:
      'From approved records we build digital portals, maps, 360° tours and 3D models so residents, students and visitors can explore sites remotely or on the spot. When measured data is needed for research or restoration, that is a digital twin, made with specialist surveyors.',
    icon: 'compass',
    art: 'trai-nghiem-360-3d',
    tone: 'lantern',
    status: 'live',
    value: 'Widen access to culture and promote it through technology.',
    problem:
      'Archives risk being lost; many shrines and artefacts are not open regularly. Ordinary photos cannot show the space of a whole building, site information is hard to find on a phone, and students and visitors lack engaging ways to explore.',
    how: [
      'Survey the site and choose capture points and content to present',
      'Shoot 360° and drone imagery; photograph or scan artefacts for 3D',
      'Build the portal, map and tours, with annotations from approved records',
      'Place QR codes on site and embed content in display screens',
    ],
    parts: [
      {
        id: 'cong-di-san',
        name: 'Digital portals, maps and QR codes',
        text: 'Every site gets a mobile-friendly page, placed on a digital map and opened from a QR code on the spot.',
        features: [
          { title: 'Heritage site pages', text: 'Every site has its own mobile-friendly page.', status: 'live' },
          { title: 'Digital map', text: 'Sites on a map, filterable by type and ranking, with local boundaries.', status: 'live' },
          { title: 'On-site QR codes', text: 'Scan a code at the site to open its page, with no app to install.', status: 'custom' },
        ],
      },
      {
        id: 'tham-quan-360',
        name: '360° spatial capture and 3D models',
        text: 'Walk through each space remotely, see the site from above and rotate the form of buildings and artefacts.',
        features: [
          { title: '360° photo tours', text: 'Move through each space, from the gate to every hall, with annotated hotspots.', status: 'live' },
          { title: 'Drone imagery', text: 'Aerial views of the site and the village landscape.', status: 'live' },
          { title: '3D models of buildings and artefacts', text: 'Models you can rotate, displayed online with notes.', status: 'custom' },
          { title: 'Multi-channel embedding', text: 'Tours and models placed in site pages, the digital map and display screens.', status: 'live' },
          { title: '3D scanning, LiDAR, photogrammetry', text: 'Scanning artefacts and buildings and rebuilding them as digital models.', status: 'partner' },
        ],
      },
      {
        id: 'ban-sao-so',
        name: 'Digital twins',
        text: 'Models built from survey data and linked to records and condition, for research and restoration. Not a static 3D model; made with specialist surveyors.',
        features: [
          { title: 'Models matched to their purpose', text: 'Accuracy agreed by purpose: archiving, research or restoration.', status: 'partner' },
          { title: 'Data layers on the model', text: 'Records, condition and documents attached to each part of the building.', status: 'partner' },
          { title: 'Standards description', text: 'Measurement method, accuracy and data formats documented.', status: 'partner' },
        ],
      },
      {
        id: 'tro-ly-thuyet-minh',
        name: 'AI, VR and digital museums (in development)',
        text: 'A multilingual guide built only on approved data and checked by people; VR, digital museums and digital learning. Not yet finished.',
        features: [
          { title: 'Q&A assistant', text: 'Answers about sites only from approved sources, saying clearly when the data is not enough.', status: 'dev' },
          { title: 'Multilingual guides', text: 'Text and audio guides from verified content.', status: 'dev' },
          { title: 'VR, AR and XR', text: 'Immersive and augmented experiences at sites and exhibitions.', status: 'dev' },
          { title: 'Digital museums and interactive exhibitions', text: 'Artefacts and archives shown on digital platforms and interactive screens.', status: 'dev' },
          { title: 'Digital learning', text: 'Learning materials and online heritage journeys for schools.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Digital portal, digital map, QR codes', 'Annotated 360° tours and drone imagery', '3D models; digital twins with specialist surveyors', 'Digital guides and interactive experiences within contract scope'],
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
    name: 'Cultural Technology & Heritage Economy',
    chip: 'Heritage economy',
    title: 'Cultural Technology & Heritage Economy',
    short: 'Digital content, film, animation, generative AI and cultural products; experience routes and smart tourism; service booking, the night-time economy and cultural-economy data added step by step.',
    intro:
      'Once heritage has data, the next step is bringing residents and visitors to experience it and turning cultural value into products. We retell heritage stories through film, images and visual identity, design experience routes and connect information on local products and services.',
    icon: 'map',
    art: 'du-lich-di-san',
    tone: 'lagoon',
    status: 'custom',
    value: 'Turn cultural resources into products, services and economic resources.',
    problem:
      'Craft villages and destinations have cultural resources but struggle to build brands, products and markets, and lack distinctive experiences to draw visitors. Many sites and villages sit close together but are not linked into journeys; good stories lack the images, films and products to share them.',
    how: [
      'Survey heritage resources, local products and services',
      'Choose stories from approved records; design themed routes and experiences',
      'Produce films, images, identity and sample products, stating sources',
      'Review with the managing body; connect local partners where they agree',
    ],
    parts: [
      {
        id: 'noi-dung-van-hoa',
        name: 'Digital content and cultural IP',
        text: 'Heritage stories retold through articles, film, animation, generative AI and visual identity, separating historical fact, legend and creative work.',
        features: [
          { title: 'Stories and introductions', text: 'Stories of sites, festivals and crafts, written clearly and sourced.', status: 'live' },
          { title: 'Film, animation, guides', text: 'Introductory films, storytelling animation and guides for sites and craft villages.', status: 'custom' },
          { title: 'Generative AI content', text: 'Short films and illustrations made with AI from local legends, clearly labelled as illustrations.', status: 'custom' },
          { title: 'Visual identity and local brands', text: 'Logos, colours and graphic templates for craft villages, destinations and events.', status: 'custom' },
          { title: 'Digital characters and cultural IP', text: 'Characters and image sets tied to heritage, registered and used according to ownership.', status: 'dev' },
          { title: 'Publications and souvenirs', text: 'Guidebooks, printed maps and souvenirs inspired by local motifs.', status: 'dev' },
        ],
      },
      {
        id: 'tuyen-tham-quan',
        name: 'Smart tourism and service connections',
        text: 'Sites, craft villages and festivals linked into journeys, with destination information and festival calendars; booking and digital commerce added step by step.',
        features: [
          { title: 'Destination information', text: 'Destination details, festival calendars and visitor guides.', status: 'live' },
          { title: 'Experience design', text: 'Activities tied to traditional crafts, festivals and local food.', status: 'custom' },
          { title: 'Journey maps', text: 'Themed routes by length of visit, viewable on a phone.', status: 'pilot' },
          { title: 'Ticket and service booking', text: 'Links to admission, experiences and places to eat and stay around the destination.', status: 'dev' },
          { title: 'Digital commerce for cultural products', text: 'Presenting and distributing craft and cultural products on digital platforms.', status: 'dev' },
        ],
      },
      {
        id: 'kinh-te-dem',
        name: 'Night-time economy, shows and data (in development)',
        text: 'Night-time heritage routes, multimedia projection and digital art; night-time economy and visitor-behaviour data. In preparation, not yet a finished product.',
        features: [
          { title: 'Night-time heritage routes', text: 'Evening journeys linked to sites and festivals.', status: 'dev' },
          { title: 'Multimedia projection and light shows', text: 'Digital art, projection on buildings and staged heritage stories.', status: 'dev' },
          { title: 'Night-time economy maps and data', text: 'Evening destinations and services by area and route, with data compiled for local monitoring.', status: 'dev' },
          { title: 'Visitor behaviour analytics', text: 'Cultural-economy and tourism data to support planning.', status: 'dev' },
        ],
      },
    ],
    outputs: ['Digital content: stories, films, animation', 'Cultural product sets and visual identity', 'Experience routes, destination information and festival calendars', 'Service connection platform and analytics reports within contract scope'],
    demo: 'The heritage handbook, archive films and festival and craft stories on the Binh Minh and Dai Xuyen portals.',
    limits: [
      'Content clearly separates historical fact, legend and creative work; AI-made content is labelled as illustration',
      'Heritage images and motifs may only be used with the managing body’s consent',
      'We do not replace tour operators in running tours; service information is published only with the provider’s consent',
    ],
  },
];

export const interestExtras: typeof vi.interestExtras = ['Business and clan packages', 'Digitization self-assessment'];

export const audiences: typeof vi.audiences = [
  { icon: 'temple', role: 'Manage', title: 'Public authorities', pain: 'Scattered data; hard to inventory, manage, count, report on and share.', fit: 'Databases, GIS, management; economic and tourism data.', solutions: ['du-lieu-di-san', 'kinh-te-di-san'] },
  { icon: 'database', role: 'Preserve', title: 'Heritage sites, museums and cultural organizations', pain: 'Archives at risk of being lost; limited storage, display and public access.', fit: 'Records and digital archives; VR360, 3D, digital museums.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { icon: 'leaf', role: 'Create', title: 'Craft villages, cooperatives and creative units', pain: 'Rich cultural resources but hard to build brands, products and markets.', fit: 'Craft-village data; digital content, cultural IP, digital commerce.', solutions: ['du-lieu-di-san', 'kinh-te-di-san'] },
  { icon: 'compass', role: 'Business', title: 'Businesses, corporations and tourist destinations', pain: 'No distinctive experience; hard to attract visitors and grow revenue.', fit: 'Digital experiences; smart tourism, service booking, night-time economy.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'users', role: 'Explore', title: 'Schools, visitors and communities', pain: 'Information is hard to reach; few engaging tools to learn, explore and experience culture.', fit: 'Digital learning, AI guides, VR/AR; cultural content and experiences.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
];

export const technologies: typeof vi.technologies = [
  { icon: 'database', name: 'Data Technology', label: '', use: 'Digitization, standards, CMS/DAM, data analytics and reporting.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'map', name: 'Geospatial Technology', label: '', use: 'GIS, spatial data, maps and positioning.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'cube', name: '3D Scanning & Modeling', label: '', use: 'LiDAR, photogrammetry, scanning and rebuilding artefacts and buildings.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { icon: 'scan', name: 'Digital Twin', label: '', use: 'Digital models linked to data and condition; support for management and monitoring.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { icon: 'spark', name: 'Artificial Intelligence', label: '', use: 'Search, virtual assistants, guides, analytics and generative AI.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'eye', name: 'Immersive Technology – VR/AR/XR', label: '', use: 'VR360, VR/AR/XR, interactive exhibitions and immersive experiences.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'set', name: 'Cloud Computing & System Integration', label: '', use: 'Storage, permissions, security, APIs and system integration.', solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'] },
  { icon: 'ticket', name: 'Smart Tourism & Digital Commerce', label: '', use: 'Ticketing, service booking, destination links, distribution and behaviour analytics.', solutions: ['kinh-te-di-san'] },
];

export const differences: typeof vi.differences = {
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
  { value: 2, label: 'Commune-level digital heritage portals' },
];

export const capabilities: typeof vi.capabilities = [
  { group: 'Heritage, records and digital resources', icon: 'temple', value: 140, suffix: '+', label: 'Heritage sites in digital registers', source: 'Binh Minh 72, Dai Xuyen 74', hero: true },
  { group: 'Heritage, records and digital resources', icon: 'doc', value: 28, label: 'National-level sites in the registers', source: 'Binh Minh 14, Dai Xuyen 14' },
  { group: 'Heritage, records and digital resources', icon: 'eye', value: 5, suffix: '+', label: '360° tours delivered', source: 'Binh Minh 5 tours; Dai Xuyen: Co Che communal house' },
  { group: 'Projects', icon: 'map', value: 2, label: 'Commune heritage portals', source: 'Binh Minh live, Dai Xuyen being completed', hero: true },
  { group: 'People', icon: 'users', label: 'Nam Kinh Digital staff' },
  { group: 'Engineers and technology experts', icon: 'spark', label: 'Engineers and technology experts' },
  { group: 'Clients, partners and localities', icon: 'pin', label: 'Clients, partners and localities' },
  { group: 'Products and platforms', icon: 'cube', label: 'Products and platforms with a demo' },
  { group: 'Research and technology transfer', icon: 'chart', label: 'Research and technology transfer' },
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
    context: 'The commune has 72 heritage sites, 14 of national rank, plus the Binh Da festival and Cu Da soy-sauce craft. Its records needed one sourced place to look them up, easy to use on a phone.',
    solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'],
    tech: ['Data Technology', 'Geospatial Technology', 'Immersive Technology – VR/AR/XR'],
    outputs: 'A live heritage portal: register and records of 72 sites, a digital map with commune boundaries, five 360° tours, drone imagery, festival and craft archives, and a visitor guide.',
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
    context: 'A Red River commune formed from seven village areas, with 74 heritage sites, 14 of national rank, trong quan singing from Phuc Lam and many village festivals. It needed a digital space presenting heritage area by area.',
    solutions: ['du-lieu-di-san', 'trai-nghiem-so', 'kinh-te-di-san'],
    tech: ['Data Technology', 'Geospatial Technology', 'Immersive Technology – VR/AR/XR'],
    outputs: 'Being completed: register of 74 sites, map, in-depth records, 360° tours, festival calendar and cultural and spiritual journeys.',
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
  { quote: 'Sourced, structured heritage data for inventories, management and reporting, with every original file handed over.', name: 'For authorities', role: 'Shared, connected data' },
  { quote: 'Digital records, 360° tours and 3D models keep archives safe and bring heritage closer to the public.', name: 'For sites and museums', role: 'Archives kept and shown' },
  { quote: 'Craft-village stories told through images, identity and products with local character.', name: 'For craft villages', role: 'Identity into products' },
  { quote: 'Destinations presented with real imagery, 360° visits and mobile-friendly information.', name: 'For businesses and destinations', role: 'A distinctive experience' },
  { quote: 'Heritage that is easy to understand, sourced and multilingual.', name: 'For schools and communities', role: 'Heritage closer to everyone' },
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
  { title: 'Digital Preservation', text: 'Safeguard and manage cultural resources through technology.' },
  { title: 'Digital Engagement', text: 'Bring culture closer to communities through intelligent experiences.' },
  { title: 'Digital Economy', text: 'Turn cultural resources into products, services and economic resources.' },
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
  { title: 'Survey and data foundation', text: 'Survey current conditions; inventory, collect, classify and standardize data.', output: 'Survey report, register, data criteria.', solutions: ['du-lieu-di-san'] },
  { title: 'Digitization and modelling', text: 'Use 360°, GIS, 3D and data-capture technology to build digital resources.', output: 'Digital records, spatial data, models or digital tours.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { title: 'Platform development and technology integration', text: 'Build databases, software and management systems; integrate AI, Digital Twin and the technology each problem needs.', output: 'Software platform, data, integration settings.', solutions: ['du-lieu-di-san', 'trai-nghiem-so'] },
  { title: 'Experience development and value creation', text: 'Apply technology to communication, education, tourism, cultural-industry products and digital commerce.', output: 'Content, products and experiences; a plan for putting them to use.', solutions: ['trai-nghiem-so', 'kinh-te-di-san'] },
  { title: 'Smart operation and scale-up', text: 'Manage, update and analyse data, measure results, optimize systems and replicate the model.', output: 'Operating documents, training, impact reports and an update plan.', solutions: [] },
];

export const packages: typeof vi.packages = [
  { title: 'Digital destination', text: '360° tour, map, commentary, QR codes and short content for tourist and spiritual areas.', icon: 'pin' },
  { title: 'Digital family register', text: 'Digitized family registers, royal decrees and steles; an online family tree for clans.', icon: 'database' },
  { title: 'Digital brand museum', text: 'Company history, archives and anniversary films on one digital showcase.', icon: 'film' },
  { title: 'Digital artefact catalogue', text: 'Photography, descriptions and 3D models of artefacts for private museums and collectors.', icon: 'cube' },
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
