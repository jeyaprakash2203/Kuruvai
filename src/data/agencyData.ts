export type ServiceCategory = 'all' | 'seo' | 'ads' | 'social-content' | 'web-leads';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  iconName:
    | 'MapPin'
    | 'Globe'
    | 'Store'
    | 'Target'
    | 'Megaphone'
    | 'Share2'
    | 'SearchCheck'
    | 'FileText'
    | 'Gauge'
    | 'TrendingUp';
  description: string;
  benefits: string[];
}

export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface LocationTarget {
  name: string;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Kuruvai Technology',
  category: 'SEO & Digital Marketing Company',
  tagline: 'Your Digital Growth Partner – Locally & Globally.',
  logoUrl: '/assets/aistudio/kuruvai_technology_logo_under_300kb_5f9512a8.jpg',
  mainLocation: 'Guduvanchery, Tamil Nadu, India',
  phoneDisplay: '+91 8428180070',
  phoneHref: 'tel:+918428180070',
  whatsappDisplay: '+91 8428180070',
  whatsappUrl: 'https://wa.me/918428180070',
  address:
    'Haveli Homed, Mahalakshmi Nagar, 3rd Extension, Guduvancheri, Nandivaram-Guduvancheri, Tamil Nadu 603202, India.',
  shortAddress: 'Haveli Homed, Mahalakshmi Nagar, 3rd Extension, Guduvancheri, Tamil Nadu 603202, India.',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Haveli+Homed+Mahalakshmi+Nagar+3rd+Extension+Guduvancheri+Tamil+Nadu+603202+India',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Haveli+Homed+Mahalakshmi+Nagar+3rd+Extension+Guduvancheri+Tamil+Nadu+603202+India&output=embed',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'local-seo-guduvanchery',
    number: '01',
    title: 'Local SEO in Guduvanchery',
    category: 'seo',
    iconName: 'MapPin',
    description:
      'Local customers search online before visiting a clinic, store, academy, or service office. As a dedicated SEO Company in Guduvanchery, Kuruvai Technology strengthens your neighborhood search presence across Guduvanchery and the Chennai South corridor. We align your website pages with regional search terms, build consistent local directory citations, structure location schema markup, and optimize on-page signals so nearby buyers find your business clearly when searching for products or services in Tamil Nadu.',
    benefits: [
      'Targeted keyword alignment for Guduvanchery and nearby suburbs',
      'Accurate business name, address, and phone citations across directories',
      'Location-focused service pages built to turn local searches into calls',
    ],
  },
  {
    id: 'international-seo',
    number: '02',
    title: 'International SEO',
    category: 'seo',
    iconName: 'Globe',
    description:
      'Businesses serving customers outside India require structured multi-regional search architecture rather than generic traffic tactics. Kuruvai Technology helps exporters, software companies, SaaS teams, and cross-border service providers reach global search audiences accurately. We configure country-specific URL structures, hreflang annotations, regional keyword strategies, and commercially relevant landing pages so search engines present the right content to prospective buyers across Asia, the Middle East, Europe, and North America.',
    benefits: [
      'Multi-region site structure and proper hreflang implementation',
      'Commercial keyword research tailored to international buyer intent',
      'Technical crawl governance for multi-country service and product catalogs',
    ],
  },
  {
    id: 'google-business-profile-optimization',
    number: '03',
    title: 'Google Business Profile Optimization',
    category: 'seo',
    iconName: 'Store',
    description:
      'Your Google Business Profile is often the first impression local customers see on Search and Google Maps. Our Google Business Profile Optimization in Guduvanchery ensures every detail of your listing is accurate, complete, and aligned with customer intent. We refine primary and secondary categories, structure service descriptions, guide authentic review management practices, and establish regular profile update workflows so local prospects can call, message, or request directions without friction.',
    benefits: [
      'Complete category, service catalog, and attribute configuration',
      'Consistent NAP details and service-area alignment for Tamil Nadu',
      'Practical review response and profile activity guidelines',
    ],
  },
  {
    id: 'google-ads-management',
    number: '04',
    title: 'Google Ads Management',
    category: 'ads',
    iconName: 'Target',
    description:
      'When your business needs immediate visibility for high-intent commercial searches, disciplined paid search makes every rupee accountable. As a practical Google Ads Agency in Guduvanchery, we build tightly grouped Search and Display campaigns focused on buyer intent rather than wasted broad clicks. Our team manages keyword match types, negative keyword lists, ad copy testing, call extensions, and conversion tracking so you know exactly which searches generate qualified phone inquiries and form leads.',
    benefits: [
      'High-intent Search campaign structuring with strict negative keyword filters',
      'Proper conversion tracking for calls, WhatsApp clicks, and lead forms',
      'Clear ad spend pacing and transparent cost-per-lead reporting',
    ],
  },
  {
    id: 'meta-ads-facebook-instagram',
    number: '05',
    title: 'Meta Ads – Facebook & Instagram Advertising',
    category: 'ads',
    iconName: 'Megaphone',
    description:
      'Facebook and Instagram remain essential channels for building demand and capturing leads across both local neighborhoods and broader regional markets. Kuruvai Technology plans and manages Meta Ads campaigns tailored to your audience demographics, interests, and geographic radius around Guduvanchery or globally. We pair clean ad creatives and concise persuasive copy with lead forms, WhatsApp click-to-chat campaigns, and retargeting funnels designed to convert cold viewers into genuine business inquiries.',
    benefits: [
      'Geo-targeted campaigns reaching audiences in Guduvanchery and beyond',
      'Direct-to-WhatsApp and instant lead form campaign configurations',
      'Structured creative testing across Feeds, Stories, and Reels placements',
    ],
  },
  {
    id: 'social-media-marketing',
    number: '06',
    title: 'Social Media Marketing',
    category: 'social-content',
    iconName: 'Share2',
    description:
      'Consistent, credible social media communication builds familiarity and trust long before a customer makes an inquiry. Kuruvai Technology manages your brand presence across Instagram, Facebook, and LinkedIn with organized content calendars, clean visual layouts, and educational posts tailored to your industry. Instead of posting random filler graphics, we highlight your core services, answer buyer questions, and maintain an active digital voice that supports both local discovery and long-term brand recall.',
    benefits: [
      'Structured monthly editorial calendars aligned with business goals',
      'Consistent visual branding across Instagram, Facebook, and LinkedIn',
      'Audience-focused captions crafted for engagement and service awareness',
    ],
  },
  {
    id: 'website-seo-optimization',
    number: '07',
    title: 'Website SEO Optimization',
    category: 'seo',
    iconName: 'SearchCheck',
    description:
      'Even strong services struggle to rank if a website has broken metadata, duplicate pages, or unclear information hierarchy. Our Website SEO Services in Guduvanchery evaluate every technical and on-page factor affecting crawlability and search relevance. We refine title tags, meta descriptions, heading hierarchies, internal link architecture, image alt attributes, XML sitemaps, and Schema.org structured data so search engines understand your offerings clearly and match them to relevant queries.',
    benefits: [
      'Clean title tags, meta descriptions, and semantic H1–H3 structure',
      'Crawlable XML sitemaps, robots.txt configuration, and structured data',
      'Strategic internal linking and descriptive image alt text optimization',
    ],
  },
  {
    id: 'content-marketing',
    number: '08',
    title: 'Content Marketing',
    category: 'social-content',
    iconName: 'FileText',
    description:
      'Helpful, original content answers the exact questions your buyers ask before choosing a vendor or service provider. Kuruvai Technology develops clear, human-written service pages, local landing copy, FAQs, and educational articles grounded in real keyword research. Every piece of content avoids empty fluff and keyword stuffing, focusing instead on explaining your solutions clearly, establishing subject credibility, and guiding readers naturally toward contacting your team.',
    benefits: [
      'Original, search-informed copy written for real human buyers',
      'Service pages and FAQ sections structured around buyer questions',
      'Zero keyword stuffing with natural regional and industry relevance',
    ],
  },
  {
    id: 'website-performance-optimization',
    number: '09',
    title: 'Website Performance Optimization',
    category: 'web-leads',
    iconName: 'Gauge',
    description:
      'Slow pages and layout shifts frustrate mobile visitors and reduce both ad conversion rates and organic search quality signals. Our Website Performance Optimization service improves Core Web Vitals, asset compression, script loading behavior, and responsive layout stability across phones, tablets, and desktops. By streamlining oversized images, trimming unnecessary scripts, and refining mobile usability, we help your site load smoothly even on standard mobile data connections.',
    benefits: [
      'Core Web Vitals improvements for faster mobile and desktop loading',
      'Optimized image sizing, modern formats, and clean asset delivery',
      'Mobile-first responsive layout tuning and accessible interactive controls',
    ],
  },
  {
    id: 'lead-generation',
    number: '10',
    title: 'Lead Generation',
    category: 'web-leads',
    iconName: 'TrendingUp',
    description:
      'Traffic alone never pays the bills unless visitors turn into measurable sales conversations. Kuruvai Technology designs end-to-end Lead Generation systems combining search visibility, targeted Google and Meta advertising, focused landing pages, and friction-free contact paths. From click-to-call buttons and WhatsApp inquiry flows to validated consultation forms, we refine every touchpoint between first search impression and inquiry submission so your business captures higher-quality leads.',
    benefits: [
      'Conversion-oriented landing layouts with clear call and WhatsApp actions',
      'Coordinated organic search and paid acquisition funnels',
      'Tracking setup to measure calls, form inquiries, and campaign ROI',
    ],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'local-market',
    number: '01',
    title: 'Local Market Understanding',
    description:
      'Operating directly from Guduvanchery, we understand how customers across the GST Road corridor, Chengalpattu district, and South Chennai search, compare options, and contact local service providers.',
  },
  {
    id: 'custom-seo',
    number: '02',
    title: 'Customized SEO Strategies',
    description:
      'Every industry has distinct competition and buyer behavior. We build tailored roadmaps around your actual services, service areas, and growth capacity rather than applying rigid templates.',
  },
  {
    id: 'technical-web',
    number: '03',
    title: 'Technical Website Optimization',
    description:
      'From clean semantic HTML5 and structured Schema.org data to mobile loading speed and crawl health, we fix the underlying technical foundations that support long-term search visibility.',
  },
  {
    id: 'gbp-opt',
    number: '04',
    title: 'Google Business Profile Optimization',
    description:
      'We structure your business categories, local service listings, address consistency, and customer interaction guidelines so nearby searchers can find and contact you easily on Maps.',
  },
  {
    id: 'transparent-reporting',
    number: '05',
    title: 'Transparent Reporting & Honest Expectations',
    description:
      'We provide clear monthly reporting on traffic, search impressions, ad spend, and inquiry actions. We never make unrealistic promises or fake guarantees about fixed Google ranking positions.',
  },
  {
    id: 'local-global',
    number: '06',
    title: 'Local and International Marketing Support',
    description:
      'Whether you serve customers within a 10 km radius of Guduvanchery or market B2B and digital services to overseas buyers, our team structures campaigns across local and international markets.',
  },
  {
    id: 'lead-focused',
    number: '07',
    title: 'Lead-Focused Digital Marketing',
    description:
      'Every SEO update, ad campaign, and landing page improvement is built around practical business outcomes—phone calls, WhatsApp conversations, and qualified consultation requests.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Website & SEO Audit',
    description:
      'We inspect your website structure, page speed, mobile usability, indexing status, Google Business Profile completeness, and existing ad setup to identify high-priority gaps.',
  },
  {
    step: '02',
    title: 'Keyword Research & Strategy',
    description:
      'We research how real buyers search for your services locally in Guduvanchery or internationally, mapping commercial keywords and audience segments to clear campaign priorities.',
  },
  {
    step: '03',
    title: 'SEO Implementation & Marketing',
    description:
      'Our team executes on-page SEO updates, technical performance fixes, local citation alignment, content improvements, and targeted Google Ads or Meta Ads campaigns.',
  },
  {
    step: '04',
    title: 'Performance Monitoring & Reporting',
    description:
      'We track search visibility, click-through behavior, call and form conversions, and campaign spend continuously, sharing clear reports and next-step refinements every month.',
  },
];

export const TARGET_LOCATIONS: LocationTarget[] = [
  {
    name: 'Guduvanchery',
    note: 'Primary office hub and main local SEO focus area along GST Road (NH32).',
  },
  {
    name: 'Nandivaram',
    note: 'Local business visibility, clinic, retail, and residential service search targeting.',
  },
  {
    name: 'Urapakkam',
    note: 'Growing commercial corridor for showrooms, healthcare, and local services.',
  },
  {
    name: 'Potheri',
    note: 'Educational, student-focused, retail, and local hospitality digital outreach.',
  },
  {
    name: 'Vandalur',
    note: 'Strategic gateway connecting outer ring corridors and regional search traffic.',
  },
  {
    name: 'Maraimalai Nagar',
    note: 'Industrial, manufacturing, B2B suppliers, and local enterprise SEO support.',
  },
  {
    name: 'Singaperumal Koil',
    note: 'Industrial belt, logistics, real estate, and regional service marketing.',
  },
  {
    name: 'Chengalpattu',
    note: 'District-wide search visibility for healthcare, education, and commercial brands.',
  },
  {
    name: 'Tambaram',
    note: 'High-density retail, medical, and service hub search & paid ad campaigns.',
  },
  {
    name: 'Chennai South',
    note: 'Broader South Chennai enterprise SEO, Meta Ads, and lead generation coverage.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services does Kuruvai Technology offer as an SEO Company in Guduvanchery?',
    answer:
      'Kuruvai Technology offers Local SEO in Guduvanchery, International SEO, Google Business Profile Optimization, Google Ads Management, Meta Ads (Facebook & Instagram Advertising), Social Media Marketing, Website SEO Optimization, Content Marketing, Website Performance Optimization, and Lead Generation.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does SEO take to show measurable progress?',
    answer:
      'Search optimization builds steadily over time. Technical fixes and Google Business Profile refinements can improve visibility and listing accuracy within the first few weeks, while competitive organic keyword growth typically develops over 3 to 6 months depending on your industry, website history, and content quality. We avoid unrealistic ranking guarantees and focus on measurable progress.',
  },
  {
    id: 'faq-locations',
    question: 'Do you serve only Guduvanchery or nearby areas and global clients too?',
    answer:
      'Our office is located in Mahalakshmi Nagar, 3rd Extension, Guduvancheri, Tamil Nadu. We support local businesses across Guduvanchery, Nandivaram, Urapakkam, Potheri, Vandalur, Maraimalai Nagar, Singaperumal Koil, Chengalpattu, Tambaram, and Chennai South, as well as national and international companies.',
  },
  {
    id: 'faq-ads-seo',
    question: 'Should my business start with SEO, Google Ads, or Meta Ads?',
    answer:
      'If you need immediate inquiries while building long-term search authority, combining Google Ads or Meta Ads with Local SEO works effectively. During your free consultation, we review your website, target market, and budget to recommend the right starting mix.',
  },
];
