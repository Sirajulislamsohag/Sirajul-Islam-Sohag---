import type { IndustryPage } from '../types';

/**
 * Not in the SEO strategy sheet yet. Title, description and keywords below are
 * suggested and unverified. Add a row to the sheet to confirm or change them.
 */
export const electricians: IndustryPage = {
  slug: 'google-ads-for-electricians',
  cardText: "Generate inquiries for residential and commercial electrical services.",
  sectionId: 'electrical',
  name: 'Electricians',
  noun: 'electrical contractors',

  seoTitle: 'Google Ads for Electricians | Electrical PPC Leads',
  metaDescription:
    'Google Ads for electricians targeting panel upgrades, EV chargers, rewiring and emergency searches, with call tracking and lead filtering for qualified jobs.',
  imageAlt: 'Google Ads campaign for electricians generating service and installation leads',
  tags: ['Google Ads electricians', 'electrician PPC', 'electrical leads', 'EV charger installation ads', 'call tracking'],
  primaryKeyword: { keyword: 'google ads for electricians' },
  secondaryKeywords: [{ keyword: 'electrician google ads' }, { keyword: 'electrician ppc' }, { keyword: 'ppc for electricians' }],
  suggestedKeywords: ['electrical contractor advertising', 'electrician lead generation', 'ev charger installation leads', 'panel upgrade google ads'],
  searchIntent: 'Commercial: electrical contractors looking for Google Ads management or lead generation help.',

  h1: "Google Ads for Electricians",
  heroHeadline: "Generate More Electrical Service Leads With Google Ads",
  heroText: "When homeowners need electrical repairs, lighting installation, panel upgrades, or emergency electrical services, they often search Google for a qualified electrician. If your business does not appear in those searches, potential customers may contact your competitors instead. Google Ads can help your electrical business reach people who are actively looking for your services. I help electricians build and manage Google Ads campaigns that focus on local visibility, qualified inquiries, and measurable results.",
  overview: "With a well-managed campaign, your business can: generate more electrical service calls, promote electrical repairs and installations, reach customers looking for emergency electricians, get more inspection and estimate requests, target your local service areas, and measure calls and website inquiries.",
  valueProps: [
    "Generate more electrical service calls",
    "Promote electrical repairs and installations",
    "Reach customers looking for emergency electricians",
    "Get more inspection and estimate requests",
    "Target your local service areas",
    "Measure calls and website inquiries"
  ],
  heroImage: {
    src: 'https://images.unsplash.com/photo-1758101755915-462eddc23f57',
    alt: 'Electrician testing an electrical panel with a multimeter',
    credit: 'https://unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk',
  },
  sectionImage: {
    src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e',
    alt: 'Electrician in a hard hat installing wiring',
    credit: 'https://unsplash.com/photos/electrician-installing-wiring-with-yellow-hardhat-_2AlIm-F6pw',
  },

  challenges: [
    {
      "title": "Competing for Local Searches",
      "text": "Several electrical companies may advertise for the same services in your area. Your campaigns need relevant keywords, useful ad copy, and clear landing pages to compete effectively."
    },
    {
      "title": "Irrelevant DIY Searches",
      "text": "Searches for electrical diagrams, wiring instructions, tools, and DIY repairs may use similar words to your service keywords. Negative keywords can help reduce these unwanted clicks."
    },
    {
      "title": "Mixing Different Electrical Services",
      "text": "Electrical repairs, panel upgrades, lighting installation, and commercial electrical work attract different customers. Organizing campaigns around services can make your advertising more relevant."
    },
    {
      "title": "Poor Conversion Tracking",
      "text": "Without proper tracking, you may not know which campaigns generate calls and estimate requests. I help measure the actions that matter to your business."
    },
    {
      "title": "Advertising Outside Your Service Area",
      "text": "Location targeting should match the areas your electricians can serve. This helps reduce inquiries from locations you cannot cover."
    }
  ],

  strategy: [
    {
      "title": "Organize Campaigns by Electrical Services",
      "text": "Depending on your business, campaigns may target: residential electrical repairs, commercial electrical services, electrical panel upgrades, lighting installation, wiring and rewiring, electrical inspections, and emergency electrician services."
    },
    {
      "title": "Target High-Intent Searches",
      "text": "Examples include: electrician near me, emergency electrician in [city], electrical panel upgrade, electrical repair service, and licensed electrician in [location]."
    },
    {
      "title": "Improve Local Targeting",
      "text": "I focus on your actual service areas and review location performance regularly."
    },
    {
      "title": "Write Relevant Ad Copy",
      "text": "Your ads should clearly communicate your services, locations, and contact options."
    },
    {
      "title": "Optimize Search Terms",
      "text": "I review search terms to identify irrelevant clicks and find new opportunities."
    }
  ],

  campaignExamples: [
    {
      campaign: 'Emergency and Repair - Search',
      goal: 'Service calls for urgent electrical problems',
      adGroups: [
        { name: 'Emergency Electrician', keywords: ['[emergency electrician]', '"emergency electrician near me"', '"24 hour electrician"'] },
        { name: 'Electrical Repair', keywords: ['"electrical repair service"', '"electrician near me"', '"power outage in house electrician"'] },
      ],
    },
    {
      campaign: 'Panel and Service Upgrades - Search',
      goal: 'Estimate requests for high-value upgrades',
      adGroups: [
        { name: 'Panel Upgrade', keywords: ['[electrical panel upgrade]', '"panel replacement cost"', '"200 amp panel upgrade"'] },
        { name: 'Service Upgrade', keywords: ['"electrical service upgrade"', '"upgrade electrical service to 200 amps"'] },
      ],
    },
    {
      campaign: 'EV Charger Installation - Search',
      goal: 'Installation quotes from EV owners',
      adGroups: [
        { name: 'EV Charger Install', keywords: ['[ev charger installation]', '"ev charger installer near me"', '"level 2 charger installation"'] },
        { name: 'Tesla Charger', keywords: ['"tesla wall connector installation"', '"tesla charger installer"'] },
      ],
    },
    {
      campaign: 'Rewiring and Generators - Search',
      goal: 'Large project estimate requests',
      adGroups: [
        { name: 'Rewiring', keywords: ['"house rewiring"', '"rewire house cost"', '"knob and tube replacement"'] },
        { name: 'Generators', keywords: ['"whole house generator installation"', '"generac installer near me"'] },
      ],
    },
  ],

  negativeKeywords: [
    'jobs',
    'salary',
    'apprenticeship',
    'apprentice',
    'school',
    'course',
    'license exam',
    'union',
    'diy',
    'how to',
    'youtube',
    'breaker for sale',
    'wire',
    'home depot',
    'lowes',
    'amazon',
    'tools',
    'calculator',
    'automotive',
    'car',
  ],

  locationTargeting: {
    intro:
      'Electricians serve a defined area but different services pull from different neighborhoods. Targeting should reflect both your service radius and where each type of job comes from.',
    points: [
      'Target ZIP codes and cities that match your dispatch area, using "Presence" targeting.',
      'For EV charger campaigns, raise bids in neighborhoods with newer homes and higher EV adoption.',
      'For panel upgrades and rewiring, raise bids in areas with older housing stock.',
      'Keep commercial campaigns focused on business districts and industrial zones.',
      'Exclude areas with long drive times unless the job value justifies the travel.',
    ],
  },

  conversionJourney: [
    'Google Ads click',
    'Phone call or estimate request',
    'Qualified lead (in area, licensed work needed)',
    'Site visit or estimate booked',
    'Job approved and completed',
    'Revenue by service type',
  ],
  trackingText: "I help track important customer actions, including: calls from Google Ads, calls from your website, contact form submissions, inspection requests, and estimate inquiries. These insights help you understand which campaigns are generating potential customers.",

  subcategories: [
    { title: 'Residential electrical repair', text: 'Outlets, switches, breakers and troubleshooting. High volume, lower job value.' },
    { title: 'Panel and service upgrades', text: 'Panel replacements and 200 amp upgrades. High value and growing demand with electrification.' },
    { title: 'EV charger installation', text: 'Level 2 home chargers and commercial charging. A fast-growing search category.' },
    { title: 'Rewiring and remodel electrical', text: 'Whole-house rewiring, additions and kitchen or basement remodels.' },
    { title: 'Generators and backup power', text: 'Standby generator installation and transfer switches.' },
    { title: 'Commercial electrical', text: 'Tenant improvements, lighting retrofits and service work for businesses and property managers.' },
  ],

  faqs: [
    {
      "question": "Can Google Ads generate emergency electrician calls?",
      "answer": "Yes. You can target searches related to emergency electrical services. Your campaign schedule should match your actual availability."
    },
    {
      "question": "Should residential and commercial electrical services be separate?",
      "answer": "In many cases, yes. They often have different customers, search terms, and project values."
    },
    {
      "question": "Can I target specific cities and ZIP codes?",
      "answer": "Yes. Google Ads allows location targeting to help you focus on the areas your business serves."
    },
    {
      "question": "How do you measure electrical leads?",
      "answer": "You can measure phone calls, contact forms, inspection requests, and other relevant conversion actions."
    }
  ],

  finalCta: {
    "heading": "Let's Get More Customers for Your Electrical Business",
    "text": "Let's review your current advertising and build a strategy around the services you want to grow."
  },

  relatedServices: ['google-ads-management', 'google-ads-conversion-tracking', 'google-search-ads', 'google-ads-audit'],
  relatedIndustries: ['google-ads-for-hvac', 'google-ads-for-plumbers', 'google-ads-for-contractors', 'google-ads-for-home-services'],
};
