export interface ClientDeliverableMetric {
  label: string;
  value: string;
}

export interface ClientFolderItem {
  id: string;
  number: string;
  client: string;
  category: string;
  year: string;
  folderColor: string;
  tabColor: string;
  accentColor: string;
  summary: string;
  deliverables: string[];
  metrics: ClientDeliverableMetric[];
  previews: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface HatTab {
  id: 'social-media' | 'whatsapp' | 'paid-campaigns';
  number: string;
  label: string;
  shortDesc: string;
  anchorId: string;
}

export interface CaseAchievement {
  metric: string;
  label: string;
  detail: string;
}

export interface CaseGalleryImage {
  src: string;
  alt: string;
  title: string;
  tag: string;
}

export interface CaseStudyData {
  id: string;
  hatId: HatTab['id'];
  caseNumber: string;
  hatBadge: string;
  title: string;
  subtitle: string;
  portraitSrc: string;
  portraitAlt: string;
  accentHex: string;
  highlightBanner?: {
    prefix: string;
    targetNumber: number;
    suffix: string;
    headline: string;
    subtext: string;
  };
  achievements: CaseAchievement[];
  galleryImages: CaseGalleryImage[];
}

export interface SoftwareTool {
  name: string;
  alias?: string;
  category: 'CRM & Automation' | 'Ads & Social' | 'Analytics & Productivity';
  logoSrc: string;
  brandColor: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  linkedinHighlight: string;
}

/**
 * Swap asset paths here or overwrite files in `public/assets/` without touching layout code.
 */
export const PORTFOLIO_ASSETS = {
  portraits: {
    socialMedia: '/assets/hat-social-portrait.png',
    whatsapp: '/assets/hat-whatsapp-portrait.png',
    paidCampaigns: '/assets/hat-social-portrait.png',
  },
  case1Gallery: Array.from({ length: 8 }, (_, idx) => `/assets/case1-work-${idx + 1}.png`),
  case2Gallery: Array.from({ length: 8 }, (_, idx) => `/assets/case2-work-${idx + 1}.png`),
} as const;

export const CLIENT_FOLDERS: ClientFolderItem[] = [
  {
    id: 'bts-2026',
    number: '01',
    client: 'BTS 2026 Summit',
    category: 'WhatsApp & Lifecycle',
    year: '2026',
    folderColor: '#1E142B',
    tabColor: '#B600A8',
    accentColor: '#E879F9',
    summary:
      'End-to-end WhatsApp broadcast architecture, automated lead qualification flows, and countdown nudges across 75+ targeted campaigns.',
    deliverables: [
      '75+ Segmented Broadcasts',
      'Automated Drip Sequences',
      'Event Reminder & RSVP Flows',
      'Lead Scoring via Interakt',
    ],
    metrics: [
      { label: 'Campaigns Shipped', value: '75+' },
      { label: 'Avg. Open Rate', value: '68%' },
      { label: 'Conversion Lift', value: '3.1x' },
    ],
    previews: [
      {
        src: '/assets/client-work/bts-2026-1.png',
        alt: 'BTS 2026 Broadcast Sequence',
        caption: 'Multi-tier Launch Broadcast',
      },
      {
        src: '/assets/client-work/bts-2026-2.png',
        alt: 'BTS 2026 RSVP Automation',
        caption: 'One-Tap Event RSVP Flow',
      },
      {
        src: '/assets/client-work/bts-2026-3.png',
        alt: 'BTS 2026 Retention Funnel',
        caption: 'Post-Registration Nurture',
      },
    ],
  },
  {
    id: 'aura-botanics',
    number: '02',
    client: 'Aura Botanics',
    category: 'Social Media Growth',
    year: '2025',
    folderColor: '#10221C',
    tabColor: '#10B981',
    accentColor: '#34D399',
    summary:
      'Built an organic short-form content engine combining aesthetic carousels, creator collabs, and hook-driven Reels to scale community engagement.',
    deliverables: [
      'Reels Content Calendar',
      'Educational Carousel System',
      'UGC & Creator Seeding',
      'Community Story Polls',
    ],
    metrics: [
      { label: 'Engagement Growth', value: '+185%' },
      { label: 'Organic Reach', value: '1.2M+' },
      { label: 'Follower Scaling', value: '2.4x' },
    ],
    previews: [
      {
        src: '/assets/client-work/aura-botanics-1.png',
        alt: 'Aura Botanics Reel Hook',
        caption: 'Viral Ingredient Story Reel',
      },
      {
        src: '/assets/client-work/aura-botanics-2.png',
        alt: 'Aura Botanics Carousel',
        caption: 'High-Save Skincare Carousel',
      },
      {
        src: '/assets/client-work/aura-botanics-3.png',
        alt: 'Aura Botanics Launch',
        caption: 'Serum Drop Countdown',
      },
    ],
  },
  {
    id: 'finedge-labs',
    number: '03',
    client: 'FinEdge Labs',
    category: 'Performance & CRM',
    year: '2025',
    folderColor: '#111A2E',
    tabColor: '#3B82F6',
    accentColor: '#60A5FA',
    summary:
      'Bridged Meta Business Suite acquisition funnels with automated GetResponse and MetroLeads nurture tracks for lower CAC.',
    deliverables: [
      'Meta Lead Gen Funnels',
      'CRM Lead Routing',
      'Email Drip Sequences',
      'Power BI Attribution Board',
    ],
    metrics: [
      { label: 'Cost Per Lead', value: '-34%' },
      { label: 'Qualified Demos', value: '420+' },
      { label: 'Funnel ROAS', value: '3.6x' },
    ],
    previews: [
      {
        src: '/assets/client-work/finedge-labs-1.png',
        alt: 'FinEdge Ad Creative',
        caption: 'Static & Motion Ad Variants',
      },
      {
        src: '/assets/client-work/finedge-labs-2.png',
        alt: 'FinEdge Email Nurture',
        caption: '7-Day Onboarding Sequence',
      },
      {
        src: '/assets/client-work/finedge-labs-3.png',
        alt: 'FinEdge Reporting',
        caption: 'Weekly Power BI Funnel View',
      },
    ],
  },
  {
    id: 'kala-studio',
    number: '04',
    client: 'Kala Studio',
    category: 'Brand Storytelling',
    year: '2025',
    folderColor: '#261810',
    tabColor: '#F97316',
    accentColor: '#FB923C',
    summary:
      'Repositioned a boutique design house with cohesive social narratives, founder storytelling, and launch-week community activations.',
    deliverables: [
      'Brand Voice Playbook',
      'Founder Thought Leadership',
      'Drop Campaign Visuals',
      'Newsletter Editorial',
    ],
    metrics: [
      { label: 'Profile Visits', value: '+210%' },
      { label: 'Inbound Inquiries', value: '3.0x' },
      { label: 'Save-to-Reach', value: '5.1%' },
    ],
    previews: [
      {
        src: '/assets/client-work/kala-studio-1.png',
        alt: 'Kala Studio Visual Grid',
        caption: 'Editorial Feed Architecture',
      },
      {
        src: '/assets/client-work/kala-studio-2.png',
        alt: 'Kala Studio Newsletter',
        caption: 'Mailchimp Collector Issue',
      },
      {
        src: '/assets/client-work/kala-studio-3.png',
        alt: 'Kala Studio Launch',
        caption: 'Collection Teaser Series',
      },
    ],
  },
  {
    id: 'urbanroast',
    number: '05',
    client: 'UrbanRoast Co.',
    category: 'Community & Retention',
    year: '2025',
    folderColor: '#242010',
    tabColor: '#EAB308',
    accentColor: '#FACC15',
    summary:
      'Turned first-time cafe shoppers into repeat subscribers using interactive WhatsApp loyalty drops and hyper-local Reels.',
    deliverables: [
      'WhatsApp Loyalty Club',
      'Hyper-Local Reel Series',
      'Seasonal Menu Campaigns',
      'Retention Email Flows',
    ],
    metrics: [
      { label: 'Repeat Orders', value: '+46%' },
      { label: 'Club Signups', value: '4.5K' },
      { label: 'Promo CTR', value: '49%' },
    ],
    previews: [
      {
        src: '/assets/client-work/urbanroast-1.png',
        alt: 'UrbanRoast Loyalty Flow',
        caption: 'VIP Brew Drop Template',
      },
      {
        src: '/assets/client-work/urbanroast-2.png',
        alt: 'UrbanRoast Reel',
        caption: 'Behind-the-Roast Short',
      },
      {
        src: '/assets/client-work/urbanroast-3.png',
        alt: 'UrbanRoast Offer Card',
        caption: 'Weekend Flash Broadcast',
      },
    ],
  },
  {
    id: 'novafit',
    number: '06',
    client: 'NovaFit Club',
    category: '360° Launch Campaign',
    year: '2026',
    folderColor: '#1E1426',
    tabColor: '#A855F7',
    accentColor: '#C084FC',
    summary:
      'Orchestrated an omnichannel challenge launch syncing Meta ads, influencer reels, and automated WhatsApp accountability check-ins.',
    deliverables: [
      'Omnichannel Launch Plan',
      'Paid + Organic Creative',
      'WhatsApp Challenge Bot',
      'Post-Campaign Analytics',
    ],
    metrics: [
      { label: 'Challenge Signups', value: '2,800+' },
      { label: 'Completion Rate', value: '74%' },
      { label: 'Blended ROAS', value: '4.2x' },
    ],
    previews: [
      {
        src: '/assets/client-work/novafit-1.png',
        alt: 'NovaFit Challenge Hero',
        caption: '21-Day Challenge Launch',
      },
      {
        src: '/assets/client-work/novafit-2.png',
        alt: 'NovaFit Check-in Bot',
        caption: 'Daily WhatsApp Nudge',
      },
      {
        src: '/assets/client-work/novafit-3.png',
        alt: 'NovaFit Recap',
        caption: 'Community Transformation Grid',
      },
    ],
  },
];

export const HAT_TABS: HatTab[] = [
  {
    id: 'social-media',
    number: 'Hat 01',
    label: 'Social Media Marketing',
    shortDesc: 'Storytelling, Reels & organic community momentum',
    anchorId: 'case-social-media',
  },
  {
    id: 'whatsapp',
    number: 'Hat 02',
    label: 'WhatsApp Marketing',
    shortDesc: '75+ high-converting broadcasts & drip automations',
    anchorId: 'case-whatsapp',
  },
  {
    id: 'paid-campaigns',
    number: 'Hat 03',
    label: 'Paid Campaigns',
    shortDesc: 'Meta acquisition funnels, testing & ROAS scaling',
    anchorId: 'case-paid-campaigns',
  },
];

export const CASE_STUDIES: CaseStudyData[] = [
  {
    id: 'case-social-media',
    hatId: 'social-media',
    caseNumber: 'CASE 01',
    hatBadge: 'Social Media Hat',
    title: 'The Social Media Hat',
    subtitle:
      'Turning passive scrollers into an active, loyal brand community through thumb-stopping Reels, save-worthy carousels, and trend-agile storytelling.',
    portraitSrc: PORTFOLIO_ASSETS.portraits.socialMedia,
    portraitAlt: 'Anubhi wearing the Social Media Marketing hat',
    accentHex: '#B600A8',
    achievements: [
      {
        metric: '+185%',
        label: 'Organic Engagement Growth',
        detail:
          'Redesigned content pillars around high-retention hooks, interactive story loops, and community-led formats across Instagram & LinkedIn.',
      },
      {
        metric: '2.4x',
        label: 'Follower Scaling in 6 Months',
        detail:
          'Built repeatable weekly Reel + carousel workflows that compounded organic discovery without relying on boosted posts.',
      },
      {
        metric: '1.2M+',
        label: 'Cumulative Viral Reach',
        detail:
          'Shipped creator collabs and timely trend remixes that drove consistent shareability and high profile-to-link clicks.',
      },
    ],
    galleryImages: [
      { src: PORTFOLIO_ASSETS.case1Gallery[0], alt: 'Viral Hook Reel Series', title: 'Viral Hook Reel Series', tag: 'Reels' },
      { src: PORTFOLIO_ASSETS.case1Gallery[1], alt: 'Brand Storytelling Carousel', title: 'Storytelling Carousel', tag: 'Carousel' },
      { src: PORTFOLIO_ASSETS.case1Gallery[2], alt: 'Product Launch Countdown', title: 'Launch Countdown', tag: 'Campaign' },
      { src: PORTFOLIO_ASSETS.case1Gallery[3], alt: 'Interactive Story Polls', title: 'Interactive Story Loop', tag: 'Stories' },
      { src: PORTFOLIO_ASSETS.case1Gallery[4], alt: 'Creator Collab Spotlight', title: 'Creator UGC Grid', tag: 'UGC' },
      { src: PORTFOLIO_ASSETS.case1Gallery[5], alt: 'Audio-First Trend Remix', title: 'Trend Audio Remix', tag: 'Short-Form' },
      { src: PORTFOLIO_ASSETS.case1Gallery[6], alt: 'Relatable Community Post', title: 'Community Feed Post', tag: 'Engagement' },
      { src: PORTFOLIO_ASSETS.case1Gallery[7], alt: 'Monthly Social Audit Deck', title: 'Performance Recap', tag: 'Analytics' },
    ],
  },
  {
    id: 'case-whatsapp',
    hatId: 'whatsapp',
    caseNumber: 'CASE 02',
    hatBadge: 'WhatsApp Marketing Hat',
    title: 'The WhatsApp Marketing Hat',
    subtitle:
      'Engineering conversational marketing funnels that feel personal at scale—from instant lead qualification to high-intent event broadcasts.',
    portraitSrc: PORTFOLIO_ASSETS.portraits.whatsapp,
    portraitAlt: 'Anubhi wearing the WhatsApp Marketing hat',
    accentHex: '#25D366',
    highlightBanner: {
      prefix: 'HANDLED ',
      targetNumber: 75,
      suffix: '+',
      headline: 'CAMPAIGNS FOR BTS 2026',
      subtext: 'End-to-end segmentation, template approvals, automated follow-ups & live conversion tracking.',
    },
    achievements: [
      {
        metric: '68%',
        label: 'Avg. Broadcast Open Rate',
        detail:
          'Crafted crisp, value-first conversational copy with rich media headers and interactive quick-reply buttons that beat email benchmarks.',
      },
      {
        metric: '3.1x',
        label: 'Automated Drip Conversion Lift',
        detail:
          'Designed behavior-triggered Interakt drip journeys that nurtured warm inquiries into booked calls and event registrations.',
      },
      {
        metric: '12,000+',
        label: 'Leads Nurtured Across Flows',
        detail:
          'Connected CRM lead capture directly into segmented WhatsApp tags for zero-leakage follow-up within minutes.',
      },
    ],
    galleryImages: [
      { src: PORTFOLIO_ASSETS.case2Gallery[0], alt: 'BTS 2026 Broadcast Sequence', title: 'BTS 2026 Broadcast', tag: 'Broadcast' },
      { src: PORTFOLIO_ASSETS.case2Gallery[1], alt: 'Automated Lead Welcome Bot', title: 'Lead Welcome Flow', tag: 'Automation' },
      { src: PORTFOLIO_ASSETS.case2Gallery[2], alt: 'VIP Seat Alert Template', title: 'VIP Seat Reminder', tag: 'BTS 2026' },
      { src: PORTFOLIO_ASSETS.case2Gallery[3], alt: 'Cart & Checkout Recovery Nudge', title: 'Recovery Nudge', tag: 'Conversion' },
      { src: PORTFOLIO_ASSETS.case2Gallery[4], alt: 'Interactive Catalog Menu', title: 'Interactive Menu', tag: 'Catalog' },
      { src: PORTFOLIO_ASSETS.case2Gallery[5], alt: 'One-Tap Webinar RSVP Flow', title: 'One-Tap RSVP Flow', tag: 'Events' },
      { src: PORTFOLIO_ASSETS.case2Gallery[6], alt: 'Post-Event Feedback Loop', title: 'Feedback Survey Bot', tag: 'Retention' },
      { src: PORTFOLIO_ASSETS.case2Gallery[7], alt: 'Segmented Retargeting Blast', title: 'Segmented Retarget', tag: 'CRM' },
    ],
  },
];

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    name: 'Interakt',
    alias: 'Interkart',
    category: 'CRM & Automation',
    logoSrc: '/assets/logos/interakt.svg',
    brandColor: '#00C48C',
    description: 'WhatsApp Business API broadcasts, drip flows & shared team inbox',
  },
  {
    name: 'MetroLeads',
    category: 'CRM & Automation',
    logoSrc: '/assets/logos/metroleads.svg',
    brandColor: '#6366F1',
    description: 'Lead capture pipelines, CRM tagging & sales handoff automation',
  },
  {
    name: 'GetResponse',
    category: 'CRM & Automation',
    logoSrc: '/assets/logos/getresponse.svg',
    brandColor: '#00BAFF',
    description: 'Automated email workflows, landing pages & conversion funnels',
  },
  {
    name: 'Mailchimp',
    category: 'CRM & Automation',
    logoSrc: '/assets/logos/mailchimp.svg',
    brandColor: '#FFE01B',
    description: 'Audience segmentation, A/B tested newsletters & lifecycle drips',
  },
  {
    name: 'Meta Business Suite',
    category: 'Ads & Social',
    logoSrc: '/assets/logos/meta-business-suite.svg',
    brandColor: '#0081FB',
    description: 'Meta Ads Manager, Instagram/FB scheduling & audience insights',
  },
  {
    name: 'Power BI',
    category: 'Analytics & Productivity',
    logoSrc: '/assets/logos/power-bi.svg',
    brandColor: '#F2C811',
    description: 'Interactive campaign attribution & multi-channel ROI dashboards',
  },
  {
    name: 'Microsoft Excel',
    category: 'Analytics & Productivity',
    logoSrc: '/assets/logos/excel.svg',
    brandColor: '#107C41',
    description: 'Cohort analysis, UTM tracking sheets & media budget modeling',
  },
  {
    name: 'Microsoft Word',
    category: 'Analytics & Productivity',
    logoSrc: '/assets/logos/word.svg',
    brandColor: '#185ABD',
    description: 'Campaign briefs, messaging playbooks & executive reports',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Anubhi has a rare instinct for pairing scroll-stopping creative with disciplined CRM execution. During BTS 2026, she calmly orchestrated 75+ WhatsApp campaigns without missing a single deadline or segment nuance.',
    name: 'Rohan Malhotra',
    role: 'Head of Growth',
    company: 'BTS 2026 Initiative',
    rating: 5,
    linkedinHighlight: 'WhatsApp & Lifecycle',
  },
  {
    id: 't2',
    quote:
      'From structuring our Meta Business Suite calendar to turning raw product stories into high-saving Reels, Anubhi brought immediate clarity and momentum. Our organic engagement nearly tripled in two quarters.',
    name: 'Meera Nair',
    role: 'Founder & Creative Director',
    company: 'Aura Botanics',
    rating: 5,
    linkedinHighlight: 'Social Media Strategy',
  },
  {
    id: 't3',
    quote:
      'What sets Anubhi apart is how seamlessly she switches hats—one hour she is scripting a hook, the next she is building a Power BI funnel view or auditing Interakt reply rates. True 360-degree ownership.',
    name: 'Kabir Deshmukh',
    role: 'Marketing Lead',
    company: 'FinEdge Labs',
    rating: 5,
    linkedinHighlight: '360° Execution',
  },
  {
    id: 't4',
    quote:
      'Her retention flows across GetResponse and WhatsApp turned seasonal buyers into repeat community members. Reliable, data-literate, and deeply tuned in to what actually makes people click.',
    name: 'Sanya Kapoor',
    role: 'Brand Manager',
    company: 'UrbanRoast Co.',
    rating: 5,
    linkedinHighlight: 'CRM & Retention',
  },
];
