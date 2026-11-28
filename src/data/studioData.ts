import { PORTFOLIO_IMAGES } from './portfolioImages';

export type PageRoute = 'home' | 'about-us' | 'services' | 'portfolio' | 'contact-us';

export const STITCH_ASSETS = {
  logo: '/assets/aistudio/Magnora_Studios_Logo_Presentation_5f32a905.png',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCp5hr-FoA0POmLasN3tzeI-IufotESzy96MesFHMsf9dxqgdDRudoJ97X6KvEQ4X7mc8tH8OVPWzT4OkqwLCxSR4Knq5MtHDB42wwroLyS-EtlRcndLcxPt1ffQsMtq6BODyXwNfL_StIWsph1mtacH8aQw1pSxxktIms0GYU4rHgBGXFF9n9VEIJknQ6u6JTYvtwpV3-W-H097V4-pWRHX9tJkhT4ZMzMsfBep5D5',
  heroLaptop: '/assets/aistudio/Magnora_Studios__Dream_Bigger__Grow_Online_691ca3c9.png',
  heroMobile: '/src/assets/images/hero_smartphone_studio_1795848220751.jpg',
  projectRestaurants: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqD98koJ2YZe7qzrBsR0-s8VsgDeNlQoCo_JgUKscRHN90sRwxZJbko-OF0XflO5_WTBBZqlhsgqQMV2_Yq7ZMbMR_i3Ry4wNVUFkDrfjQkGilwIkuXcQcd1AV-x2nlkchtqLdwvdc-3cDHCCkWcGXPQcdXOP0YEmcTFDz7n5yM0yvg2jHNXVdnY-WJdBLKls5veKIKY0qw_4ih0jSHZ6yknitg2n3tDBHiSJwPS7x',
  projectScars: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD079QK67hgGa-jzx47hwbPCy8imFFMdbRwqgzT3rmIhE3a7JJvphSz0_ZXUVVPcSuGWDOR6G7pmiR8e8aUxrLCOGbvmKXhr56EowYyY3v0PU0-If8qtCB4ElUhxe6LNWNEtCdPoGneC5lak17PFn7TgrHD8IzjJAv8JjtFJEQfRScPh8_SUe90BwkmEcNcWaHvAzfR4YTCroF-zgmBRHyaNuiq2Q6GnDrF4Ady_1Oh',
  projectJuicyDrop: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxCkDXvKGSy1-RhGo63dymJ59sz6jhzVXSBlpE4NDUJe_Vc7XPPgME6acWbgV1SW3NNW4ga-jSfiZqSofvrRRzezBA8AtFjFgvmoeI2Wqwbqj0tZFgB7ZW3V7dIekcBCkGjEt_VleLTNyyp2yz2jny38hY2H3osA7bmno3b8JSfXv8EGhOF7_U3s7-T25R5gKHxv_5VoPPZn8pTmsYsOjX6DieGlvdu1GuKPoNH0Bl',
  projectShoes: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3xcxlkTGtqiX-w7npJHDXOYXkB4-cDuc4QJRnOB-8N8tT7U3MUAcQqOLDPQLm_UjB2rrEogXqM2eCpDJ2AWl1gmDFS0cdMRS-XfWss4zjLDGtcbEeVXSeqpUU5QPFnskgKNrECStzTA39PreZZNOTFegZhR6FL8CvxhrbU4sa8p_eTI0NIjkL0pejUg0zrZNd-1pqkbFnNT83fJ3wwVFCNQbXGIqCWxpP4wUekC4d',
  projectSchool: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTABpyPlx6Hf7YiWlbh2W3cMVvSc_UuKwh3TyD5XoV7MHnjD-2tcrcUyCUi-cpyV8w7ged_dQYN26YG2AILwgXV3SePY06iIcRlb0GpdPTEIdGCLN-S9MY0LuufXubdm08y_sG9zGVsLOsnv-6Gzu12aRW0HLtTPjxEBMfkqdhQTTfE-pJGMi71vZvDuhfMRrzWWbq9K6h5nj-9575hAz4s2fc6Y3Cyd7CJW6rk00F',
  projectGym: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOPZTfHuujwPgFf8EVp1_n0cY8Zd-Tz9LxryBHLu-sh-0q37nt1LhN2B9cIKOGFs3m5A8lbxK1Jx33dM9offT3IvXXXuImCKIL7sIiG1bqbLrziiNaudWnBjF52ZjXn4WNmbReM5crS7zALdg5vxo5aSwNsc2FQ8X2gAW0wHd4hjSkMwPkOb1VZaNm5EXaXEZAwtPyJjP0ZY9xqrQLSqa-W0xiy29pcYef0scL0ML2',
};

export interface StudioService {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: 'devices' | 'code' | 'draw' | 'flag' | 'shopping_bag' | 'campaign';
  timeline: string;
  deliverables: string[];
  idealFor: string;
}

export const SERVICES: StudioService[] = [
  {
    id: 'website-design',
    index: '01',
    title: 'Website Design & Development',
    shortDesc: 'Beautiful, responsive websites designed to turn visitors into customers.',
    fullDesc: 'Custom-engineered digital flagships crafted from a blank canvas—combining editorial typography, crisp responsive layouts, and sub-second performance to represent your brand with authority.',
    iconName: 'devices',
    timeline: '3–6 Weeks',
    deliverables: [
      'Brand-aligned visual direction & responsive layouts',
      'Custom React / modern frontend architecture',
      'Technical SEO & OpenGraph metadata setup',
      'Analytics & enquiry tracking integration',
    ],
    idealFor: 'Established businesses, hospitality brands, clinics, and service leaders.',
  },
  {
    id: 'wordpress-dev',
    index: '02',
    title: 'WordPress Website Development',
    shortDesc: 'Flexible, scalable WordPress websites built around your business needs.',
    fullDesc: 'Tailored WordPress builds with clean custom themes and structured content blocks so your internal team can publish pages, menus, or case studies effortlessly without breaking design consistency.',
    iconName: 'code',
    timeline: '2–5 Weeks',
    deliverables: [
      'Custom block-based WordPress theme',
      'Speed optimization & hardened security setup',
      'Intuitive CMS editor training for your team',
      'Multi-language or blog publishing workflows',
    ],
    idealFor: 'Content-rich companies, academies, clinics, and growing teams.',
  },
  {
    id: 'ui-ux-design',
    index: '03',
    title: 'UI/UX Design',
    shortDesc: 'Intuitive digital experiences that combine creativity with usability.',
    fullDesc: 'Research-backed user flows, interactive wireframes, and cohesive design systems that remove friction across web applications, customer portals, and mobile touchpoints.',
    iconName: 'draw',
    timeline: '2–4 Weeks',
    deliverables: [
      'User journey mapping & information architecture',
      'Interactive high-fidelity clickable prototypes',
      'Reusable component & typography system',
      'Usability testing & accessibility audit',
    ],
    idealFor: 'SaaS startups, booking platforms, and digital-first brands.',
  },
  {
    id: 'landing-page',
    index: '04',
    title: 'Landing Page Design',
    shortDesc: 'Conversion-focused landing pages designed to generate enquiries.',
    fullDesc: 'Focused campaign destinations engineered around clear value hierarchy, objection handling, social proof placement, and high-intent lead capture forms.',
    iconName: 'flag',
    timeline: '1–2 Weeks',
    deliverables: [
      'Persuasive copy structure & headline hierarchy',
      'Mobile-first rapid loading build',
      'Validated lead capture & CRM/WhatsApp routing',
      'A/B-ready section architecture',
    ],
    idealFor: 'Product launches, paid ad campaigns, real estate, and healthcare clinics.',
  },
  {
    id: 'ecommerce-dev',
    index: '05',
    title: 'E-commerce Development',
    shortDesc: 'Online stores that make shopping simple and help brands sell more.',
    fullDesc: 'High-converting digital storefronts designed around tactile product storytelling, effortless variant selection, fast cart drawers, and friction-free checkout.',
    iconName: 'shopping_bag',
    timeline: '4–8 Weeks',
    deliverables: [
      'Custom storefront & product catalogue UX',
      'Variant filtering, cart drawer & checkout flow',
      'Payment gateway & inventory synchronization',
      'Mobile shopping optimization for thumb reach',
    ],
    idealFor: 'Footwear, beverage, fashion, beauty, and boutique D2C brands.',
  },
  {
    id: 'digital-marketing',
    index: '06',
    title: 'Digital Marketing & Lead Generation',
    shortDesc: 'Strategic digital solutions that help businesses reach the right audience.',
    fullDesc: 'Targeted acquisition funnels pairing search visibility, local SEO, and high-clarity landing experiences to turn regional and national search intent into booked consultations.',
    iconName: 'campaign',
    timeline: 'Ongoing / Retainer',
    deliverables: [
      'Local & technical SEO foundation',
      'Conversion funnel audit & copy refinement',
      'Campaign landing page optimization',
      'Monthly enquiry & traffic reporting',
    ],
    idealFor: 'Ambitious local businesses, clinics, fitness studios, and B2B firms.',
  },
];

export type PortfolioFilter =
  | 'All Projects'
  | 'Restaurants & Food'
  | 'Healthcare'
  | 'Beauty & Wellness'
  | 'E-commerce'
  | 'Education'
  | 'Fitness'
  | 'Home & Lifestyle'
  | 'Technology & Services';

export type ProjectSector = PortfolioFilter;

export interface PortfolioProject {
  id: string;
  title: string;
  brandSubtitle: string;
  categoryTag: string;
  sectorFilter: Exclude<PortfolioFilter, 'All Projects'>;
  filterCategories: Exclude<PortfolioFilter, 'All Projects'>[];
  typeLabel: string;
  featured?: boolean;
  summary: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  year: string;
  clientLocation: string;
  impactMetric: string;
  challenge: string;
  solution: string;
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'reliable-mattress',
    title: 'Reliable Mattress Hyderabad',
    brandSubtitle: 'Reliable Mattresses & Furniture',
    categoryTag: 'Home & Lifestyle',
    sectorFilter: 'Home & Lifestyle',
    filterCategories: ['Home & Lifestyle', 'E-commerce'],
    typeLabel: 'Mattress & Furniture Showcase',
    featured: true,
    summary:
      'Orthopedic mattress manufacturer and luxury sleep boutique engineered for collection discovery and Hyderabad showroom enquiries.',
    image: PORTFOLIO_IMAGES.laptopReliableMattress,
    imageAlt:
      'Reliable Mattresses Hyderabad website displayed on a silver MacBook Pro resting on a sunlit travertine bench in a luxury modern bedroom',
    liveUrl: 'https://reliable-matress-hyderabad.studiosmagnora.workers.dev/',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: 'Direct Showroom & WhatsApp Enquiries Enabled',
    challenge:
      'Customers shopping for orthopedic, HR foam, and natural latex mattresses struggled to compare firmness layers and furniture collections online.',
    solution:
      'Crafted a crisp crimson-and-ivory flagship highlighting mattress engineering, designer beds, and instant showroom consultation.',
    deliverables: ['Bespoke Website', 'Product Catalogue UI', 'Local SEO Architecture', 'WhatsApp Lead Capture'],
  },
  {
    id: 'dental-studio',
    title: 'Dentist',
    brandSubtitle: 'Dr. SK Dental Clinic Hyderabad',
    categoryTag: 'Healthcare',
    sectorFilter: 'Healthcare',
    filterCategories: ['Healthcare'],
    typeLabel: 'Dental Clinic Website',
    summary:
      'Trust-first dental practice website designed around treatment clarity, calm clinical reassurance, and fast patient appointments.',
    image: PORTFOLIO_IMAGES.dentalClinicPhoto,
    imageAlt:
      'Dr. SK Dental Clinic Hyderabad website mockup displaying modern dental suite photography, treatment cards, and online appointment booking',
    liveUrl: 'https://create-publish-4e7b98.netlify.app/',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: 'Streamlined Online Patient Appointment Flow',
    challenge:
      'Prospective patients needed clear explanations of cosmetic and emergency dental care alongside effortless mobile booking.',
    solution:
      'Built a welcoming clinical flagship showcasing Dr. Safreena Khathun’s credentials, treatment cards, and one-tap scheduling.',
    deliverables: ['Healthcare Web Design', 'Treatment Guides', 'Appointment Booking UI', 'Mobile Optimization'],
  },
  {
    id: 'fixora-mobile',
    title: 'Fixora Mobile Service',
    brandSubtitle: 'FIXORA MOBILES',
    categoryTag: 'Technology & Services',
    sectorFilter: 'Technology & Services',
    filterCategories: ['Technology & Services'],
    typeLabel: 'Mobile Repair Portal',
    summary:
      'Conversion-focused doorstep smartphone repair platform built for instant issue diagnostics and rapid technician dispatch.',
    image: PORTFOLIO_IMAGES.laptopFixoraMobile,
    imageAlt:
      'Fixora Mobile Service website displayed on a matte space-gray laptop on a studio desk next to a smartphone',
    liveUrl: 'https://fixora-mobile-service-e9k9.netlify.app/',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: 'Instant Diagnostic & Doorstep Booking Journey',
    challenge:
      'Smartphone users with urgent screen or battery damage needed transparent repair categories and fast doorstep service requests.',
    solution:
      'Engineered a precision diagnostic interface organizing screen, battery, charging port, and motherboard repairs into rapid booking flows.',
    deliverables: ['Service Web Platform', 'Repair Category UX', 'Diagnostic Lead Funnel', 'Speed Optimization'],
  },
  {
    id: 'hidden-beauty',
    title: 'Hidden Beauty Salon',
    brandSubtitle: 'Hidden Beauty Studio',
    categoryTag: 'Beauty & Wellness',
    sectorFilter: 'Beauty & Wellness',
    filterCategories: ['Beauty & Wellness'],
    typeLabel: 'Luxury Beauty Salon',
    summary:
      'Editorial beauty salon and spa experience showcasing bridal styling, skincare rituals, and seamless appointment booking.',
    image: PORTFOLIO_IMAGES.laptopHiddenBeauty,
    imageAlt:
      'Hidden Beauty Salon luxury website displayed on a silver laptop resting on a cream travertine vanity beside glass serum bottles and lavender',
    liveUrl: 'https://hidden-beauty-vm9v.netlify.app/',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: 'Elevated Brand Presence & Salon Bookings',
    challenge:
      'The salon wanted a serene, fashion-editorial presence online while keeping treatment packages effortless to browse on mobile.',
    solution:
      'Designed an intimate plum-and-champagne flagship with curated service previews, bridal packages, and direct booking.',
    deliverables: ['Luxury Brand Design', 'Service Menu Architecture', 'Treatment Booking Flow', 'Responsive UI'],
  },
  {
    id: 'restaurants',
    title: 'Restaurants',
    brandSubtitle: 'Saffron & Stone Dining',
    categoryTag: 'Restaurants & Food',
    sectorFilter: 'Restaurants & Food',
    filterCategories: ['Restaurants & Food'],
    typeLabel: 'Hospitality Website',
    summary:
      'Moody culinary storytelling, interactive tasting menus, and a frictionless table reservation flow for fine dining.',
    image: PORTFOLIO_IMAGES.diningPhoto,
    imageAlt:
      'Fine dining restaurant website mockup featuring candlelit saffron risotto photography, tasting menu cards, and table reservation UI',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: '+64% Direct Table Bookings in 90 Days',
    challenge:
      'Guests relied on third-party aggregators that charged high commissions and failed to convey the restaurant’s evening atmosphere.',
    solution:
      'Designed an atmospheric editorial dining flagship with curated tasting menus, private dining enquiries, and a 3-step booking widget.',
    deliverables: ['Brand Web Design', 'Interactive Menu System', 'Table Booking Flow', 'Local SEO'],
  },
  {
    id: 'shoes',
    title: 'Shoes',
    brandSubtitle: 'Atelier Sole Footwear',
    categoryTag: 'E-commerce',
    sectorFilter: 'E-commerce',
    filterCategories: ['E-commerce'],
    typeLabel: 'Footwear E-Commerce',
    summary:
      'Minimalist D2C footwear boutique featuring tactile product cards, live size filtering, and express mobile checkout.',
    image: PORTFOLIO_IMAGES.footwearPhoto,
    imageAlt:
      'Luxury footwear e-commerce website mockup showcasing handcrafted sneakers on travertine pedestals with size selector UI',
    year: '2026',
    clientLocation: 'New Delhi, India',
    impactMetric: '42% Faster Mobile Checkout Completion',
    challenge:
      'High mobile cart abandonment caused by cluttered size charts and slow multi-page checkout forms.',
    solution:
      'Engineered a crisp storefront with sculptural footwear photography, instant EU size switching, and a slide-out bag drawer.',
    deliverables: ['E-Commerce Architecture', 'Size Guide UX', 'Cart Drawer System', 'Performance Tuning'],
  },
  {
    id: 'woodwork',
    title: 'Woodwork',
    brandSubtitle: 'Kasturi Woodwork Atelier',
    categoryTag: 'Home & Lifestyle',
    sectorFilter: 'Home & Lifestyle',
    filterCategories: ['Home & Lifestyle'],
    typeLabel: 'Furniture & Joinery Website',
    featured: true,
    summary:
      'Architectural woodworking and bespoke furniture portfolio highlighting natural timber craftsmanship and custom interiors.',
    image: PORTFOLIO_IMAGES.woodworkPhoto,
    imageAlt:
      'Kasturi Woodwork Atelier website mockup displaying handcrafted walnut dining furniture, timber finish swatches, and architectural showcase',
    year: '2026',
    clientLocation: 'Bengaluru, India',
    impactMetric: '3.1x Custom Interior Commission Enquiries',
    challenge:
      'Architects and homeowners needed to inspect wood grain quality, joinery details, and bespoke dimensions before commissioning pieces.',
    solution:
      'Built a warm editorial showcase pairing full-bleed timber studio photography with interactive material swatches and specification sheets.',
    deliverables: ['Editorial Portfolio UI', 'Material Swatch Explorer', 'Project Spec Sheets', 'Consultation Intake'],
  },
  {
    id: 'carevia-health',
    title: 'Carevia Health',
    brandSubtitle: 'Carevia Doctor Platform',
    categoryTag: 'Healthcare',
    sectorFilter: 'Healthcare',
    filterCategories: ['Healthcare'],
    typeLabel: 'Doctor Appointment Platform',
    summary:
      'Patient-first healthcare portal offering verified specialist discovery, calendar availability, and instant slot selection.',
    image: PORTFOLIO_IMAGES.laptopCareviaHealth,
    imageAlt:
      'Carevia Health doctor appointment website displayed on a silver laptop on a sunlit oak medical studio desk showing Dr. Ayaan Khan consultation booking',
    liveUrl: 'https://careviahealth.netlify.app/',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: 'Frictionless Physician & Slot Booking Flow',
    challenge:
      'Patients often abandoned clinic websites when specialist schedules and available slots required slow phone callbacks.',
    solution:
      'Built a serene medical appointment portal with clear doctor profiles, calendar date picking, and instant time-slot booking.',
    deliverables: ['Healthcare Web Platform', 'Doctor Directory UI', 'Appointment Scheduling UX', 'Mobile Accessibility'],
  },
  {
    id: 'juicydrop',
    title: 'JuicyDrop',
    brandSubtitle: 'JuicyDrop Cold-Pressed',
    categoryTag: 'Restaurants & Food',
    sectorFilter: 'Restaurants & Food',
    filterCategories: ['Restaurants & Food', 'E-commerce'],
    typeLabel: 'Beverage D2C Store',
    summary:
      'Vibrant cold-pressed beverage storefront crafted for flavor discovery, bundle building, and repeat D2C subscriptions.',
    image: PORTFOLIO_IMAGES.juicydropPhoto,
    imageAlt:
      'JuicyDrop beverage e-commerce website mockup with vibrant cold-pressed juice bottles photography and custom flavor-pack builder UI',
    year: '2026',
    clientLocation: 'Mumbai, India',
    impactMetric: '38% Repeat Bundle Order Rate',
    challenge:
      'Shoppers struggled to compare cold-pressed flavor profiles and assemble custom multi-pack boxes on small screens.',
    solution:
      'Crafted a lively visual storefront with crisp beverage photography, nutritional highlights, and a tap-friendly bundle configurator.',
    deliverables: ['D2C E-Commerce', 'Bundle Configurator UI', 'Visual Art Direction', 'Checkout UX'],
  },
  {
    id: 'feetzone-gym',
    title: 'FeetZone Gym',
    brandSubtitle: 'FeetZone Conditioning',
    categoryTag: 'Fitness',
    sectorFilter: 'Fitness',
    filterCategories: ['Fitness'],
    typeLabel: 'Fitness & Gym Website',
    summary:
      'High-impact athletic fitness hub featuring live class timetables, coach profiles, and transparent membership tiers.',
    image: PORTFOLIO_IMAGES.gymPhoto,
    imageAlt:
      'FeetZone Gym fitness website mockup displaying athletic studio photography, strength class schedule, and trial pass booking',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: '+85 Trial Passes Booked Monthly',
    challenge:
      'Prospective members couldn’t easily preview daily group conditioning slots or claim a trial session from mobile.',
    solution:
      'Designed an energetic dark-slate fitness flagship with bold athletic typography, filterable class timetables, and trial pass capture.',
    deliverables: ['Fitness Web Platform', 'Class Timetable UI', 'Membership Tier Grid', 'Trial Lead Capture'],
  },
  {
    id: 'glowcare-salon',
    title: 'GlowCare Beauty Salon',
    brandSubtitle: 'GlowCare Skin & Spa',
    categoryTag: 'Beauty & Wellness',
    sectorFilter: 'Beauty & Wellness',
    filterCategories: ['Beauty & Wellness'],
    typeLabel: 'Skincare & Salon Website',
    summary:
      'Refined skincare and facial aesthetic studio website featuring botanical treatment menus and serene booking flows.',
    image: PORTFOLIO_IMAGES.skincarePhoto,
    imageAlt:
      'GlowCare Beauty Salon website mockup featuring botanical skincare serums photography, facial treatment cards, and appointment interface',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: '+52% Skincare Consultation Bookings',
    challenge:
      'Clients sought detailed ingredient transparency and dermatologist-backed facial guidance before booking luxury sessions.',
    solution:
      'Paired daylight botanical product photography with calm service comparison cards and effortless skincare consultation booking.',
    deliverables: ['Beauty & Spa Web Design', 'Treatment Menu UX', 'Consultation Funnel', 'Visual Direction'],
  },
  {
    id: 'dr-fatima-nutrition',
    title: 'Dr. A. K. Fatima Nutritionist',
    brandSubtitle: 'Clinical Dietetics & Care',
    categoryTag: 'Healthcare',
    sectorFilter: 'Healthcare',
    filterCategories: ['Healthcare'],
    typeLabel: 'Clinical Nutrition Website',
    summary:
      'Evidence-based nutrition and metabolic wellness practice website with structured diet programs and tele-consult booking.',
    image: PORTFOLIO_IMAGES.nutritionPhoto,
    imageAlt:
      'Dr. A. K. Fatima Nutritionist website mockup featuring fresh Mediterranean bowl photography, clinical nutrition plans, and booking UI',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: '2.2x Online Nutrition Consultations',
    challenge:
      'Patients managing PCOS, diabetes, and clinical weight goals needed trustworthy program breakdowns before scheduling a consult.',
    solution:
      'Created an airy clinical-editorial site presenting meal-plan frameworks, credentials, and one-click video consultation booking.',
    deliverables: ['Clinical Web Design', 'Program Comparison UI', 'Patient Intake Flow', 'SEO Architecture'],
  },
  {
    id: 'alex-salon',
    title: 'Alex Salon',
    brandSubtitle: 'Alex Hair & Grooming',
    categoryTag: 'Beauty & Wellness',
    sectorFilter: 'Beauty & Wellness',
    filterCategories: ['Beauty & Wellness'],
    typeLabel: 'Hair Studio Website',
    summary:
      'Contemporary hair styling and grooming flagship spotlighting master stylists, lookbooks, and express chair booking.',
    image: PORTFOLIO_IMAGES.alexSalonPhoto,
    imageAlt:
      'Alex Salon website mockup showing luxury hair salon studio photography, stylist service cards, and appointment booking interface',
    year: '2026',
    clientLocation: 'Mumbai, India',
    impactMetric: '48% Reduction in Front-Desk Phone Load',
    challenge:
      'Walk-in and repeat clients frequently called to check stylist availability and balayage or precision cut pricing.',
    solution:
      'Built an editorial charcoal-and-champagne lookbook paired with transparent service menus and stylist-specific time slots.',
    deliverables: ['Salon Brand Website', 'Stylist Directory', 'Service Rate Card UI', 'Mobile Booking UX'],
  },
  {
    id: 'school',
    title: 'School',
    brandSubtitle: 'Oakridge Preparatory School',
    categoryTag: 'Education',
    sectorFilter: 'Education',
    filterCategories: ['Education'],
    typeLabel: 'Education Website',
    summary:
      'Structured institutional school portal simplifying curriculum exploration, campus tours, and parent admissions.',
    image: PORTFOLIO_IMAGES.schoolCampusPhoto,
    imageAlt:
      'Oakridge School education website mockup displaying modern sandstone campus courtyard photography, academic programs, and admissions portal',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: '+110% Online Admissions Enquiries',
    challenge:
      'Parents found dense PDF circulars and nested navigation menus overwhelming when researching grade curricula and tour dates.',
    solution:
      'Organized academic pathways into clear grade cards with transparent calendar access and a 2-minute campus visit request.',
    deliverables: ['Information Architecture', 'Admissions Portal', 'Parent Resource Hub', 'Accessibility Audit'],
  },
  {
    id: 'scars',
    title: 'Scars',
    brandSubtitle: 'Scars Venture Advisory',
    categoryTag: 'Technology & Services',
    sectorFilter: 'Technology & Services',
    filterCategories: ['Technology & Services'],
    typeLabel: 'Corporate & Advisory Website',
    summary:
      'Authoritative digital identity and architectural Swiss-grid editorial site engineered for modern venture consulting.',
    image: PORTFOLIO_IMAGES.laptopScarsAdvisory,
    imageAlt:
      'Scars Venture Advisory corporate website displayed on a matte graphite laptop framed on dark basalt stone with royal lavender lighting',
    year: '2026',
    clientLocation: 'Bengaluru, India',
    impactMetric: '2.4x Qualified Advisory Enquiries',
    challenge:
      'The firm’s previous brochure site lacked executive authority and failed to articulate institutional mandates clearly.',
    solution:
      'Crafted a typographically disciplined flagship featuring portfolio mandates, leadership bios, and direct partner intake.',
    deliverables: ['Corporate Website', 'Editorial Type System', 'Mandate Case Studies', 'Partner Lead Routing'],
  },
  {
    id: 'portable-bins',
    title: 'Portable Bins',
    brandSubtitle: 'Portable Bins Solutions',
    categoryTag: 'Technology & Services',
    sectorFilter: 'Technology & Services',
    filterCategories: ['Technology & Services'],
    typeLabel: 'Waste Management Service Site',
    summary:
      'Clean commercial waste management and portable bin rental website featuring bin sizing guides and doorstep quote booking.',
    image: PORTFOLIO_IMAGES.portableBinsPhoto,
    imageAlt:
      'Portable Bins waste management website mockup displaying commercial wheeled waste bins photography and doorstep delivery quote UI',
    year: '2026',
    clientLocation: 'Hyderabad, India',
    impactMetric: '3x Faster Commercial Bin Rental Quotes',
    challenge:
      'Commercial sites and residential societies struggled to choose between 240L wheeled bins, 1100L containers, and roll-off skips.',
    solution:
      'Built a straightforward B2B service website comparing bin capacities, pickup frequencies, and instant location-based quote requests.',
    deliverables: ['B2B Service Website', 'Bin Capacity Selector', 'Quote Estimator UX', 'Local Search SEO'],
  },
];

export const SECTORS = [
  'Healthcare & Clinics',
  'Restaurants & Cafes',
  'Luxury Salons & Spas',
  'Modern E-Commerce',
  'Education & Fitness',
  'Local Businesses',
];

export const WHY_MAGNORA_PILLARS = [
  {
    id: 'strategy',
    title: 'Strategy First',
    description: 'Every project starts with deeply understanding your core business goals, target audience, and positioning.',
    iconName: 'explore' as const,
  },
  {
    id: 'creative',
    title: 'Creative Design',
    description: 'Unique, modern, brand-focused visual experiences that set your company apart from competitors.',
    iconName: 'palette' as const,
  },
  {
    id: 'responsive',
    title: 'Responsive Development',
    description: 'Fast, secure, and flawlessly adapted across mobile phones, tablets, and desktop workstations.',
    iconName: 'responsive_layout' as const,
  },
  {
    id: 'growth',
    title: 'Growth Focused',
    description: 'Strategic digital architectures engineered specifically to fuel conversion, trust, and business expansion.',
    iconName: 'trending_up' as const,
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  initials: string;
  role: string;
  company: string;
  sector: string;
  location: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'Magnora Studios crafted our online identity with exquisite design sensibilities and absolute technical precision. Our brand presence elevated immediately and direct bookings rose within weeks.',
    authorName: 'Ananya Reddy',
    initials: 'AR',
    role: 'Founder',
    company: 'Saffron & Stone Dining',
    sector: 'Food & Dining',
    location: 'Hyderabad',
    outcome: '+64% direct table reservations in 90 days',
  },
  {
    id: 't2',
    quote: 'From clarifying our admissions journey to launching an effortless mobile portal, the Magnora team turned a cluttered site into our strongest parent acquisition channel.',
    authorName: 'Vikramaditya Rao',
    initials: 'VR',
    role: 'Managing Director',
    company: 'Oakridge Preparatory Academy',
    sector: 'Education',
    location: 'Hyderabad',
    outcome: '2x faster admissions enquiry turnaround',
  },
  {
    id: 't3',
    quote: 'Our D2C footwear store finally feels as considered as the products we craft. Mobile checkout drop-off fell sharply the very first month after launch.',
    authorName: 'Meera Nair',
    initials: 'MN',
    role: 'Co-Founder',
    company: 'Atelier Sole',
    sector: 'E-Commerce',
    location: 'Bengaluru',
    outcome: '42% faster mobile checkout completion',
  },
  {
    id: 't4',
    quote: 'Members used to call the front desk for class schedules. With our new timetable and trial booking flow, online walk-in trials more than doubled in sixty days.',
    authorName: 'Rohan Kulkarni',
    initials: 'RK',
    role: 'Studio Director',
    company: 'FeetZone Conditioning',
    sector: 'Health & Wellness',
    location: 'Hyderabad',
    outcome: '+85 trial passes booked monthly',
  },
  {
    id: 't5',
    quote: 'Magnora translated our venture advisory practice into a calm, authoritative web flagship that founders immediately trust before our first discovery call.',
    authorName: 'Siddharth Menon',
    initials: 'SM',
    role: 'Managing Partner',
    company: 'Scars Advisory',
    sector: 'Corporate & B2B',
    location: 'Bengaluru',
    outcome: '2.4x qualified advisory enquiries',
  },
  {
    id: 't6',
    quote: 'The flavor-pack configurator they engineered made repeat ordering effortless on mobile. Customers build custom bundles in seconds without friction.',
    authorName: 'Kavya Deshmukh',
    initials: 'KD',
    role: 'Head of Brand',
    company: 'JuicyDrop Naturals',
    sector: 'F&B D2C',
    location: 'Mumbai',
    outcome: '38% repeat bundle order rate',
  },
];

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  keyTakeaway: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'professional-website',
    category: 'Web Strategy',
    date: 'May 2026',
    readTime: '4 min read',
    title: 'Why Every Business Needs a Professional Website',
    excerpt: "Discover why digital credibility forms the foundation of consumer trust and conversions in today's competitive landscape.",
    body: [
      'Before a customer ever calls your studio, visits your clinic, or books a table, they inspect your website. Within three seconds of arrival, visual clarity, typographic composure, and mobile responsiveness signal whether your business operates with care.',
      'Relying solely on social media profiles leaves your brand at the mercy of changing algorithms and cramped templates. A dedicated website gives you full control over narrative pacing, service proof, and direct enquiry capture.',
      'At Magnora Studios, we structure every business website around three pillars: immediate positioning clarity above the fold, verifiable proof of craft adjacent to your claims, and friction-free pathways to start a conversation.',
    ],
    keyTakeaway: 'Your website is your hardest-working flagship—owning your digital storefront converts fleeting social discovery into lasting customer trust.',
  },
  {
    id: 'design-trends',
    category: 'Design Trends',
    date: 'April 2026',
    readTime: '5 min read',
    title: 'Website Design Trends That Matter',
    excerpt: 'Explore the balance between enduring editorial typography, atmospheric layering, and effortless mobile usability.',
    body: [
      'Trends come and go, yet the highest-performing websites share timeless fundamentals: generous breathing room, deliberate typographic contrast between editorial serifs and clean sans-serif UI copy, and purposeful motion that guides attention without slowing the device.',
      'Modern users browse predominantly in one-handed mobile sessions while expecting expansive richness on desktop monitors. Designing fluidly across both ends of the spectrum ensures zero compromise regardless of screen size.',
      'Rather than chasing noisy visual gimmicks, focus on crisp photography, clean color discipline, and sub-second page transitions that respect your visitor’s time.',
    ],
    keyTakeaway: 'Enduring craft beats novelty—pair expressive editorial headlines with fast, accessible mobile ergonomics.',
  },
  {
    id: 'landing-page-leads',
    category: 'Conversion',
    date: 'April 2026',
    readTime: '4 min read',
    title: 'How a Landing Page Can Generate More Leads',
    excerpt: 'Structural techniques for focusing visitor attention, answering essential objections, and prompting decisive inquiries.',
    body: [
      'Sending paid search or social traffic to a generic homepage forces visitors to hunt for answers. A dedicated landing page aligns directly with the promise of your campaign and guides each reader toward a single clear decision.',
      'Effective landing pages pair a concrete outcome headline with immediate visual proof, transparent deliverables, and an approachable enquiry form that asks only for what is needed to start a productive call.',
      'Even subtle refinements—like pre-selecting the visitor’s service interest or offering instant WhatsApp/email confirmation—measurably lift enquiry completion rates.',
    ],
    keyTakeaway: 'Clarity converts: match one clear offer per landing page with focused social proof and a low-friction enquiry step.',
  },
];

export const STUDIO_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    description: 'We audit your current digital footprint, clarify audience positioning, and define measurable enquiry or sales targets.',
  },
  {
    step: '02',
    title: 'Editorial & UX Architecture',
    description: 'We map user journeys, craft content hierarchy, and design tailored visual prototypes rooted in your brand character.',
  },
  {
    step: '03',
    title: 'Precision Development',
    description: 'We engineer responsive, SEO-ready, fast-loading code tested across modern smartphones, tablets, and desktop screens.',
  },
  {
    step: '04',
    title: 'Launch & Ongoing Growth',
    description: 'After thorough QA and analytics wiring, we launch smoothly and support your next wave of digital campaigns.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What services does Magnora Studios offer?',
    answer: 'We provide bespoke website design and development, custom WordPress builds, UI/UX design, high-converting landing pages, e-commerce storefronts, and digital marketing with lead generation strategy.',
  },
  {
    id: 'faq-2',
    question: 'How much does a professional website cost?',
    answer: 'Project pricing depends on scope, page count, custom integrations, and e-commerce requirements. After a brief discovery call, we provide a transparent, fixed-scope quote tailored to your business goals.',
  },
  {
    id: 'faq-3',
    question: 'How long does it take to build a website?',
    answer: 'Focused landing pages typically launch in 1 to 2 weeks, bespoke business websites in 3 to 6 weeks, and full e-commerce platforms in 4 to 8 weeks depending on content readiness.',
  },
  {
    id: 'faq-4',
    question: 'Will my website work on mobile devices?',
    answer: 'Yes. Every website we craft is mobile-first and rigorously tested across smartphones, tablets, and desktop monitors so navigation, typography, and forms work effortlessly everywhere.',
  },
  {
    id: 'faq-5',
    question: 'Can you redesign my existing website?',
    answer: 'Absolutely. We audit your current site for UX friction, visual credibility, and speed, then redesign and rebuild it into a modern, high-converting digital flagship without losing search equity.',
  },
  {
    id: 'faq-6',
    question: 'Do you develop WordPress websites?',
    answer: 'Yes. We build clean, lightweight custom WordPress themes structured around modular content blocks, giving your team full control without sluggish third-party bloat.',
  },
  {
    id: 'faq-7',
    question: 'Can I update my website after it is launched?',
    answer: 'Yes. We structure your site for intuitive content updates and provide a clear handover walkthrough so you can edit text, imagery, menus, or case studies with confidence.',
  },
  {
    id: 'faq-8',
    question: 'Do you provide website maintenance?',
    answer: 'We offer ongoing care and maintenance retainers covering security updates, performance checks, content refinements, and technical support as your business grows.',
  },
  {
    id: 'faq-9',
    question: 'Can you help my business generate leads?',
    answer: 'Yes. From conversion-focused page architecture and clear inquiry pathways to technical SEO and campaign landing pages, every site is engineered to turn visitors into qualified enquiries.',
  },
  {
    id: 'faq-10',
    question: 'How do I start a project with Magnora Studios?',
    answer: 'Click "Contact Us" or send a brief via our inquiry form. Our team responds within 24 hours to schedule a short discovery call and share a tailored roadmap and estimate.',
  },
];

