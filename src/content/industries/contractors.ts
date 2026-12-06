import type { IndustryPage } from '../types';

export const contractors: IndustryPage = {
  slug: 'google-ads-for-contractors',
  cardText: "Connect with people planning renovations, remodeling, additions, and construction projects.",
  name: 'Contractors',
  noun: 'contractors',

  seoTitle: 'Google Ads for Contractors | PPC Lead Generation',
  metaDescription:
    'Google Ads for contractors targeting high-value projects, local searches and service areas to generate qualified calls, form leads and project inquiries.',
  imageAlt: 'Contractor Google Ads campaign dashboard showing calls and form leads',
  tags: ['Google Ads for Contractors', 'Contractor PPC', 'Contractor Lead Generation', 'Construction Marketing', 'Google Ads Management', 'Local Service Advertising'],
  primaryKeyword: { keyword: 'google ads for contractors', sv: 500 },
  secondaryKeywords: [
    { keyword: 'contractor google ads', sv: 200 },
    { keyword: 'google ads contractor', sv: 200 },
  ],
  suggestedKeywords: ['general contractor ppc', 'remodeling contractor google ads', 'construction company google ads', 'contractor lead generation', 'kitchen remodel leads'],
  searchIntent: 'Commercial: general contractors, remodelers and construction companies looking for Google Ads management to win higher-value projects.',

  h1: "Google Ads for Contractors",
  heroHeadline: "Attract Better Projects With a Smarter Google Ads Strategy",
  heroText: "For contractors, getting more inquiries is not always the main goal. You want the right projects. A small repair request and a complete kitchen renovation can have very different business values. Your advertising strategy should reflect that. Google Ads can help contractors reach people searching for construction, remodeling, renovation, and home improvement services. I help contractors manage Google Ads campaigns with a focus on qualified project inquiries, estimate requests, and measurable business growth.",
  overview: "A properly planned campaign can help you: generate more renovation inquiries, promote kitchen and bathroom remodeling, attract construction project leads, reach customers looking for home additions, target specific locations, and measure estimate and consultation requests.",
  valueProps: [
    "Generate more renovation inquiries",
    "Promote kitchen and bathroom remodeling",
    "Attract construction project leads",
    "Reach customers looking for home additions",
    "Target specific locations",
    "Measure estimate and consultation requests"
  ],
  heroImage: {
    src: 'https://images.unsplash.com/photo-1772442198624-4fc4d7281e89',
    alt: 'Contractor reviewing blueprints on a construction site',
    credit: 'https://unsplash.com/photos/man-reviews-blueprints-at-construction-site-9gCRnfwSkwo',
  },
  sectionImage: {
    src: 'https://images.unsplash.com/photo-1618832515490-e181c4794a45',
    alt: 'Kitchen remodeling project with cabinets protected during renovation',
    credit: 'https://unsplash.com/photos/kitchen-renovation-with-white-cabinets-UqNEbyRQ660',
  },

  challenges: [
    {
      "title": "Getting Too Many Small or Irrelevant Requests",
      "text": "A general search like \"contractor near me\" can attract people looking for small repairs, handyman services, or larger construction projects. Your campaign structure should focus on the types of projects you actually want."
    },
    {
      "title": "Different Project Values",
      "text": "Kitchen remodeling, bathroom renovation, home additions, and commercial construction can have very different project values. Separate campaigns can help you manage budgets based on project priorities."
    },
    {
      "title": "Long Decision-Making Processes",
      "text": "Construction and remodeling projects often require research, planning, and multiple discussions before a customer makes a decision. Your reporting should consider the customer journey, not just the first website visit."
    },
    {
      "title": "DIY and Supplier Traffic",
      "text": "Searches for construction materials, project ideas, tools, and DIY instructions may not generate customer inquiries. Negative keywords help reduce irrelevant traffic."
    },
    {
      "title": "Weak Landing Pages",
      "text": "A general home page may not answer the questions of someone looking for a specific renovation service. Dedicated service pages can help improve relevance and encourage inquiries."
    }
  ],

  strategy: [
    {
      "title": "Campaigns by Project Type",
      "text": "Depending on your business, campaigns may focus on: kitchen remodeling, bathroom remodeling, home renovation, home additions, basement finishing, commercial construction, and general contracting."
    },
    {
      "title": "Keyword Research",
      "text": "I focus on relevant searches that show customers are looking for contractors. Examples include: remodeling contractor in [city], kitchen renovation company, bathroom remodeling services, home addition contractor, and construction company near me."
    },
    {
      "title": "Location Targeting",
      "text": "I focus on the areas where your company can take on projects."
    },
    {
      "title": "Relevant Ads and Landing Pages",
      "text": "Your ads should clearly explain your services and encourage customers to request an estimate or consultation."
    },
    {
      "title": "Search Term Optimization",
      "text": "I regularly review search terms and add negative keywords to reduce unwanted clicks."
    }
  ],

  campaignExamples: [
    {
      campaign: 'Kitchen Remodeling - Search',
      goal: 'In-home consultation requests',
      adGroups: [
        { name: 'Kitchen Remodel', keywords: ['[kitchen remodeling contractor]', '"kitchen remodel near me"', '"kitchen renovation company"'] },
        { name: 'Kitchen Remodel Cost', keywords: ['"kitchen remodel cost"', '"how much does a kitchen remodel cost"'] },
      ],
    },
    {
      campaign: 'Bathroom Remodeling - Search',
      goal: 'Consultation requests',
      adGroups: [
        { name: 'Bathroom Remodel', keywords: ['[bathroom remodeling contractor]', '"bathroom remodel near me"'] },
        { name: 'Shower Conversion', keywords: ['"tub to shower conversion"', '"walk in shower installation"'] },
      ],
    },
    {
      campaign: 'Additions and Basements - Search',
      goal: 'Large project inquiries',
      adGroups: [
        { name: 'Home Additions', keywords: ['"home addition contractor"', '"room addition cost"'] },
        { name: 'Basement Finishing', keywords: ['"basement finishing contractor"', '"finish basement cost"'] },
      ],
    },
    {
      campaign: 'General Contractor - Search (capped)',
      goal: 'Controlled coverage of broad terms',
      adGroups: [
        { name: 'General Contractor', keywords: ['[general contractor near me]', '"licensed general contractor"', '"home renovation contractor"'] },
      ],
    },
  ],

  negativeKeywords: [
    'jobs',
    'hiring',
    'salary',
    'license',
    'exam',
    'school',
    'diy',
    'how to',
    'youtube',
    'home depot',
    'lowes',
    'supply',
    'cabinets for sale',
    'materials',
    'software',
    'template',
    'contract template',
    'lawsuit',
    'complaints',
    'handyman',
  ],

  locationTargeting: {
    intro:
      'Project value varies a lot by neighborhood. Contractor targeting should follow where your profitable projects come from, not just where you are willing to drive.',
    points: [
      'Target cities and ZIP codes where home values support your project pricing, with "Presence" targeting.',
      'Raise bids in neighborhoods with older homes and active renovation permits.',
      'Keep commercial campaigns focused on business districts and development areas.',
      'Mention service cities in ad copy and on project landing pages.',
      'Exclude far-out areas where travel time makes projects less profitable.',
    ],
  },

  conversionJourney: [
    'Google Ads click',
    'Phone call or consultation request',
    'Qualified lead (in area, project type and budget fit)',
    'In-home consultation booked',
    'Proposal and signed contract',
    'Project revenue',
  ],
  trackingText: "I help measure: phone calls, project inquiry forms, estimate requests, consultation bookings, and other important customer actions. If your CRM tracks project stages and signed contracts, this information can help you understand the business value of your advertising.",

  subcategories: [
    { title: 'Kitchen and bathroom remodelers', text: 'The highest-volume remodeling searches with strong cost-research intent.' },
    { title: 'General contractors and design-build', text: 'Whole-home renovations, additions and custom projects.' },
    { title: 'Basement finishing and specialty remodelers', text: 'Focused project types with dedicated search demand.' },
    { title: 'Exterior contractors', text: 'Decks, siding, windows and outdoor living projects.' },
    { title: 'Commercial contractors', text: 'Tenant improvements, build-outs and renovations for business clients.' },
    { title: 'Custom home builders', text: 'Long cycles and high values, with land and lot searches in the mix.' },
  ],

  faqs: [
    {
      "question": "Can Google Ads help contractors get larger projects?",
      "answer": "Yes. You can build campaigns around higher-value services such as kitchen remodeling, home additions, and commercial construction. Results depend on your market, offer, budget, and website."
    },
    {
      "question": "Should contractors advertise every service in one campaign?",
      "answer": "Not necessarily. Separating important project types can help you manage budgets and understand performance."
    },
    {
      "question": "Can Google Ads generate estimate requests?",
      "answer": "Yes. Search campaigns can reach people looking for contractors, while relevant landing pages can encourage them to request estimates."
    },
    {
      "question": "Can you track signed construction projects?",
      "answer": "You can track initial inquiries through calls and forms. Tracking signed projects requires suitable CRM data and an appropriate integration."
    }
  ],

  finalCta: {
    "heading": "Ready to Attract Better Construction Projects?",
    "text": "Let's create a Google Ads strategy that focuses on the projects your business wants to win."
  },

  relatedServices: ['google-ads-management', 'google-ads-conversion-tracking', 'google-ads-audit', 'google-search-ads'],
  relatedIndustries: ['google-ads-for-roofing', 'google-ads-for-home-services', 'google-ads-for-electricians', 'google-ads-for-plumbers'],
};
