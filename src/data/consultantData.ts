export type ServiceId = 'seo' | 'social' | 'content' | 'email';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  name: string;
  shortLabel: string;
  headline: string;
  summary: string;
  deliverables: string[];
  cadence: string;
  outcomeMetric: string;
  visualType: 'seo' | 'social' | 'content' | 'email';
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  timeframe: string;
  services: ServiceId[];
  serviceLabels: string[];
  headlineMetric: string;
  secondaryMetric: string;
  summary: string;
  challenge: string;
  strategy: string[];
  results: { label: string; value: string; context: string }[];
  accentPattern: 'editorial' | 'funnel' | 'growth' | 'retention';
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  engagement: string;
  metric: string;
  quote: string;
  initials: string;
}

export interface FunnelStage {
  id: string;
  stage: string;
  label: string;
  objective: string;
  channels: string[];
  tactics: string;
  kpiTarget: string;
}

export interface RoadmapPhase {
  phase: string;
  window: string;
  title: string;
  focus: string[];
}

export const HERO_PORTRAIT_IMAGE =
  '/src/assets/images/sarah_hijab_cartoon_1797356735226.jpg';
export const ABOUT_WORKSPACE_IMAGE =
  '/src/assets/images/local_workspace_editorial_1797356736986.jpg';
export const CONTENT_STUDIO_IMAGE =
  '/src/assets/images/hijab_content_strategy_1797356737030.jpg';

export const WHATSAPP_NUMBER = '15550192834';
export const WHATSAPP_DISPLAY = '+1 (555) 019-2834';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Sarah, I'd like to discuss a digital marketing project for my brand."
)}`;
export const CONSULTANT_EMAIL = 'hello@sarahahmed.co';
export const CONSULTANT_WEBSITE = 'SARAHAHMED.CO';

export const HERO_METRICS = [
  { value: '+185%', label: 'Avg. Organic Traffic Growth in 6 Months' },
  { value: '4.1x', label: 'Blended Campaign Return on Ad & Content Spend' },
  { value: '38%', label: 'Average Email Open Rate Across Client Flows' },
  { value: '42+', label: 'B2B & Consumer Brands Scaled Since 2020' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    index: '01',
    name: 'Search Engine Optimization',
    shortLabel: 'SEO',
    headline: 'Compound organic visibility that captures high-intent buyers.',
    summary:
      'Full-stack technical SEO, topical authority mapping, and search-intent landing pages built to turn non-branded searches into qualified pipeline.',
    deliverables: [
      'Technical crawl diagnostics, Core Web Vitals & schema architecture',
      'Commercial & informational keyword cluster roadmaps',
      'On-page optimization, internal linking & SERP CTR testing',
      'Monthly Search Console & revenue attribution reporting',
    ],
    cadence: 'Weekly sprints · Monthly ranking & pipeline audits',
    outcomeMetric: '+140% to +260% non-branded organic traffic within 6 months',
    visualType: 'seo',
  },
  {
    id: 'social',
    index: '02',
    name: 'Social Media Management',
    shortLabel: 'Social Media',
    headline: 'Channel-native storytelling engineered for saves, shares, and trust.',
    summary:
      'End-to-end editorial calendars, short-form vertical video scripting, community management, and creator seeding across Instagram, LinkedIn, and TikTok.',
    deliverables: [
      'Monthly content pillars, hooks & short-form video storyboards',
      'Daily community engagement & DM lead routing workflows',
      'Micro-creator partnerships & UGC campaign direction',
      'Competitor benchmarking & hook-retention analytics',
    ],
    cadence: '3–5 weekly posts · Daily active community management',
    outcomeMetric: '3.2x average growth in qualified profile visits & saves',
    visualType: 'social',
  },
  {
    id: 'content',
    index: '03',
    name: 'Content Writing & Strategy',
    shortLabel: 'Content Writing',
    headline: 'Editorial authority that differentiates your voice and converts readers.',
    summary:
      'Research-backed long-form guides, high-converting website copy, founder LinkedIn ghostwriting, and case studies written with zero filler.',
    deliverables: [
      'Brand voice guidelines & conversion messaging matrix',
      'SEO pillar articles, comparison pages & product briefs',
      'High-converting homepage & service landing page copy',
      'Customer case studies built around quantifiable ROI',
    ],
    cadence: '4–8 long-form assets / month · Brand-matched editorial QA',
    outcomeMetric: '2.4x higher landing page conversion vs. baseline copy',
    visualType: 'content',
  },
  {
    id: 'email',
    index: '04',
    name: 'Email & Lifecycle Marketing',
    shortLabel: 'Email Marketing',
    headline: 'Automated revenue flows and newsletters subscribers actually read.',
    summary:
      'Segmented lifecycle journeys in Klaviyo and HubSpot—from welcome sequences and abandoned cart recovery to weekly editorial retention campaigns.',
    deliverables: [
      'Welcome, post-purchase, win-back & browse abandonment flows',
      'List hygiene, domain warm-up & DMARC/SPF deliverability setup',
      'Behavioral segmentation & split-tested subject lines',
      'Monthly campaign calendar & revenue-per-recipient tracking',
    ],
    cadence: 'Automated 24/7 flows · 2–4 targeted campaigns weekly',
    outcomeMetric: '28%–36% of total store or pipeline revenue driven by email',
    visualType: 'email',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'velour-botanicals',
    title: 'Organic Search & Lifecycle Scale for D2C Skincare',
    client: 'Velour Botanicals',
    industry: 'D2C Beauty & Skincare',
    timeframe: '6 Months',
    services: ['seo', 'email', 'content'],
    serviceLabels: ['SEO', 'Email Marketing', 'Content Writing'],
    headlineMetric: '+215% Organic Traffic',
    secondaryMetric: '$148K Email Revenue',
    summary:
      'Rebuilt collection page SEO architecture and launched a 5-part Klaviyo welcome & replenishment sequence to reduce paid ad dependency.',
    challenge:
      'Velour Botanicals relied on Meta ads for 82% of revenue, facing rising acquisition costs and a 1.1% repeat purchase rate within 60 days.',
    strategy: [
      'Restructured 38 product & concern landing pages around high-intent skincare ingredient queries.',
      'Published 18 dermatologist-reviewed educational guides with embedded quiz CTAs.',
      'Designed segmented Klaviyo flows: Skin-Type Welcome, Replenishment Reminder (Day 42), and VIP Early Access.',
    ],
    results: [
      { label: 'Organic Sessions', value: '+215%', context: 'From 14K to 44.1K monthly visits' },
      { label: 'Email Revenue Share', value: '34%', context: '$148,000 attributed in Q3–Q4' },
      { label: 'Repeat Purchase Rate', value: '29.4%', context: 'Up from 11.2% baseline' },
    ],
    accentPattern: 'retention',
    image: '/src/assets/images/case_skincare_botanicals_1797356555760.jpg',
    imageAlt: 'Minimalist botanical skincare serum bottles on travertine stone',
  },
  {
    id: 'kestrel-cloud',
    title: 'B2B Search Engine & Founder Content Pipeline',
    client: 'Kestrel Operations',
    industry: 'B2B SaaS · Supply Chain',
    timeframe: '5 Months',
    services: ['seo', 'content', 'social'],
    serviceLabels: ['SEO', 'Content Writing', 'Social Media'],
    headlineMetric: '+164% Qualified Demos',
    secondaryMetric: '28 Page-1 Keywords',
    summary:
      'Replaced generic top-of-funnel blog posts with bottom-funnel comparison hubs and executive LinkedIn storytelling.',
    challenge:
      'Despite strong product retention, Kestrel had minimal non-branded search footprint and stalled inbound demo velocity.',
    strategy: [
      'Built 12 competitor comparison and integration landing pages targeting mid-market operations buyers.',
      'Created a weekly founder LinkedIn cadence translating customer workflows into actionable frameworks.',
      'Overhauled homepage value proposition and interactive ROI proof blocks.',
    ],
    results: [
      { label: 'Inbound SQL Demos', value: '+164%', context: '48 qualified demos/month average' },
      { label: 'Top-3 Rankings', value: '28 Terms', context: 'High-intent commercial keywords' },
      { label: 'LinkedIn Impressions', value: '410K', context: 'Organic reach over 20 weeks' },
    ],
    accentPattern: 'growth',
    image: '/src/assets/images/local_workspace_editorial_1797356736986.jpg',
    imageAlt: 'Editorial illustration of a sunlit digital marketing strategy workspace with search growth charts',
  },
  {
    id: 'maison-karim',
    title: 'Social Storytelling & Launch Funnel for Leather Atelier',
    client: 'Maison Karim',
    industry: 'Contemporary Luxury Retail',
    timeframe: '4 Months',
    services: ['social', 'email'],
    serviceLabels: ['Social Media', 'Email Marketing'],
    headlineMetric: '3.8x Launch ROI',
    secondaryMetric: '+19K Organic Followers',
    summary:
      'Directed a tactile Reels & Pinterest editorial system paired with a private waitlist email drop that sold out the autumn capsule.',
    challenge:
      'Maison Karim struggled to translate bespoke craftsmanship into digital momentum ahead of their flagship seasonal collection.',
    strategy: [
      'Crafted a 3-pillar short-form video calendar: Atelier Craft, Styled Editorial Looks, and Materials Deep-Dives.',
      'Activated 14 micro-stylists with curated seeding kits and trackable UTM waitlist links.',
      'Executed a 72-hour tiered email launch sequence with VIP early access.',
    ],
    results: [
      { label: 'Capsule Sell-Through', value: '94%', context: 'Within first 10 days of launch' },
      { label: 'Instagram Reach', value: '3.4x', context: 'Average 42% save-to-reach growth' },
      { label: 'Waitlist Conversion', value: '46.2%', context: 'Open rate 54% on launch morning' },
    ],
    accentPattern: 'editorial',
    image: '/src/assets/images/case_leather_atelier_1797356555804.jpg',
    imageAlt: 'Burgundy structured leather handbag displayed on sculpted travertine pedestal',
  },
  {
    id: 'northstar-clinic',
    title: 'Local SEO & Patient Education Hub',
    client: 'Northstar Wellness Group',
    industry: 'Multi-Location Healthcare',
    timeframe: '6 Months',
    services: ['seo', 'content'],
    serviceLabels: ['SEO', 'Content Writing'],
    headlineMetric: '+190% Map & Web Bookings',
    secondaryMetric: '-38% Cost Per Lead',
    summary:
      'Consolidated regional clinic pages, standardized schema markup, and authored patient-first treatment guides.',
    challenge:
      'Four clinic locations competed against each other in local search results while paid search acquisition costs climbed.',
    strategy: [
      'Audited and rebuilt location-specific URLs with LocalBusiness & MedicalWebPage structured data.',
      'Authored 24 clear, plain-language service guides answering top patient consultation questions.',
      'Streamlined mobile booking CTAs above the fold across every high-traffic article.',
    ],
    results: [
      { label: 'Organic Bookings', value: '+190%', context: 'Across 4 regional clinics' },
      { label: 'Google Map Pack', value: '#1–#2', context: 'For 16 core treatment queries' },
      { label: 'Paid Acquisition Spend', value: '-38%', context: 'Reallocated to retention programs' },
    ],
    accentPattern: 'funnel',
    image: '/src/assets/images/hijab_content_strategy_1797356737030.jpg',
    imageAlt: 'Editorial cartoon illustration of a hijabi marketing strategist planning content and filming reels',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Nadia Al-Mansoor',
    role: 'Founder & CEO',
    company: 'Velour Botanicals',
    engagement: 'SEO & Klaviyo Retention · 6 Months',
    metric: '+215% Organic Traffic',
    quote:
      'Before working with Sarah, 80% of our sales depended on expensive paid ads. She rebuilt our search pages and email flows so methodically that organic and email now drive over half our monthly revenue.',
    initials: 'NA',
  },
  {
    id: 't2',
    name: 'Daniel Vance',
    role: 'VP of Marketing',
    company: 'Kestrel Operations',
    engagement: 'B2B Content & Search · 5 Months',
    metric: '+164% Qualified Demos',
    quote:
      'Sarah writes like she has sat inside our product meetings for years. Her comparison guides and LinkedIn strategy gave our sales team consistent inbound demos without bloating our ad budget.',
    initials: 'DV',
  },
  {
    id: 't3',
    name: 'Layla Karim',
    role: 'Creative Director',
    company: 'Maison Karim',
    engagement: 'Social Media & Launch Email · 4 Months',
    metric: '94% Launch Sell-Through',
    quote:
      'She understood our brand aesthetic from day one and paired it with real funnel discipline. Our autumn launch waitlist converted at 46%, selling out core silhouettes in ten days.',
    initials: 'LK',
  },
  {
    id: 't4',
    name: 'Dr. Omar Siddiqui',
    role: 'Managing Partner',
    company: 'Northstar Wellness Group',
    engagement: 'Local SEO & Content · 6 Months',
    metric: '+190% Organic Bookings',
    quote:
      'Every recommendation Sarah made was tied directly to patient bookings, not vanity traffic. Within four months all four clinics held top-three local search visibility.',
    initials: 'OS',
  },
];

export const BRAND_VOICE_SPECTRUM = [
  { left: 'Data-Led Rigor', right: 'Creative Storytelling', position: 62 },
  { left: 'Editorial Authority', right: 'Conversational Warmth', position: 38 },
  { left: 'Quick-Win Execution', right: 'Long-Term Compounding', position: 72 },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: '30 DAYS',
    window: 'Phase 01 · Audit & Foundation',
    title: 'Diagnose leaks & capture quick wins',
    focus: [
      'Full technical SEO, social channel & email deliverability audit',
      'High-intent messaging & conversion copy refresh',
      'Analytics & attribution tracking verification',
    ],
  },
  {
    phase: '60 DAYS',
    window: 'Phase 02 · Engine Deployment',
    title: 'Publish pillars & automate retention',
    focus: [
      'Launch keyword-clustered content hubs & landing pages',
      'Roll out 3–5x weekly short-form social & creator cadence',
      'Activate welcome, cart & post-purchase email flows',
    ],
  },
  {
    phase: '90 DAYS',
    window: 'Phase 03 · Scale & Compound',
    title: 'Double down on winning conversion paths',
    focus: [
      'A/B test headlines, email subject lines & offer framing',
      'Expand top-performing search clusters & PR backlinks',
      'Quarterly executive KPI review & next-quarter roadmap',
    ],
  },
];

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    id: 'awareness',
    stage: '01 · AWARENESS',
    label: 'Discovery & Search Capture',
    objective: 'Attract high-fit buyers searching for answers or discovering your brand organically.',
    channels: ['SEO Guides', 'Short-Form Reels', 'LinkedIn Thought Leadership'],
    tactics:
      'Publish search-validated problem guides and hook-driven short video narratives that earn saves, shares, and initial clicks.',
    kpiTarget: '+120% qualified top-of-funnel impressions',
  },
  {
    id: 'consideration',
    stage: '02 · CONSIDERATION',
    label: 'Authority & Comparison',
    objective: 'Build undeniable credibility while prospects evaluate alternatives.',
    channels: ['Comparison Pages', 'Case Studies', 'Welcome Email Series'],
    tactics:
      'Deliver proof-backed case studies, interactive lead magnets, and a 4-email educational sequence addressing real buyer objections.',
    kpiTarget: '38%–45% lead-to-consideration engagement',
  },
  {
    id: 'conversion',
    stage: '03 · CONVERSION',
    label: 'Direct Revenue & Inquiries',
    objective: 'Turn warm attention into booked calls, demos, or completed checkouts.',
    channels: ['Landing Page Copy', 'Abandoned Cart Flows', 'Offer Campaigns'],
    tactics:
      'Friction-free landing pages with adjacent social proof, clear pricing/scope framing, and urgent behavioral email triggers.',
    kpiTarget: '2.4x landing page conversion lift',
  },
  {
    id: 'retention',
    stage: '04 · RETENTION',
    label: 'LTV Expansion & Advocacy',
    objective: 'Transform first-time clients and buyers into repeat advocates.',
    channels: ['VIP Newsletters', 'Replenishment Flows', 'Referral Loops'],
    tactics:
      'Segmented post-purchase check-ins, loyalty drops, and editorial newsletters that keep lifetime value compounding.',
    kpiTarget: '30%+ repeat revenue & referral share',
  },
];
