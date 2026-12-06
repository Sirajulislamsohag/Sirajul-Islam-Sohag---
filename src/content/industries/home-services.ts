import type { IndustryPage } from '../types';

export const homeServices: IndustryPage = {
  slug: 'google-ads-for-home-services',
  cardText: "Reach homeowners looking for reliable services such as roofing, plumbing, HVAC, electrical work, and cleaning.",
  sectionId: 'home-services',
  name: 'Home Services',
  noun: 'home service companies',

  seoTitle: 'Google Ads for Home Services | PPC Lead Generation',
  metaDescription:
    'Google Ads for home service companies using service-specific keywords, location targeting and call tracking to book more qualified jobs. Get a free audit.',
  imageAlt: 'Google Ads campaigns for home service businesses generating calls and leads',
  tags: ['Google Ads home services', 'PPC lead generation', 'roofing ads', 'HVAC ads', 'plumbing ads'],
  primaryKeyword: { keyword: 'google ads for home services', sv: 720, kd: 41 },
  secondaryKeywords: [
    { keyword: 'home services ppc', sv: 320, kd: 35 },
    { keyword: 'home service google ads', sv: 480, kd: 38 },
    { keyword: 'ppc for home service companies', sv: 170, kd: 31 },
  ],
  suggestedKeywords: ['home services lead generation', 'home service ppc management', 'google ads for contractors and home services', 'home improvement google ads'],
  searchIntent: 'Commercial: owners of home service companies (roofing, HVAC, plumbing, remodeling, cleaning and similar trades) looking for Google Ads management.',

  h1: "Google Ads for Home Services",
  heroHeadline: "Get More Calls and Book More Jobs With Google Ads",
  heroText: "Running a home service business is not easy. You need a steady flow of customers, a reliable team, and enough booked jobs to keep your business moving. Google Ads can help you reach homeowners who are actively searching for services like roofing, HVAC, plumbing, electrical work, remodeling, and cleaning. But getting clicks is not enough. You need campaigns that attract the right customers, generate genuine inquiries, and turn those inquiries into booked jobs. I help home service businesses manage Google Ads with a clear focus on qualified leads, phone calls, and business growth.",
  overview: "When someone has a leaking roof, broken air conditioner, or plumbing emergency, they often search Google for help. This creates an opportunity for your business to appear when potential customers need your services.",
  valueProps: [
    "Reach people searching for your services",
    "Generate more phone calls and quote requests",
    "Target specific cities, ZIP codes, and service areas",
    "Promote high-value services",
    "Control your advertising budget",
    "Measure which campaigns generate leads"
  ],
  heroImage: {
    src: '/industries/google-ads-for-home-service-business.webp',
    alt: 'Google Ads for home service business: HVAC technician, service van and electrician at work',
    aspect: 'aspect-[16/9]',
  },
  sectionImage: {
    src: '/industries/google-ads-location-targeting.webp',
    alt: 'Google Ads location targeting map with ads shown only inside the service area',
    aspect: 'aspect-[1.91/1]',
  },

  challenges: [
    {
      "title": "Getting the Wrong Type of Leads",
      "text": "Not every inquiry is a good business opportunity. You may receive calls from people outside your service area, job seekers, or customers looking for something you don't offer. I use targeted keywords, location settings, and negative keywords to reduce irrelevant traffic."
    },
    {
      "title": "Spending Too Much on Low-Value Services",
      "text": "Some services generate more revenue than others. Your advertising budget should reflect the value of each service. Campaigns can be organized around different services so you can manage spending more effectively."
    },
    {
      "title": "Poor Conversion Tracking",
      "text": "If you cannot tell which campaigns generate real inquiries, it becomes difficult to make good decisions. I help track important actions such as phone calls, contact forms, and appointment requests."
    },
    {
      "title": "Sending Every Visitor to the Same Page",
      "text": "Someone searching for roof repair should not have to search through a general home page to find that service. Dedicated landing pages help visitors find relevant information and take action more easily."
    }
  ],

  strategy: [
    {
      "title": "Service-Based Campaign Structure",
      "text": "I organize campaigns based on the services you want to promote. For example: roofing and roof repair, HVAC repair and installation, plumbing and drain services, electrical services, home remodeling, and house cleaning. This makes it easier to manage budgets and understand which services generate better leads."
    },
    {
      "title": "Local Targeting",
      "text": "I focus on the cities, ZIP codes, and locations your team can actually serve."
    },
    {
      "title": "Keyword Research",
      "text": "I research search terms that show strong buying intent, such as \"roof repair near me\" or \"emergency plumber in [city].\""
    },
    {
      "title": "Negative Keyword Management",
      "text": "I regularly review search terms and exclude irrelevant searches to reduce wasted spending."
    },
    {
      "title": "Ad Copy and Landing Page Optimization",
      "text": "Your ads should clearly explain what you offer and why customers should contact you. I also review landing pages to identify opportunities to improve the visitor experience."
    }
  ],

  campaignExamples: [
    {
      campaign: 'Emergency Services - Search',
      goal: 'Urgent calls across trades with on-call coverage',
      adGroups: [
        { name: 'Emergency Plumber', keywords: ['[emergency plumber]', '"emergency plumber near me"'] },
        { name: 'Emergency Electrician', keywords: ['[emergency electrician]', '"24 hour electrician"'] },
        { name: 'Emergency Roof Repair', keywords: ['"emergency roof repair"', '"roof leak repair near me"'] },
      ],
    },
    {
      campaign: 'Installation and Replacement - Search',
      goal: 'High-value estimate requests',
      adGroups: [
        { name: 'HVAC Installation', keywords: ['[hvac installation]', '"new ac unit cost"'] },
        { name: 'Roof Replacement', keywords: ['[roof replacement]', '"roof replacement near me"'] },
        { name: 'Water Heater Installation', keywords: ['"water heater installation"', '"water heater replacement"'] },
      ],
    },
    {
      campaign: 'Remodeling - Search',
      goal: 'Project consultations',
      adGroups: [
        { name: 'Kitchen Remodel', keywords: ['[kitchen remodeling]', '"kitchen remodel contractor near me"'] },
        { name: 'Bathroom Remodel', keywords: ['[bathroom remodeling]', '"bathroom renovation cost"'] },
      ],
    },
    {
      campaign: 'Maintenance and Recurring - Search',
      goal: 'Lower-cost leads that build recurring revenue',
      adGroups: [
        { name: 'HVAC Tune Up', keywords: ['"ac tune up"', '"furnace maintenance"'] },
        { name: 'Gutter Cleaning', keywords: ['"gutter cleaning service"', '"gutter cleaning near me"'] },
        { name: 'Chimney Sweep', keywords: ['"chimney sweep near me"', '"chimney cleaning service"'] },
      ],
    },
  ],

  negativeKeywords: [
    'jobs',
    'hiring',
    'careers',
    'salary',
    'training',
    'certification',
    'diy',
    'how to',
    'youtube',
    'free',
    'home depot',
    'lowes',
    'supply',
    'parts',
    'for sale',
    'rental',
    'calculator',
    'reddit',
    'reviews of',
    'complaints',
  ],

  locationTargeting: {
    intro:
      'Home service companies make money on route density and short drive times. Google Ads targeting should match where crews are, not the whole metro area the platform suggests.',
    points: [
      'Target a ZIP code, city or county list that mirrors your real service area, not a single wide radius.',
      'Use "Presence" targeting so out-of-area searchers do not trigger ads.',
      'Raise bids in areas that historically produce higher-value jobs; lower them where jobs are small or drive times are long.',
      'Multi-location companies get a campaign per branch so budgets and reporting stay separate.',
      'Add location names to ads and landing pages for the cities that matter most.',
    ],
  },

  conversionJourney: [
    'Google Ads click',
    'Phone call, form or online booking',
    'Qualified lead (in area, real service need)',
    'Appointment or estimate booked',
    'Job completed',
    'Revenue and repeat customer',
  ],
  trackingText: "Clicks and impressions only tell part of the story. For a home service business, the important numbers are qualified calls, quote requests, booked jobs, and revenue. I can help set up and review tracking for: phone calls from ads, calls from your website, contact form submissions, appointment requests, and other important customer actions. Where the right CRM data and integrations are available, lead quality and job outcomes can also be used to improve campaign decisions.",

  subcategories: [
    { title: 'Roofing and exteriors', text: 'Roof repair and replacement, siding, gutters, chimney services.' },
    { title: 'HVAC, plumbing and electrical', text: 'Emergency repair, installation and maintenance across the core trades.' },
    { title: 'Remodeling and construction', text: 'Kitchen, bathroom and basement remodels, additions and general contracting.' },
    { title: 'Cleaning and property care', text: 'House cleaning, commercial cleaning, pressure washing, window cleaning.' },
    { title: 'Lawn, landscape and tree services', text: 'Seasonal demand with strong "near me" intent.' },
    { title: 'Pest control, moving and junk removal', text: 'High-urgency local services with fast call conversions.' },
  ],

  faqs: [
    {
      "question": "How much should a home service business spend on Google Ads?",
      "answer": "Your budget depends on your location, services, competition, and business goals. I recommend reviewing keyword costs and expected lead volume before deciding on a monthly budget."
    },
    {
      "question": "Can Google Ads generate phone calls for home service businesses?",
      "answer": "Yes. Search campaigns can target people actively looking for your services. Call-focused ads, relevant landing pages, and accurate call tracking can help generate and measure inquiries."
    },
    {
      "question": "How long does it take to see results?",
      "answer": "Some campaigns can start generating inquiries soon after launch. However, improving lead quality and understanding campaign performance takes ongoing testing and optimization."
    },
    {
      "question": "Do you manage Google Ads for multiple home service industries?",
      "answer": "Yes. My industry experience includes roofing, HVAC, plumbing, electrical, cleaning, remodeling, and other local service businesses."
    }
  ],

  finalCta: {
    "heading": "Ready to Grow Your Home Service Business?",
    "text": "Let's build a Google Ads strategy around your services, service areas, and business goals."
  },

  relatedServices: ['google-ads-management', 'google-ads-conversion-tracking', 'google-ads-audit', 'looker-studio-dashboard'],
  relatedIndustries: ['google-ads-for-roofing', 'google-ads-for-hvac', 'google-ads-for-plumbers', 'google-ads-for-contractors'],
};
