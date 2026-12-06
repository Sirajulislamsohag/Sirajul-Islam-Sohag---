import type { IndustryPage } from '../types';

export const lawFirms: IndustryPage = {
  slug: 'google-ads-for-law-firms',
  cardText: "Reach potential clients searching for legal support in relevant practice areas.",
  name: 'Law Firms',
  noun: 'law firms',

  seoTitle: 'Google Ads for Law Firms | Legal PPC Lead Generation',
  metaDescription:
    'Google Ads for law firms focused on high-intent practice-area searches, lead quality, call tracking and cost control for consultations and case inquiries.',
  imageAlt: 'Google Ads PPC campaign for law firms and legal consultations',
  tags: ['Google Ads law firms', 'legal PPC', 'lawyer marketing', 'legal leads', 'call tracking'],
  primaryKeyword: { keyword: 'google ads for law firms', sv: 720, kd: 48 },
  secondaryKeywords: [
    { keyword: 'law firm ppc', sv: 590, kd: 45 },
    { keyword: 'ppc for lawyers', sv: 480, kd: 44 },
    { keyword: 'legal ppc management', sv: 170, kd: 37 },
  ],
  suggestedKeywords: ['attorney google ads', 'personal injury ppc', 'google ads for lawyers', 'law firm lead generation', 'legal advertising google'],
  searchIntent: 'Commercial: partners, managing attorneys and marketing staff at law firms looking for Google Ads management.',

  h1: "Google Ads for Law Firms",
  heroHeadline: "Reach Potential Clients With Targeted Google Ads",
  heroText: "When people need legal help, they often search Google for a lawyer or law firm that handles their specific situation. They may be looking for help with family law, immigration, personal injury, business law, or another legal matter. Google Ads can help your law firm appear in front of people searching for relevant legal services. However, legal keywords can be expensive, and not every inquiry will become a suitable case. Your advertising strategy needs to focus on the right practice areas, relevant searches, and qualified inquiries. I help law firms manage Google Ads with a focus on relevant leads, intake inquiries, and measurable performance.",
  overview: "A well-planned campaign can help your law firm: reach people searching for specific legal services, generate consultation requests, promote individual practice areas, target relevant locations and jurisdictions, measure phone calls and contact forms, and understand advertising costs and lead quality.",
  valueProps: [
    "Reach people searching for specific legal services",
    "Generate consultation requests",
    "Promote individual practice areas",
    "Target relevant locations and jurisdictions",
    "Measure phone calls and contact forms",
    "Understand advertising costs and lead quality"
  ],
  heroImage: {
    src: 'https://images.unsplash.com/photo-1758518729912-bf3a84c400e0',
    alt: 'Two professionals reviewing legal documents at an office desk',
    credit: 'https://unsplash.com/photos/two-colleagues-discussing-documents-at-an-office-desk-XjJmfN7QJj4',
  },
  sectionImage: {
    src: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744',
    alt: 'Law books on a dark wooden shelf in a law office',
    credit: 'https://unsplash.com/photos/book-lot-on-black-wooden-shelf-zeH-ljawHtg',
  },

  challenges: [
    {
      "title": "High Legal Advertising Costs",
      "text": "Some legal keywords are highly competitive. A poorly structured campaign can spend a large budget on searches that never turn into suitable client inquiries."
    },
    {
      "title": "Mixing Different Practice Areas",
      "text": "Family law, personal injury, immigration, and business law attract different types of clients. Separate campaigns can help you manage budgets and tailor your messaging."
    },
    {
      "title": "Unqualified Inquiries",
      "text": "Your firm may receive inquiries about matters outside your practice areas or jurisdiction. Campaign targeting and lead qualification should reflect the type of cases your firm accepts."
    },
    {
      "title": "Free Advice and Job Searches",
      "text": "Searches for legal jobs, law school information, free legal resources, or general advice may not bring potential clients. Negative keywords can help reduce irrelevant traffic."
    },
    {
      "title": "Inaccurate Lead Tracking",
      "text": "Counting every call as a successful conversion can give you an incomplete picture of performance. You need to understand which inquiries are relevant to your legal services."
    }
  ],

  strategy: [
    {
      "title": "Campaigns by Practice Area",
      "text": "Depending on your firm, campaigns may focus on: personal injury law, family law, immigration law, criminal defense, business law, employment law, and estate planning."
    },
    {
      "title": "Target Relevant Legal Keywords",
      "text": "Examples include: personal injury lawyer in [city], family law attorney near me, immigration lawyer in [location], business attorney, and criminal defense lawyer."
    },
    {
      "title": "Location and Jurisdiction Targeting",
      "text": "Legal services often depend on where a firm is licensed and able to operate. I organize location targeting around the jurisdictions your firm serves."
    },
    {
      "title": "Relevant Ad Copy and Landing Pages",
      "text": "Your ads should clearly explain your legal services and encourage potential clients to request a consultation. Landing pages should provide accurate information about your practice areas and contact options."
    },
    {
      "title": "Search Term Optimization",
      "text": "I review search terms and add negative keywords to reduce irrelevant traffic."
    }
  ],

  campaignExamples: [
    {
      campaign: 'Personal Injury - Search',
      goal: 'Qualified case inquiries',
      adGroups: [
        { name: 'Car Accident Lawyer', keywords: ['[car accident lawyer]', '"car accident attorney near me"', '"auto accident lawyer"'] },
        { name: 'Truck Accident', keywords: ['"truck accident lawyer"', '"18 wheeler accident attorney"'] },
        { name: 'Slip and Fall', keywords: ['"slip and fall lawyer"', '"premises liability attorney"'] },
      ],
    },
    {
      campaign: 'Family Law - Search',
      goal: 'Consultation bookings',
      adGroups: [
        { name: 'Divorce Lawyer', keywords: ['[divorce lawyer]', '"divorce attorney near me"'] },
        { name: 'Child Custody', keywords: ['"child custody lawyer"', '"custody attorney"'] },
      ],
    },
    {
      campaign: 'Criminal Defense - Search',
      goal: 'Urgent calls',
      adGroups: [
        { name: 'DUI Lawyer', keywords: ['[dui lawyer]', '"dui attorney near me"', '"dwi lawyer"'] },
        { name: 'Criminal Defense', keywords: ['"criminal defense attorney"', '"criminal lawyer near me"'] },
      ],
    },
    {
      campaign: 'Estate Planning - Search',
      goal: 'Consultation requests',
      adGroups: [
        { name: 'Estate Planning', keywords: ['"estate planning attorney"', '"will and trust lawyer"'] },
        { name: 'Probate', keywords: ['"probate attorney"', '"probate lawyer near me"'] },
      ],
    },
  ],

  negativeKeywords: [
    'free',
    'pro bono',
    'legal aid',
    'jobs',
    'salary',
    'paralegal',
    'law school',
    'lsat',
    'bar exam',
    'definition',
    'what is',
    'how to become',
    'template',
    'forms',
    'diy',
    'reddit',
    'movie',
    'tv show',
    'public defender',
    'student',
  ],

  locationTargeting: {
    intro:
      'Law firms are limited by jurisdiction and licensing. Targeting should match where you can actually take cases and where your intake team can serve clients.',
    points: [
      'Target the counties, cities or metro areas where you are licensed and practice, with "Presence" targeting.',
      'For practice areas tied to specific courts, align targeting with those court districts.',
      'Raise bids in areas with higher case values or lower competition, based on data.',
      'Mention the city and county in ad copy and on landing pages to improve relevance.',
      'Exclude states or regions where you cannot take cases, even if searchers there show interest.',
    ],
  },

  conversionJourney: [
    'Google Ads click',
    'Phone call or intake form',
    'Qualified lead (right practice area, jurisdiction, viable case)',
    'Consultation booked',
    'Retained client or signed case',
    'Case value and revenue',
  ],
  trackingText: "I help measure: calls from Google Ads, calls from your website, consultation request forms, contact inquiries, and other relevant lead actions. Where suitable CRM and intake data are available, you may also be able to evaluate which campaigns generate qualified consultations or signed cases. Sensitive client information should always be handled according to applicable privacy and professional requirements.",

  subcategories: [
    { title: 'Personal injury', text: 'Car, truck and motorcycle accidents, premises liability and medical malpractice. High case value, highest CPCs.' },
    { title: 'Family law', text: 'Divorce, custody, support and adoption. Consultation-driven with strong local intent.' },
    { title: 'Criminal defense and DUI', text: 'Urgent, after-hours searches with immediate call intent.' },
    { title: 'Estate planning and probate', text: 'Lower urgency, higher consideration, strong fit for educational landing pages.' },
    { title: 'Immigration law', text: 'Multilingual search behavior and nationwide intent for some case types.' },
    { title: 'Business, employment and real estate law', text: 'B2B-style inquiries with longer sales cycles and referral-heavy intake.' },
  ],

  faqs: [
    {
      "question": "Are Google Ads effective for law firms?",
      "answer": "Google Ads can help law firms reach people actively searching for legal services. Performance depends on practice area, location, competition, budget, and the quality of your website and intake process."
    },
    {
      "question": "Should law firms create separate campaigns for each practice area?",
      "answer": "In many cases, yes. Separate campaigns can help control budgets and make ads more relevant to specific legal searches."
    },
    {
      "question": "Can Google Ads generate consultation requests?",
      "answer": "Yes. Search campaigns can target people looking for legal services and direct them to relevant consultation or contact pages."
    },
    {
      "question": "Can you track qualified legal leads?",
      "answer": "You can track calls and contact forms. Measuring qualified inquiries or signed cases requires suitable intake or CRM data and an appropriate tracking setup."
    }
  ],

  finalCta: {
    "heading": "Let's Improve Your Law Firm's Google Ads Performance",
    "text": "Let's review your campaigns and identify opportunities to generate more relevant legal inquiries."
  },

  relatedServices: ['google-ads-management', 'google-ads-conversion-tracking', 'google-ads-audit', 'google-search-ads'],
  relatedIndustries: ['google-ads-for-local-businesses', 'google-ads-for-dentists', 'google-ads-for-home-services', 'google-ads-for-contractors'],
};
