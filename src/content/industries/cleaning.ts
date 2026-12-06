import type { IndustryPage } from '../types';

export const cleaning: IndustryPage = {
  slug: 'google-ads-for-cleaning-businesses',
  cardText: "Attract customers looking for residential and commercial cleaning services.",
  sectionId: 'cleaning',
  name: 'Cleaning Businesses',
  noun: 'cleaning companies',

  seoTitle: 'Google Ads for Cleaning Businesses | More Bookings',
  metaDescription:
    'Google Ads for cleaning businesses built around local service keywords, service areas, call and form tracking, and conversion-focused campaign optimization.',
  imageAlt: 'Google Ads lead generation for residential and commercial cleaning businesses',
  tags: ['Google Ads cleaning business', 'cleaning PPC', 'cleaning leads', 'local service marketing', 'bookings'],
  primaryKeyword: { keyword: 'google ads for cleaning business', sv: 390, kd: 30 },
  secondaryKeywords: [
    { keyword: 'cleaning business google ads', sv: 260, kd: 27 },
    { keyword: 'cleaning ppc', sv: 210, kd: 25 },
    { keyword: 'ppc for cleaning companies', sv: 170, kd: 23 },
  ],
  suggestedKeywords: ['house cleaning google ads', 'commercial cleaning ppc', 'cleaning company lead generation', 'maid service advertising', 'janitorial google ads'],
  searchIntent: 'Commercial: owners of residential and commercial cleaning companies looking for Google Ads management.',

  h1: "Google Ads for Cleaning Businesses",
  heroHeadline: "Get More Cleaning Service Bookings With Google Ads",
  heroText: "People often search Google when they need help cleaning their homes, offices, or commercial spaces. Whether they need regular house cleaning, deep cleaning, move-out cleaning, or office cleaning, your business has an opportunity to reach them through Google Ads. But not every click will become a booking. Your campaigns need to target the right services, locations, and customers. I help cleaning businesses manage Google Ads with a focus on relevant inquiries, booking requests, and better advertising performance.",
  overview: "Google Ads can help your business: reach people looking for cleaning services, generate residential cleaning inquiries, promote office and commercial cleaning, get more move-in and move-out cleaning requests, target specific cities and neighborhoods, and measure calls and booking requests.",
  valueProps: [
    "Reach people looking for cleaning services",
    "Generate residential cleaning inquiries",
    "Promote office and commercial cleaning",
    "Get more move-in and move-out cleaning requests",
    "Target specific cities and neighborhoods",
    "Measure calls and booking requests"
  ],
  heroImage: {
    src: 'https://images.unsplash.com/photo-1758273238415-01ec03d9ef27',
    alt: 'House cleaner mopping the floor of a bright living room',
    credit: 'https://unsplash.com/photos/a-woman-mops-a-bright-modern-living-room-floor-2NcTLdFHpH8',
  },
  sectionImage: {
    src: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba',
    alt: 'Cleaner in gloves wiping down a white surface',
    credit: 'https://unsplash.com/photos/person-wiping-surface-with-paper-towel-SnKfmC1I9fU',
  },

  challenges: [
    {
      "title": "Targeting the Wrong Cleaning Searches",
      "text": "People may search for cleaning products, cleaning jobs, or DIY cleaning tips. These searches are not necessarily relevant to a cleaning company. I review search terms and use negative keywords to reduce unwanted traffic."
    },
    {
      "title": "Mixing Residential and Commercial Services",
      "text": "House cleaning and commercial cleaning often have different customers and sales processes. Separate campaigns can help you focus on each service."
    },
    {
      "title": "Unclear Service Areas",
      "text": "If your team only operates in selected locations, your ads should reflect those areas."
    },
    {
      "title": "Getting Inquiries but Not Enough Bookings",
      "text": "A customer may submit a form but never schedule a service. Tracking booking requests and reviewing lead quality can help you understand where improvements are needed."
    },
    {
      "title": "Weak Landing Pages",
      "text": "Visitors should quickly understand your cleaning services, service areas, pricing information where available, and how to request a quote."
    }
  ],

  strategy: [
    {
      "title": "Separate Campaigns by Cleaning Service",
      "text": "Depending on your business, campaigns may focus on: house cleaning, deep cleaning, move-in cleaning, move-out cleaning, office cleaning, commercial cleaning, carpet cleaning, and post-construction cleaning."
    },
    {
      "title": "Target Relevant Local Keywords",
      "text": "Examples include: house cleaning service near me, office cleaning company, deep cleaning in [city], move-out cleaning services, and commercial cleaning company."
    },
    {
      "title": "Focus on the Right Locations",
      "text": "I organize location targeting around the cities and neighborhoods your cleaning team serves."
    },
    {
      "title": "Create Relevant Ads",
      "text": "Your ads should explain what you clean, where you operate, and how customers can request a booking or quote."
    },
    {
      "title": "Optimize Search Terms and Budgets",
      "text": "I regularly review search terms, campaign performance, and spending to identify opportunities for improvement."
    }
  ],

  campaignExamples: [
    {
      campaign: 'Residential Cleaning - Search',
      goal: 'Online bookings and quote requests from homeowners',
      adGroups: [
        { name: 'House Cleaning', keywords: ['[house cleaning services]', '"house cleaning near me"', '"maid service near me"'] },
        { name: 'Deep Cleaning', keywords: ['"deep cleaning service"', '"deep house cleaning"'] },
        { name: 'Move Out Cleaning', keywords: ['"move out cleaning service"', '"move in cleaning"'] },
        { name: 'Recurring Cleaning', keywords: ['"weekly house cleaning"', '"recurring cleaning service"'] },
      ],
    },
    {
      campaign: 'Commercial Cleaning - Search',
      goal: 'Contract quote requests from businesses',
      adGroups: [
        { name: 'Office Cleaning', keywords: ['[office cleaning services]', '"office cleaning company"', '"commercial cleaning services near me"'] },
        { name: 'Janitorial', keywords: ['"janitorial services"', '"janitorial company"'] },
        { name: 'Medical Office Cleaning', keywords: ['"medical office cleaning"', '"dental office cleaning service"'] },
      ],
    },
    {
      campaign: 'Specialty Cleaning - Search',
      goal: 'Leads for higher-ticket specialty services',
      adGroups: [
        { name: 'Post Construction', keywords: ['"post construction cleaning"', '"construction cleanup services"'] },
        { name: 'Airbnb Turnover', keywords: ['"airbnb cleaning service"', '"vacation rental cleaning"'] },
        { name: 'Carpet Cleaning', keywords: ['[carpet cleaning]', '"carpet cleaning near me"'] },
      ],
    },
  ],

  negativeKeywords: [
    'jobs',
    'hiring',
    'careers',
    'salary',
    'employment',
    'supplies',
    'products',
    'equipment',
    'checklist',
    'diy',
    'how to',
    'tips',
    'franchise',
    'business plan',
    'license',
    'training',
    'app',
    'robot',
    'vacuum',
    'free',
  ],

  locationTargeting: {
    intro:
      'Cleaning companies work in routes. Targeting should keep new customers close to existing ones so your teams spend time cleaning, not driving.',
    points: [
      'Target ZIP codes along your existing routes first, then expand outward as capacity allows.',
      'Use "Presence" targeting so only people in your service area see ads.',
      'Raise bids in neighborhoods that produce recurring residential clients or dense commercial zones.',
      'For commercial cleaning, target business districts and office parks rather than residential suburbs.',
      'Mention the cities and neighborhoods you serve in ad copy and landing pages.',
    ],
  },

  conversionJourney: [
    'Google Ads click',
    'Instant quote, online booking or quote form',
    'Qualified lead (in area, right service type)',
    'First cleaning booked',
    'Recurring client or commercial contract',
    'Lifetime revenue',
  ],
  trackingText: "I help measure important actions such as: calls from ads, calls from your website, quote request forms, booking requests, and other relevant inquiries. Where booking software or CRM data is available, it may also be possible to connect lead information with completed appointments.",

  subcategories: [
    { title: 'Residential house cleaning and maid services', text: 'Recurring weekly and biweekly cleaning, the backbone of most residential companies.' },
    { title: 'Deep, move-in and move-out cleaning', text: 'One-time, higher-ticket jobs with urgent intent around lease dates.' },
    { title: 'Commercial and office cleaning', text: 'Contracts with offices, retail, gyms and schools. Higher value, longer sales cycle.' },
    { title: 'Janitorial and facility services', text: 'Ongoing facility cleaning for property managers and larger buildings.' },
    { title: 'Specialty cleaning', text: 'Post-construction, carpet, window, pressure washing and vacation rental turnover.' },
    { title: 'Medical and specialized environments', text: 'Clinics, dental offices and labs with compliance requirements worth highlighting in ads.' },
  ],

  faqs: [
    {
      "question": "Can Google Ads help a small cleaning business?",
      "answer": "Yes. Google Ads can help small cleaning companies reach customers searching for local services. Campaigns should be planned around the available budget and service area."
    },
    {
      "question": "Should residential and commercial cleaning have separate campaigns?",
      "answer": "Usually, yes. They target different customers and often need different ads and landing pages."
    },
    {
      "question": "Can I target specific neighborhoods?",
      "answer": "You can use Google Ads location targeting to focus on selected areas, depending on the available targeting options."
    },
    {
      "question": "Can you track cleaning bookings?",
      "answer": "You can track calls and booking form submissions. Direct booking tracking depends on the booking system and website setup."
    }
  ],

  finalCta: {
    "heading": "Let's Help More Customers Find Your Cleaning Business",
    "text": "Let's build a campaign that reaches people looking for the cleaning services you provide."
  },

  relatedServices: ['google-ads-management', 'google-search-ads', 'google-ads-conversion-tracking', 'google-ads-audit'],
  relatedIndustries: ['google-ads-for-local-businesses', 'google-ads-for-home-services', 'google-ads-for-plumbers', 'google-ads-for-contractors'],
};
