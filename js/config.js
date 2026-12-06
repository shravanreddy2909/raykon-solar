/**
 * RAYKON SOLAR — Centralized Business & Contact Configuration
 * Single source of truth derived from verified existing project data.
 */

export const BRAND_CONFIG = {
  name: 'RAYKON SOLAR',
  legacyLegalNote: 'RAYKON POWER SYSTEM',
  tagline: 'CLEAN ENERGY. BRIGHTER FUTURE.',
  legacyTagline: 'Powering a Sustainable Future',
  domain: 'www.raykonpowersystem.com',
  region: 'Rayalaseema Region',
  headOffice: 'Kurnool, Andhra Pradesh',
  districtsServed: 'Kurnool & Anantapur',
  copyrightYear: 2026,
};

export const CONTACT_CONFIG = {
  phoneDisplay: '+91 89777 28273',
  phoneRaw: '+918977728273',
  whatsappNumber: '918977728273',
  whatsappUrl: 'https://wa.me/918977728273',
  serviceArea: 'Kurnool & Anantapur Districts, Andhra Pradesh',
  note: 'Direct engineering & consultation support from our Kurnool office.',
};

export const HERO_METRICS = [
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 620, suffix: '+', label: 'Installations Completed' },
  { value: 2, suffix: '', label: 'Districts Served' },
  { value: 200, suffix: ' KWP', label: 'Largest Rooftop Plant' },
];

export const STORY_CHAPTERS = [
  {
    id: 'origin',
    index: '01',
    eyebrow: 'Solar Genesis',
    title: 'Harnessing the raw power of the sun.',
    body: 'Solar panels convert sunlight directly into electricity, cutting your dependence on grid power and lowering your monthly electricity bill from day one.',
    image: 'k2.png',
    alt: 'Cosmic solar energy illuminating deep space',
  },
  {
    id: 'engineering',
    index: '02',
    eyebrow: 'Built to Endure',
    title: 'Decades of clean, reliable generation.',
    body: 'A rooftop solar system typically pays for itself in a few years and keeps generating power for 20 to 25 years after that, with very little maintenance and zero running emissions.',
    image: 'k1.png',
    alt: 'High-intensity solar corona representing enduring clean power',
  },
  {
    id: 'execution',
    index: '03',
    eyebrow: 'On-Ground EPC',
    title: 'Engineered for Rayalaseema rooftops.',
    body: 'Based in Kurnool, Andhra Pradesh, we manage site survey, engineering design, procurement, installation, commissioning, and post-installation support under one roof.',
    image: 'assets/images/epc-engineers.jpg',
    alt: 'RAYKON SOLAR engineers inspecting a rooftop solar photovoltaic array',
  },
];

export const ABOUT_FACTS = [
  { value: 'Kurnool', label: 'Head Office, Andhra Pradesh' },
  { value: 'Kurnool & Anantapur', label: 'Primary Service Districts' },
  { value: '6 + 6', label: 'Sales & Technical Engineers' },
  { value: '4 + 5', label: 'Office Staff & Channel Associates' },
];

export const SERVICES_DATA = [
  {
    code: '01',
    category: 'solar-epc',
    title: 'Residential Rooftop Solar',
    description: 'Clean power sized for everyday household loads.',
    image: 'assets/images/residential-solar.jpg',
    alt: 'Residential rooftop solar panel installation on a modern home',
  },
  {
    code: '02',
    category: 'solar-epc',
    title: 'Commercial Rooftop Plants',
    description: 'Cut operating costs for offices, shops & establishments.',
    image: 'assets/images/commercial-plant.jpg',
    alt: 'Commercial rooftop solar photovoltaic power plant',
  },
  {
    code: '03',
    category: 'solar-epc',
    title: 'Industrial Solar Projects',
    description: 'High-capacity systems built for industrial demand.',
    image: 'assets/images/hero-solar.jpg',
    alt: 'High-capacity industrial solar installation',
  },
  {
    code: '04',
    category: 'storage-hybrid',
    title: 'Hybrid Solar Systems',
    description: 'Grid + solar working together for uninterrupted supply.',
    image: 'assets/images/hybrid-storage.jpg',
    alt: 'Hybrid solar inverter and grid-interactive system',
  },
  {
    code: '05',
    category: 'storage-hybrid',
    title: 'Solar Battery Backup',
    description: 'Stored power for outages and peak-hour use.',
    image: 'assets/images/hybrid-storage.jpg',
    alt: 'Solar battery backup energy storage system',
  },
  {
    code: '06',
    category: 'thermal-specialty',
    title: 'Solar Water Heating',
    description: 'Cut electricity bills on daily hot water needs.',
    image: 'assets/images/residential-solar.jpg',
    alt: 'Solar thermal water heating installation',
  },
  {
    code: '07',
    category: 'thermal-specialty',
    title: 'Heat Pump Solutions',
    description: 'Efficient heating with a fraction of the running cost.',
    image: 'assets/images/commercial-plant.jpg',
    alt: 'Commercial energy-efficient heat pump integration',
  },
  {
    code: '08',
    category: 'thermal-specialty',
    title: 'Domestic Wind Energy',
    description: 'Small-scale wind systems for added self-generation.',
    image: 'k3.png',
    alt: 'Clean renewable energy generation landscape',
  },
  {
    code: '09',
    category: 'lifecycle-care',
    title: 'Annual Maintenance (AMC)',
    description: 'Scheduled upkeep to keep systems performing.',
    image: 'assets/images/epc-engineers.jpg',
    alt: 'Solar engineers performing scheduled annual maintenance',
  },
  {
    code: '10',
    category: 'lifecycle-care',
    title: 'Operation & Maintenance',
    description: 'Ongoing monitoring and performance support.',
    image: 'assets/images/epc-engineers.jpg',
    alt: 'Solar operation and performance monitoring team',
  },
  {
    code: '11',
    category: 'thermal-specialty',
    title: 'Solar Fencing Systems',
    description: 'Solar-powered perimeter security for land & farms.',
    image: 'assets/images/hero-solar.jpg',
    alt: 'Solar-powered agricultural and perimeter energy installation',
  },
];

export const PROJECTS_DATA = [
  {
    capacity: '200 KWP',
    name: 'Commercial Rooftop Solar Power Plant',
    sector: 'Commercial & Industrial',
    location: 'Rayalaseema Region',
    image: 'assets/images/commercial-plant.jpg',
    alt: '200 KWP Commercial Rooftop Solar Power Plant',
    featured: true,
  },
  {
    capacity: '100 KWP',
    name: 'Ashwini Hospital',
    sector: 'Healthcare Infrastructure',
    location: 'Kurnool & Anantapur Region',
    image: 'assets/images/hero-solar.jpg',
    alt: '100 KWP rooftop solar array for Ashwini Hospital',
    featured: false,
  },
  {
    capacity: '100 KWP',
    name: 'Deepak Teja Hospital',
    sector: 'Healthcare Infrastructure',
    location: 'Kurnool & Anantapur Region',
    image: 'assets/images/commercial-plant.jpg',
    alt: '100 KWP solar installation for Deepak Teja Hospital',
    featured: false,
  },
  {
    capacity: '100 KWP',
    name: 'Vijaya Hospital',
    sector: 'Healthcare Infrastructure',
    location: 'Kurnool & Anantapur Region',
    image: 'assets/images/epc-engineers.jpg',
    alt: '100 KWP solar power system for Vijaya Hospital',
    featured: false,
  },
  {
    capacity: '100 KWP',
    name: 'Rayalaseema Cold Storage',
    sector: 'Cold Chain & Warehousing',
    location: 'Rayalaseema Region',
    image: 'assets/images/hybrid-storage.jpg',
    alt: '100 KWP solar installation for Rayalaseema Cold Storage',
    featured: false,
  },
];

export const WHY_US_REASONS = [
  '5+ years of solar industry experience in the Rayalaseema region',
  '620+ successfully completed installations across all customer segments',
  'Proven EPC execution: survey, design, procurement, install, commissioning',
  'Skilled technical workforce with over a decade of practical experience',
  'Dedicated sales & customer support team, not a call centre',
  'Strong on-ground presence in Kurnool & Anantapur districts',
  'Fast installation with reliable after-sales service',
  'Customer-centric approach and long-term service commitment',
  'Focus on quality, safety & compliance on every project',
  'Scalable distribution & service network as you grow',
];

export const TEAM_STATS = [
  { count: 6, label: 'Sales & Business Development professionals' },
  { count: 6, label: 'Experienced installation & service engineers' },
  { count: 4, label: 'Administrative & customer support staff' },
  { count: 5, label: 'Commission-based channel associates' },
];

export const SURYA_GHAR = {
  eyebrow: 'Government Scheme Support',
  title: 'Active PM Surya Ghar: Muft Bijli Yojana partner',
  description:
    'We assist homeowners through technical consultation, installation, documentation support, and after-sales service under the government’s residential rooftop solar programme.',
  badge: 'PM Surya Ghar Partner',
};

export const VISION_QUOTE =
  'To become one of the most trusted renewable energy solution providers in Kurnool and Anantapur — delivering innovative, efficient and sustainable energy solutions while creating long-term value for customers and partners.';
