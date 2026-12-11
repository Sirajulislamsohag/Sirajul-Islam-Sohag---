import type { StaticBlogPost } from '../types';

const post: StaticBlogPost = {
  slug: 'google-ads-consultant-audit',
  title: 'Google Ads Audit: How a Consultant Checks Your Account',
  category: 'Google Ads Expertise',
  excerpt:
    'What a real Google Ads audit checks, in the order a consultant checks it. See why tracking comes first, how wasted spend is found, and use a priority template to rank every fix.',
  tags: ['Google Ads Audit', 'PPC Audit', 'Wasted Ad Spend', 'Conversion Tracking', 'Google Ads Consultant'],
  author: 'Sirajul Islam Sohag',
  readTime: 10,
  publishedAt: '2026-12-03T15:49:05.000Z',
  updatedAt: '2026-12-11T15:50:44.000Z',
  thumbnailAlt:
    'Google Ads audit process: a consultant checks conversion tracking, search terms, settings, structure, bidding, ads and landing pages in order, then ranks fixes in a priority table',
  seo: {
    metaTitle: 'Google Ads Audit: 9 Checks a Consultant Makes in Order',
    metaDescription:
      'A Google Ads audit, step by step: the 9 checks a consultant runs in order, from tracking to search terms, plus a priority template to rank every fix you find.',
    keywords: [
      'google ads audit',
      'google ads account audit',
      'ppc audit',
      'google ads audit checklist',
      'google ads consultant',
    ],
  },
  keyTakeaways: [
    'A Google Ads audit starts with conversion tracking, because every other number depends on it.',
    'Search terms and location settings are where most wasted spend in local lead accounts shows up.',
    'Optimization score is not an audit. Google says it can reach 100% by dismissing every recommendation.',
    'A useful audit ranks each finding by impact and effort, so you know what to fix first.',
    'Read-only access plus your job values and service areas is enough for a consultant to start.',
  ],
  sourcesChecked: '2026-12-03',
  editorialNote:
    'The wasted spend example and the priority scores are illustrative, not client data. The roofing figures come from a real case study in my portfolio. Google Ads Help pages on optimization score, change history and the search terms report were checked on December 3, 2026.',
  sections: [
    {
      paragraphs: [
        'A Google Ads audit is a structured review of your account that finds wasted budget and the fixes that will lower your cost per lead. A good consultant checks tracking first, then search terms, settings, structure, bidding, ads and landing pages, and ranks every finding by impact.',
        "Google's built-in score is not a substitute. [Google Ads Help on optimization score](https://support.google.com/google-ads/answer/9061546?hl=en) says it runs from 0 to 100%. It also says an account can reach 100% by applying or dismissing every recommendation.",
        'This guide is for US home service owners and marketers who want to know what a real audit covers. You get the order a consultant follows, a priority template and the red flags of a weak audit. I have managed Google Ads for US home service businesses for 3+ years.',
      ],
    },
    {
      title: 'What Is a Google Ads Audit?',
      paragraphs: [
        'A Google Ads audit is a line-by-line check of how your account spends money and what it gets back. Its output is a ranked list of fixes, not a score.',
        'People also call it a Google Ads account audit or a PPC audit. The name matters less than the method. An automated tool can flag missing settings, but it cannot know which leads became paying jobs.',
        '| Option | What it checks | What it misses |\n|---|---|---|\n| Optimization score | Settings and Google recommendations | Lead quality, job value, whether advice fits your business |\n| Automated audit tool | Rule-based checks across the account | Context, such as service areas and seasonality |\n| Consultant audit | Tracking, search terms, settings, structure, bids, ads, pages | Nothing in the account, but it needs your business data |',
        'The last row is the key point. A consultant audit joins account data with business facts, such as job value and service area. That is how it finds fixes a tool cannot see.',
      ],
    },
    {
      title: 'What Does a Consultant Need First?',
      paragraphs: [
        'A consultant needs read-only access to your accounts and a few business facts before starting. Without the business facts, the audit can only judge clicks, not profit.',
        '- Read-only access to Google Ads and Google Analytics 4.\n- Google Tag Manager access, so tracking can be checked tag by tag.\n- Your average job value and the services you most want to sell.\n- The cities and zip codes your crews actually serve.\n- A rough idea of which recent leads became booked jobs.',
        "Change history is also part of the review. [Google Ads Help on change history](https://support.google.com/google-ads/answer/19888) says it covers the past 2 years. A consultant uses it to match performance drops with the edits that caused them.",
      ],
    },
    {
      title: 'The 9 Checks in a Google Ads Audit',
      paragraphs: [
        'A thorough Google Ads audit follows a fixed order, because each check depends on the one before it. Here is the order I use for lead generation accounts.',
        '1. **Conversion tracking.** Are calls and forms counted once, and are the right ones primary?\n2. **Search terms.** Which real searches are spending money without leads?\n3. **Location settings.** Do ads show only to people in your service area?\n4. **Network and schedule settings.** Is budget leaking to Search partners, Display or closed hours?\n5. **Campaign structure.** Can budget be moved toward the services that book jobs?\n6. **Keywords and match types.** Are keywords themed, and do negatives protect broad match?\n7. **Bidding and budget.** Does the bid strategy fit the data, and are budgets limiting the best campaigns?\n8. **Ads and assets.** Do ads match the searches and show calls, locations and offers?\n9. **Landing pages.** Does each ad land on a matching page that loads fast on mobile?',
        'Tracking comes first for a simple reason. If conversions are wrong, every cost per lead in checks 2 to 9 is wrong too.',
      ],
    },
    {
      title: 'Why Does Conversion Tracking Come First?',
      paragraphs: [
        'Conversion tracking comes first because Smart Bidding learns only from the conversions you report. If tracking counts the wrong actions, Google spends more to get more of them.',
        '### What a consultant looks for',
        '- The same call or form counted twice by two different tags.\n- Page views or button clicks set as primary conversions.\n- Calls from ads and calls from the website not tracked at all.\n- Conversion counts in Google Ads that do not match GA4 or the CRM.',
        'The fastest test is a real one. Submit a test form and make a test call, then check that each records once. If you want this done for you, my [conversion tracking service](/services/google-ads-conversion-tracking) covers calls, forms and GA4. For a closer look at phone leads, read how [Google Ads call tracking counts real calls](/blog/google-ads-call-tracking-leads). To find double counting and GA4 gaps yourself, run these [GA4 and Google Tag Manager tracking checks](/blog/ga4-gtm-google-ads-tracking).',
      ],
    },
    {
      title: 'How Does a Consultant Find Wasted Spend?',
      paragraphs: [
        'A consultant finds wasted spend mainly in the search terms report and the location report. These show what people actually typed and where they were.',
        'The [Google Ads Help page on the search terms report](https://support.google.com/google-ads/answer/2472708?hl=en) explains the difference. A keyword is what you add to the account, while a search term is what a person typed. Irrelevant terms become negative keywords.',
        '### Example: a wasted spend calculation (illustrative)',
        'Picture a roofer spending $3,000 a month. Over 30 days, the search terms report shows $450 on searches like roofing jobs, DIY roof patch and shingle prices. That is 15% of the budget on people who will never hire a roofer.',
        'A good audit groups those terms by theme, such as jobs, DIY and supplies. It then gives you a negative keyword list ready to apply. Blocking one word at a time misses the pattern.',
        '### What this looked like in a real account',
        'In my [roofing Google Ads case study](/portfolio/roofing-google-ads), search term analysis removed wasted traffic from broad searches. Cost per conversion fell from $54.76 to $38.99. Monthly ad spend fell from $3.57K to $2.85K while form leads rose.',
      ],
    },
    {
      title: 'What Do Settings and Structure Reveal?',
      paragraphs: [
        'Settings and structure show whether budget can reach the right people and be moved when needed. Small setting errors can quietly waste money for months.',
        'The location option is the first setting I check. Presence or interest can show ads to people outside your area who only searched about it. For most local service businesses, Presence is the safer choice.',
        'Next come networks and schedule. Search partners and the Display Network can add cheap clicks that rarely call. An ad schedule that runs all night may send calls to voicemail.',
        'Structure is the last part of this check. One campaign for every service makes it hard to give repair more budget than gutters. Splitting campaigns only where budget, area or hours differ keeps control without clutter.',
      ],
    },
    {
      title: 'How Are Bidding, Ads and Pages Checked?',
      paragraphs: [
        'Bidding, ads and landing pages are checked against the data from the earlier steps. The question is whether each one fits the account as it really is.',
        '| Area | What a consultant checks | Common finding |\n|---|---|---|\n| Bid strategy | Strategy vs conversion volume and goal | Target CPA set far below real cost per lead |\n| Budget | Limited by budget status, lost impression share | Best campaign capped while weak ones spend freely |\n| Ads | Headlines match searches, assets in use | No call, location or offer assets |\n| Landing pages | Message match, mobile speed, call button | Ads for repair sending people to the home page |',
        'Bidding mistakes often trace back to tracking. A target CPA built on duplicate conversions looks cheap on paper. When tracking is fixed, the real target is usually higher.',
      ],
    },
    {
      title: 'How Should Audit Findings Be Ranked?',
      paragraphs: [
        'Audit findings should be ranked by impact and effort, so the cheapest big wins come first. A list of 40 issues with no order is hard to act on.',
        'Use this template. Score impact from 1 to 5 and ease from 1 to 5, then multiply them. The scores below are illustrative.',
        '| Finding (illustrative) | Impact (1-5) | Ease (1-5) | Priority (out of 25) |\n|---|---|---|---|\n| Calls counted twice | 5 | 5 | 25 |\n| Jobs and DIY search terms spending budget | 4 | 5 | 20 |\n| Location set to Presence or interest | 4 | 5 | 20 |\n| Target CPA below real cost per lead | 4 | 4 | 16 |\n| Repair and replacement in one ad group | 3 | 2 | 6 |\n| Slow mobile landing page | 3 | 2 | 6 |',
        'Fix the top rows this week and plan the bottom rows. Copy the table and fill it in with your own findings.',
      ],
    },
    {
      title: 'What Should an Audit Report Include?',
      paragraphs: [
        'An audit report should include each finding, the evidence, the estimated impact and the fix. You should be able to hand it to any manager and have them act on it.',
        '- A short summary of the three biggest problems.\n- Screenshots or numbers behind every finding.\n- A ranked fix list, like the template above.\n- A negative keyword list ready to apply.\n- Tracking changes, written step by step.',
        '### Red flags in a weak audit',
        'Be careful when an audit only repeats optimization score advice. Other warning signs are no numbers, a full rebuild with no evidence, or a push to raise budget first. More budget on a leaking account usually means more waste.',
      ],
    },
    {
      title: 'Should You Run a PPC Audit Yourself?',
      paragraphs: [
        'You can run a basic PPC audit yourself if you know where to look. A consultant adds speed, pattern spotting and an outside view of decisions your team made. To start, try the 15-minute self-check in my guide to [Google Ads mistakes home service businesses make](/blog/google-ads-mistakes-home-services).',
        '| Factor | DIY audit | Consultant audit |\n|---|---|---|\n| Cost | Your time | A fee, sometimes credited to management |\n| Tracking check | Often skipped | Tested tag by tag |\n| Bias | Hard to judge your own setup | Outside view |\n| Output | Notes and quick fixes | Ranked report and roadmap |',
        'A sensible rhythm is a quick monthly check of search terms and tracking. Get a full audit when you take over an account, before a big budget increase, or after a sudden drop. For warning signs, see [signs you need a Google Ads expert](/blog/google-ads-expert-signs).',
      ],
    },
    {
      title: 'Frequently Asked Questions',
      paragraphs: [
        '**What is included in a Google Ads audit?** A full audit covers conversion tracking, search terms, location and network settings, campaign structure, keywords, bidding, budgets, ads and landing pages. The output is a ranked list of fixes with evidence for each. A good audit also includes a negative keyword list and clear tracking changes.',
        '**How long does a Google Ads audit take?** A small local account usually takes a few business days from access to report. Larger accounts with many campaigns, Performance Max and complex tracking take longer. A quick review of the biggest issues can often be done in one sitting, but a full written audit needs time to test tracking properly.',
        '**How often should you audit your Google Ads account?** Check search terms and tracking monthly. Run a full audit when you take over an account, before raising the budget, after a sudden drop in leads, or roughly once a year. Accounts that change often, or rely heavily on automation, benefit from more frequent reviews.',
        '**Is a free Google Ads audit worth it?** A free audit can be worth it if it points to real numbers in your account. Treat it as a first look, not a full review. Be careful if it only repeats optimization score tips or ends in a hard sales pitch without showing evidence for each finding.',
        '**Does a high optimization score mean my account is healthy?** No. Optimization score estimates how well settings match Google recommendations, from 0 to 100%. Google says an account can reach 100% by applying or dismissing every recommendation. It does not measure lead quality or cost per booked job, so a high score can hide real waste.',
        '**What access does a Google Ads auditor need?** Read-only access to Google Ads and Google Analytics 4 is enough to start. Google Tag Manager access helps check tracking in detail. You keep full ownership and can remove access at any time. Share your job values and service areas too, so findings reflect profit, not clicks.',
      ],
    },
    {
      title: 'Get a Clear Fix List, Not a Score',
      paragraphs: [
        'A Google Ads audit checks tracking first, then search terms, settings, structure, bidding, ads and pages. A good one ranks every finding by impact and effort, so you fix the costly problems first.',
        'Want a consultant to run these checks on your account? Start with a [Google Ads audit](/services/google-ads-audit), browse real results in my [portfolio](/portfolio), or [contact me](/contact) to talk through your goals.',
      ],
    },
  ],
};

export default post;
