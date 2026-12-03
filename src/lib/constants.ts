import { NavItem, Service, Review, TimelineItem } from '@/types';

export const SITE_CONFIG = {
  name: 'Sirajul',
  fullName: 'Sirajul Islam Sohag',
  title: 'Digital Marketing Consultant',
  description: 'Digital marketing consultant helping businesses generate leads, scale sales, and build their online presence through data-driven strategies.',
  email: 'sirajulislamshoag697@gmail.com',
  phone: '+880 1793859694',
  address: 'Dhaka, Bangladesh',
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/siraj',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sirajulislamsohag.com',
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || 'GTM-NJDTVNS8',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const TYPING_ROLES = [
  'Certified PPC Consultant',
  'Google Ads Specialist',
  'Performance Marketer',
  'Marketing Strategist',
  'Growth Consultant',
];

export const ORBIT_SKILLS = [
  { label: 'Google Ads', iconUrl: '/icons/googleads.svg', color: '#4285F4' },
  { label: 'Meta Ads', iconUrl: '/icons/meta.svg', color: '#0668E1' },
  { label: 'Google Analytics', iconUrl: '/icons/googleanalytics.svg', color: '#F59E0B' },
  { label: 'SEO', iconUrl: '/icons/google.svg', color: '#22C55E' },
  { label: 'Google Tag Manager', iconUrl: '/icons/googletagmanager.svg', color: '#246FDB' },
  { label: 'HubSpot', iconUrl: '/icons/hubspot.svg', color: '#FF7A59' },
];

export const STATS = [
  { label: 'Years Experience', value: 3, suffix: '+' },
  { label: 'Projects Completed', value: 200, suffix: '+' },
  { label: 'Happy Clients', value: 100, suffix: '+' },
  { label: 'Revenue Generated', value: 2.5, suffix: 'M+', prefix: '$' },
];

export const SERVICES: Service[] = [
  {
    id: 'google-ads',
    icon: 'Target',
    title: 'Google Ads Management',
    description: 'Data-driven Google Ads campaigns that maximize ROI. From Search to Performance Max, I optimize every dollar of your ad spend.',
    features: ['Search Campaigns', 'Performance Max', 'Display Network', 'YouTube Ads', 'Shopping Campaigns', 'Remarketing'],
  },
  {
    id: 'facebook-ads',
    icon: 'Megaphone',
    title: 'Facebook & Meta Ads',
    description: 'Strategic Facebook and Instagram advertising that reaches your ideal customers and drives conversions at scale.',
    features: ['Lead Generation', 'Conversion Campaigns', 'Retargeting', 'Lookalike Audiences', 'Creative Strategy', 'A/B Testing'],
  },
  {
    id: 'seo',
    icon: 'Search',
    title: 'SEO Optimization',
    description: 'Comprehensive SEO strategies that improve your organic rankings, drive qualified traffic, and build long-term visibility.',
    features: ['Technical SEO', 'On-Page Optimization', 'Content Strategy', 'Link Building', 'Local SEO', 'SEO Audits'],
  },
  {
    id: 'analytics',
    icon: 'BarChart3',
    title: 'Analytics & Tracking',
    description: 'Full-stack analytics setup with Google Analytics 4, Tag Manager, and conversion tracking for data-driven decisions.',
    features: ['GA4 Setup', 'GTM Implementation', 'Conversion Tracking', 'Custom Dashboards', 'Attribution Modeling', 'Data Analysis'],
  },
  {
    id: 'email-marketing',
    icon: 'Mail',
    title: 'Email Marketing',
    description: 'High-converting email campaigns and automation sequences that nurture leads and drive repeat purchases.',
    features: ['Campaign Strategy', 'Automation Flows', 'List Segmentation', 'A/B Testing', 'Template Design', 'Deliverability'],
  },
  {
    id: 'cro',
    icon: 'TrendingUp',
    title: 'Conversion Optimization',
    description: 'Data-backed CRO strategies that turn more visitors into customers through testing, analysis, and iterative improvements.',
    features: ['Landing Page Optimization', 'A/B Testing', 'Heat Map Analysis', 'User Journey Mapping', 'Funnel Optimization', 'UX Improvements'],
  },
];



export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: '2024',
    title: 'Senior Marketing Consultant',
    company: 'Freelance',
    description: 'Managing $500K+ monthly ad spend across Google & Meta for international clients. Specializing in e-commerce scaling and lead generation.',
  },
  {
    year: '2023',
    title: 'Digital Marketing Manager',
    company: 'Growth Agency',
    description: 'Led a team of 5 marketers, managed 30+ client accounts, and achieved average 4.2x ROAS across all campaigns.',
  },
  {
    year: '2022',
    title: 'PPC Specialist',
    company: 'Digital Studio',
    description: 'Specialized in Google Ads and Facebook Ads management. Reduced client CAC by 45% through data-driven optimization.',
  },
  {
    year: '2021',
    title: 'Marketing Executive',
    company: 'Startup Inc.',
    description: 'Built marketing infrastructure from ground up. Launched successful campaigns across multiple channels driving 300% growth.',
  },
  {
    year: '2020',
    title: 'Digital Marketing Intern',
    company: 'Agency Pro',
    description: 'Started career in digital marketing, learning the fundamentals of PPC, SEO, and analytics while managing small campaigns.',
  },
];

/**
 * Real LinkedIn recommendations (copied from Sirajul's LinkedIn profile).
 * Only edits: em dashes replaced with commas, markdown asterisks removed, one typo fixed.
 * Never add invented or paraphrased reviews here.
 */
export const LINKEDIN_RECOMMENDATIONS_URL =
  'https://www.linkedin.com/in/sirajul-islam-sohag-04996428a/details/recommendations/';

export const REVIEWS: Review[] = [
  {
    id: 'rec-jubaer-hasan',
    photo: '/reviews/jubaer-hasan.webp',
    name: 'Jubaer Hasan',
    role: 'Founder & CEO',
    company: 'JuvioX',
    relationship: 'Client',
    date: 'Aug 25, 2026',
    text: "Sirajul has been working with my agency for more than a year, and during this time, we've achieved some excellent results together. He has a strong understanding of the complete Google Ads process, from analyzing the landing page and conversion journey to campaign setup, optimization, and performance improvement. What I appreciate most is his attention to detail. He doesn't just manage campaigns; he looks deeply into every part that can impact performance and consistently focuses on generating better results for the business. He's a skilled and reliable Google Ads professional, and I'm very happy to have him as part of our team.",
  },
  {
    id: 'rec-mohammad-koohi',
    photo: '/reviews/mohammad-koohi.webp',
    name: 'Mohammad Koohi',
    role: 'Technical (IT) Project Manager',
    company: 'Climax Cybra',
    relationship: 'Client',
    date: 'Aug 16, 2026',
    text: 'I have had the pleasure of working closely with Sirajul Islam Sohag at Climax Cybra, where he manages Google Ads services for our clients. Sirajul is highly talented, technically knowledgeable, and genuinely committed to achieving the best possible outcome for every client he supports. What makes him especially valuable is that he does not limit himself strictly to the task assigned to him. If he notices an issue that could affect campaign performance, even when it falls outside the direct scope of Google Ads, he raises it, explains the impact, and recommends practical ways to improve it.',
  },
  {
    id: 'rec-leonardo-frendel',
    photo: '/reviews/leonardo-frendel.webp',
    name: 'Leonardo Frendel',
    role: 'Founder & CEO',
    company: 'Collectible mugs reseller',
    relationship: 'Client',
    date: 'Jul 19, 2025',
    text: 'Sirajul Islam Sohag did an excellent job setting up our Google Ads and eCommerce tracking through Google Analytics and Tag Manager. Their expertise helped us track the full customer journey and optimize our campaigns based on real, actionable data. Highly recommended for anyone needing solid analytics and ad performance support!',
  },
  {
    id: 'rec-tanmoy-dutta',
    photo: '/reviews/tanmoy-dutta.webp',
    name: 'Tanmoy Dutta',
    role: 'Co-Founder',
    company: 'Next Leaders',
    relationship: 'Managed Sirajul directly',
    date: 'Aug 8, 2025',
    text: 'I recommend him for his go to attitude and getting things done.',
  },
];

export const TRUSTED_BRANDS = [
  { name: 'United Trailers', logo: '/logos/1785730667707_unitedtrailers_com_au_logo9_nobg.webp' },
  { name: 'Peckphase', logo: '/logos/Peckphase_nobg.webp' },
  { name: 'Anan Care Services', logo: '/logos/anancareservices_com_au_logo13_nobg.webp' },
  { name: 'Asap Tars', logo: '/logos/asaptars_com_logo5_nobg.webp' },
  { name: 'Drugstore Online', logo: '/logos/drugstoreonline_me_logo11_nobg.webp' },
  { name: 'Engraved Anything', logo: '/logos/engravedanything_com_logo10_nobg.webp' },
  { name: 'Fishing Tours', logo: '/logos/fishingtoursplayadelcarmen_com_logo13_nobg.webp' },
  { name: 'Fresh Ausfluege', logo: '/logos/fresh_deutsche-ausfluege-mexiko_de_logo12_nobg.webp' },
  { name: 'House of Appliances', logo: '/logos/houseofappliances_co_logo11_nobg.webp' },
  { name: 'Leather Dot BD', logo: '/logos/leatherdotbd_com_logo5_nobg.webp' },
  { name: 'Location Mobile Tire', logo: '/logos/locationmobiletire_com_logo9_nobg.webp' },
  { name: 'Photo Reviser', logo: '/logos/photoreviser_com_logo84_nobg.webp' },
  { name: 'Pirate Mobile', logo: '/logos/piratemobile_gg_logo15_nobg.webp' },
  { name: 'Rdon Cleaning', logo: '/logos/rdoncleaning_com_logo11_nobg.webp' },
  { name: 'RST Electrical', logo: '/logos/rstelectrical_co_logo5_nobg.webp' },
];

export const SERVICE_OPTIONS = [
  'Google Ads Management',
  'Google Ads Audit',
  'Google Search Ads',
  'Performance Max',
  'Google Shopping Ads',
  'Conversion Tracking (GA4 / GTM)',
  'Looker Studio Reporting',
  'Other',
];

export const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000+',
  'Not Sure',
];

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/sirajul-islam-sohag-04996428a/',
  whatsapp: 'https://wa.me/8801793859694',
};

export const PORTFOLIO_CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'google-ads', label: 'Google Ads' },
  { value: 'facebook-ads', label: 'Facebook Ads' },
  { value: 'seo', label: 'SEO' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'branding', label: 'Branding' },
];
