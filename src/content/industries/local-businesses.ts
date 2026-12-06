import type { IndustryPage } from '../types';

export const localBusinesses: IndustryPage = {
  slug: 'google-ads-for-local-businesses',
  cardText: "Connect with people searching for products and services in your service area.",
  sectionId: 'local-business',
  name: 'Local Businesses',
  noun: 'local businesses',

  seoTitle: 'Google Ads for Local Businesses | More Calls & Leads',
  metaDescription:
    'Google Ads for local businesses focused on service-area targeting, high-intent searches, call tracking and lead quality to generate more booked customers.',
  imageAlt: 'Google Ads lead generation for local service businesses',
  tags: ['Google Ads local business', 'local PPC', 'lead generation', 'call tracking', 'local service ads'],
  primaryKeyword: { keyword: 'google ads for local businesses', sv: 1000, kd: 45 },
  secondaryKeywords: [
    { keyword: 'google ads for local business', sv: 880, kd: 44 },
    { keyword: 'local business ppc', sv: 320, kd: 35 },
    { keyword: 'local service google ads', sv: 260, kd: 33 },
  ],
  suggestedKeywords: ['local ppc management', 'google ads for small business', 'local lead generation google ads', 'google ads near me campaigns'],
  searchIntent: 'Commercial: local business owners looking for Google Ads management to get more calls, bookings and visits.',

  h1: "Google Ads for Local Businesses",
  heroHeadline: "Reach More Local Customers and Grow Your Business",
  heroText: "When people need a nearby service or product, Google is often the first place they search. They may search for a dentist, repair shop, cleaning company, restaurant, or another local business. The question is simple: will they find your business or your competitor? Google Ads can help your business appear in front of people searching for what you offer. I help local businesses create and manage Google Ads campaigns that focus on relevant traffic, genuine inquiries, and measurable results.",
  overview: "Local advertising is about reaching the right people in the right locations.",
  valueProps: [
    "Reach customers searching in your service area",
    "Generate more phone calls and website inquiries",
    "Promote specific products and services",
    "Increase appointment and booking requests",
    "Control where and when your ads appear",
    "Understand how much you spend to generate leads"
  ],
  heroImage: {
    src: '/industries/google-ads-for-local-service-business.webp',
    alt: 'Google Ads for local service business: local technicians and service van at work',
    aspect: 'aspect-[16/9]',
  },
  sectionImage: {
    src: '/industries/google-ads-location-targeting.webp',
    alt: 'Google Ads location targeting map with ads shown only inside the service area',
    aspect: 'aspect-[1.91/1]',
  },

  challenges: [
    {
      "title": "Reaching People Outside Your Area",
      "text": "Your business may only serve certain cities or neighborhoods. Showing ads to people who cannot become customers wastes money. I review location settings to help keep your campaigns focused on the areas you serve."
    },
    {
      "title": "Competing With Other Local Businesses",
      "text": "Several businesses may target the same keywords. A clear campaign structure, relevant ads, and useful landing pages can help your business compete more effectively."
    },
    {
      "title": "Getting Clicks Without Customer Inquiries",
      "text": "More website traffic does not always mean more customers. Your ads and landing pages need to match what people are searching for and make it easy to contact your business."
    },
    {
      "title": "Not Knowing Which Ads Work",
      "text": "Without proper conversion tracking, you may know how many clicks you received but not how many genuine inquiries came from those clicks. I help measure the actions that matter to your business."
    }
  ],

  strategy: [
    {
      "title": "Target the Right Locations",
      "text": "I organize location targeting around your actual business area. Depending on your business, this may include specific cities, ZIP codes, or a reasonable radius around your location."
    },
    {
      "title": "Focus on High-Intent Keywords",
      "text": "I research keywords that show customers are looking for a product or service. Examples include: \"Service near me\", \"Best [service] in [city]\", \"[Service] company in [location]\", and \"Book [service] near me\"."
    },
    {
      "title": "Create Relevant Ads",
      "text": "Your ad should tell potential customers what you offer, where you operate, and how they can contact you."
    },
    {
      "title": "Manage Search Terms",
      "text": "I review search terms regularly and add negative keywords to reduce irrelevant clicks."
    },
    {
      "title": "Improve Landing Pages",
      "text": "A good landing page should clearly explain your service, show important business information, and make contacting you simple."
    }
  ],

  campaignExamples: [
    {
      campaign: 'Core Service - Search',
      goal: 'Calls and bookings from nearby customers',
      adGroups: [
        { name: 'Service + Near Me', keywords: ['"[your service] near me"', '[your service] + city'] },
        { name: 'Service + Neighborhood', keywords: ['"[your service] in [neighborhood]"', '"best [your service] [city]"'] },
      ],
    },
    {
      campaign: 'Urgent and Same Day - Search',
      goal: 'High-intent, time-sensitive searches',
      adGroups: [
        { name: 'Same Day', keywords: ['"same day [your service]"', '"[your service] open now"'] },
        { name: 'Emergency', keywords: ['"emergency [your service]"', '"24 hour [your service]"'] },
      ],
    },
    {
      campaign: 'Brand - Search',
      goal: 'Protect your name from competitors and aggregators',
      adGroups: [{ name: 'Brand', keywords: ['[your business name]', '"[your business name] reviews"'] }],
    },
    {
      campaign: 'Store Visits - Performance Max',
      goal: 'Direction requests and visits for walk-in businesses',
      adGroups: [{ name: 'Asset group by location', keywords: ['Audience signals: local searchers and past customers'] }],
    },
  ],

  negativeKeywords: [
    'jobs',
    'hiring',
    'careers',
    'salary',
    'diy',
    'how to',
    'free',
    'wholesale',
    'online course',
    'training',
    'school',
    'franchise',
    'reddit',
    'yelp',
    'craigslist',
    'amazon',
    'walmart',
    'reviews of',
    'complaints',
    'lawsuit',
  ],

  locationTargeting: {
    intro:
      'For a local business, targeting is the whole game. The difference between a profitable account and a wasteful one is often one setting.',
    points: [
      'Switch from "Presence or interest" to "Presence" so only people physically in your area see ads.',
      'Target by ZIP code, neighborhood or a tight radius around your location rather than the whole metro.',
      'Use location bid adjustments to spend more where customers convert and less where they do not.',
      'Link Google Business Profile so ads show your address, hours, reviews and directions.',
      'For multi-location businesses, run one campaign per location with its own budget and landing page.',
    ],
  },

  conversionJourney: [
    'Google Ads click or Maps impression',
    'Phone call, booking, form or direction request',
    'Qualified lead or walk-in',
    'Appointment or visit',
    'Purchase or booked service',
    'Repeat customer and reviews',
  ],
  trackingText: "For local businesses, phone calls and contact forms can be important sources of new customers. I help measure: calls from Google Ads, website phone calls, contact form submissions, booking requests, and other relevant conversion actions. This information helps us understand which campaigns are generating useful inquiries.",

  subcategories: [
    { title: 'Local service businesses', text: 'Trades, cleaners, movers, pest control, locksmiths and other services booked by phone or form.' },
    { title: 'Health, wellness and personal care', text: 'Dental and medical practices, chiropractors, salons, barbershops, spas and fitness studios.' },
    { title: 'Retail and showrooms', text: 'Furniture, appliances, mattresses, auto and other stores that depend on store visits.' },
    { title: 'Restaurants and hospitality', text: 'Reservations, orders and visits driven by "near me" and "open now" searches.' },
    { title: 'Professional services', text: 'Law firms, accountants, insurance agents and consultants serving a local market.' },
    { title: 'Multi-location local brands', text: 'Franchises and regional chains that need per-location campaigns and reporting.' },
  ],

  faqs: [
    {
      "question": "Are Google Ads suitable for small local businesses?",
      "answer": "Yes. Google Ads can help small businesses reach people searching for their services. The campaign structure and budget should match the business's location, competition, and goals."
    },
    {
      "question": "Can I target only my city or ZIP codes?",
      "answer": "Yes. Google Ads offers location-targeting options that can help you focus on selected areas."
    },
    {
      "question": "Should I use Search Ads or Performance Max?",
      "answer": "It depends on your business and goals. Search campaigns can reach people with specific search intent. Performance Max can help reach customers across Google's advertising channels. The right choice depends on your available data, budget, and campaign objectives."
    },
    {
      "question": "Can you track phone calls and website leads?",
      "answer": "Yes. I can help set up conversion tracking for calls, forms, and other important actions, depending on your website and tracking setup."
    }
  ],

  finalCta: {
    "heading": "Let's Help More Local Customers Find Your Business",
    "text": "Your next customer could already be searching on Google. Let's build a campaign that helps them find you."
  },

  relatedServices: ['google-ads-management', 'google-search-ads', 'google-ads-conversion-tracking', 'google-ads-audit'],
  relatedIndustries: ['google-ads-for-home-services', 'google-ads-for-dentists', 'google-ads-for-auto-services', 'google-ads-for-cleaning-businesses'],
};
