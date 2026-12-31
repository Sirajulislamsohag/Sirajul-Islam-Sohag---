import type { StaticBlogPost } from '../types';

const post: StaticBlogPost = {
  slug: 'negative-keywords-google-ads',
  title: 'Negative Keywords in Google Ads: Cut Wasted Spend in 2026',
  category: 'Google PPC Campaign Management',
  excerpt:
    'How negative keywords work in Google Ads: match types, where to add them, a home service starter list, a simple block-or-keep rule and the mistakes that block real customers.',
  tags: ['Negative Keywords', 'Google Ads', 'Search Terms Report', 'Wasted Ad Spend', 'PPC Management'],
  author: 'Sirajul Islam Sohag',
  readTime: 12,
  publishedAt: '2026-12-07T15:53:52.000Z',
  updatedAt: '2026-12-31T15:49:10.000Z',
  thumbnailAlt:
    'Negative keyword starter list for a home service Google Ads account, grouped into jobs, DIY, supplies and free themes with match types and levels',
  seo: {
    metaTitle: 'Negative Keywords in Google Ads: Cut Wasted Spend in 2026',
    metaDescription:
      'Negative keywords stop Google Ads from showing on searches that never become leads. Learn match types, where to add them, and get a home service starter list.',
    keywords: [
      'negative keywords',
      'negative keyword list',
      'negative keyword match types',
      'google ads search terms report',
      'how to add negative keywords in google ads',
    ],
  },
  keyTakeaways: [
    'Negative keywords stop your ads from showing on searches that will never become customers.',
    'Negatives do not match close variants, so add plurals and common misspellings yourself.',
    'Shared negative keyword lists keep job, DIY and supply blocks the same across every campaign.',
    'Block a search term when it spends well past your target cost per lead with no leads.',
    'Never block words buyers use, such as cost, price, near me or emergency.',
    'Review the search terms report weekly at first, then at least monthly.',
  ],
  sourcesChecked: '2026-12-07',
  editorialNote:
    'The block-or-keep calculation and the cost per lead figures in it are illustrative, not client data. The roofing figures (187 to 1.03K clicks and $176 to $36.67 cost per conversion) come from a real case study in my portfolio. The Google Ads Help pages on negative keywords, negative keyword lists and the search terms report, and the Search Engine Journal report on new searches, were checked on December 7, 2026.',
  sections: [
    {
      paragraphs: [
        'Negative keywords are words you add in Google Ads to stop your ads from showing on searches that will never become customers. They protect your budget by blocking job seekers, DIY researchers and other wasted clicks, so more spend reaches people ready to call.',
        'This is never a one-time job, because searches keep changing. In 2025, Google\'s John Mueller said about 15% of daily searches are still brand new, [as reported by Search Engine Journal](https://www.searchenginejournal.com/google-revisits-15-unseen-queries-statistic-in-context-of-ai-search/512532/).',
        'This guide is for US home service owners who run Search or Performance Max campaigns. You will get the match type rules, a starter list, a block-or-keep rule and a review routine. I have managed Google Ads campaigns for US home service businesses for 3+ years.',
      ],
    },
    {
      title: 'What Are Negative Keywords in Google Ads?',
      paragraphs: [
        'A negative keyword is a word or phrase that tells Google not to show your ad when a search contains it. Regular keywords decide where your ads can appear, and negatives decide where they must not.',
        'Picture a plumbing company bidding on "plumber near me". Without negatives, that keyword can also match "plumber jobs near me" or "plumber salary". Every click from a job seeker costs the same as a click from a homeowner with a burst pipe. My guide to [Google lead generation for plumbers](/blog/google-lead-generation-plumbers) pairs these negatives with a call qualifying script.',
        'Adding "jobs" and "salary" as negatives closes that gap. Your ads keep showing to homeowners, and the job seekers see someone else\'s ad. That is the whole idea: spend less on the wrong people so more budget reaches the right ones.',
      ],
    },
    {
      title: 'How Do Negative Keyword Match Types Work?',
      paragraphs: [
        'Negative keyword match types control how strictly a negative blocks a search. Broad blocks searches with all the words in any order, phrase blocks the words in the same order, and exact blocks only that precise search.',
        'Here is how each one treats a negative for "roofing jobs", based on [Google\'s negative keywords guide](https://support.google.com/google-ads/answer/2453972?hl=en).',
        '| Negative match type | How you enter it | Blocks | Does not block |\n|---|---|---|---|\n| Negative broad | roofing jobs | "roofing jobs near me", "jobs in roofing" | "roofing job" (singular) |\n| Negative phrase | "roofing jobs" | "roofing jobs near me" | "jobs in roofing" |\n| Negative exact | [roofing jobs] | "roofing jobs" only | "roofing jobs near me" |',
        'The key detail is that negatives do not match close variants. Blocking "jobs" does not block "job", and a misspelling slips through too. Add the singular, the plural and common misspellings as separate negatives.',
        'For most service businesses, broad negatives on single words work best for clear junk themes like jobs or DIY. Phrase and exact negatives suit cases where one word is fine alone but wrong in a certain phrase.',
      ],
    },
    {
      title: 'Where Should You Add Negative Keywords?',
      paragraphs: [
        'You can add negative keywords at four levels: ad group, campaign, shared list or account. The right level depends on whether the search is junk for the whole business or only wrong for one campaign.',
        '| Level | Use it for | Example |\n|---|---|---|\n| Ad group | Sending a search to the right ad group | Block "replacement" in the repair ad group |\n| Campaign | Searches wrong for one campaign only | Block "commercial" in a residential campaign |\n| Shared negative keyword list | Junk themes used across many campaigns | Jobs, DIY and supply terms |\n| Account level | Searches you never want anywhere | Services you do not offer at all |',
        'Shared lists save the most time. [Google\'s guide to negative keyword lists](https://support.google.com/google-ads/answer/2453983?hl=en) allows up to 20 lists per account, with up to 5,000 negatives each. Account-level negatives have a separate cap of 1,000.',
        'Ad group negatives also route traffic. If "roof repair" and "roof replacement" sit in different ad groups, a negative on "replacement" in the repair group keeps each search with its best ad. My guide to [Google PPC campaign structure](/blog/google-ppc-campaign-structure) shows how this fits a full account.',
      ],
    },
    {
      title: 'How Do You Find Negative Keywords?',
      paragraphs: [
        'The best source is the search terms report, which shows the real searches that triggered your ads. Start with a list built before launch, then grow it every week from that report.',
        '1. **Build a starter list before launch.** Add the jobs, DIY, supplies and free themes from the template below.\n2. **Open the search terms report.** Sort by cost so the most expensive searches come first.\n3. **Look for words, not just searches.** If "salary" appears in five searches, one broad negative blocks all five.\n4. **Choose the match type on purpose.** Terms added from this report default to exact match.\n5. **Pick the level.** Junk themes go to a shared list, routing negatives go to the ad group.\n6. **Write down what you blocked and why.** A short log stops someone from undoing it later.',
        'Step 4 catches many people out. [Google\'s search terms report guide](https://support.google.com/google-ads/answer/7102466?hl=en) notes that negatives added from the report in Search campaigns are exact match by default. An exact negative blocks one search, while the junk word keeps showing up in new ones.',
        'Searching your main keywords on Google also helps. Autocomplete suggestions often show the job, training and DIY searches that share your service words.',
      ],
    },
    {
      title: 'When Should You Block a Search Term?',
      paragraphs: [
        'Block a search term at once if it can never become a customer, like a job search. If the intent is unclear, wait until it has spent more than your target cost per lead with no leads, then block it.',
        'Clear junk needs no data. A search for "HVAC technician salary" will not book a service call, no matter how long you wait. Unclear searches deserve a fair test, because some odd searches do convert.',
        '### Example block-or-keep rule (illustrative numbers)',
        '| Search term | Spend | Leads | Target cost per lead | Decision |\n|---|---|---|---|---|\n| water heater repair cost | $64 | 1 | $80 | Keep, it is producing leads |\n| how to drain a water heater | $41 | 0 | $80 | Block now, DIY intent |\n| tankless water heater brands | $52 | 0 | $80 | Watch, under the target |\n| water heater recall | $96 | 0 | $80 | Block, spent 1.2x target with no lead |',
        'In this example, the rule is simple. Unclear terms that pass 1x to 1.5x your target cost per lead without a lead get blocked. The numbers are made up to show the math, so set the multiple from your own job value.',
      ],
    },
    {
      title: 'Negative Keyword List for Home Services',
      paragraphs: [
        'Most home service accounts need the same five junk themes blocked before launch. Copy this negative keyword list as a starting point, then trim anything that conflicts with your services.',
        '| Theme | Example negatives | Match type | Level | Watch out for |\n|---|---|---|---|---|\n| Jobs and careers | jobs, job, hiring, salary, careers, apprentice | Broad | Shared list | Rarely a problem |\n| Training and licensing | course, school, certification, license exam | Broad | Shared list | "Licensed" is a buying word, keep it |\n| DIY and how-to | how to, diy, youtube, tutorial | Phrase or broad | Shared list | "How much" is a buying search |\n| Parts and supplies | home depot, lowes, wholesale, parts | Broad | Shared list | Block "parts" only if you never sell parts |\n| Free and cheap | free, cheap | Exact or phrase | Campaign | "Free estimate" searchers often book |\n| Services you skip | commercial, industrial, rental | Broad | Campaign or account | Only if you truly never do them |',
        'Note the "free" row. A broad negative on "free" blocks "free roof inspection" and "free estimate", which are often strong leads. Use exact or phrase negatives such as "free diy" instead of a blanket block. Cleaning companies can start from this [negative keyword list for house cleaning businesses](/blog/house-cleaning-keywords). Heating and cooling companies can use the [HVAC Google Ads keywords and negatives list](/blog/hvac-google-ads-keywords).',
      ],
    },
    {
      title: 'What Should You Never Block?',
      paragraphs: [
        'Never block words that buyers use while comparing options, such as cost, price, near me, emergency or a city you serve. These searches can look like research, but they often come from people close to hiring.',
        '- **Price words:** "AC replacement cost" is a homeowner getting ready to buy, not a student.\n- **Urgency words:** "emergency" and "24 hour" searches are often the most valuable calls.\n- **Local words:** "near me" and your city names show local intent.\n- **Your own brand:** a broad negative copied from another account can block your business name.\n- **Words inside your keywords:** a negative that matches your own keyword stops it from showing.',
        'The last point is a conflict. Google Ads may flag some conflicts in the recommendations page, but it is safer to check yourself. Before adding a broad negative, search your keyword list for that word.',
        'Over-blocking is the quiet mistake. Leads drop slowly, and nobody links the drop to a negative added weeks earlier. That is why a log of what you blocked and when matters so much.',
      ],
    },
    {
      title: 'Do Negative Keywords Work in Performance Max?',
      paragraphs: [
        'Yes, negative keywords now work in Performance Max for Search and Shopping inventory. Account-level negatives apply to Performance Max on their own, and Google now also allows campaign-level negatives there.',
        'This matters for service businesses because Performance Max picks its own searches. Without negatives, it can spend on job seekers and DIY searches just like a loose Search campaign.',
        '| Campaign type | Account-level negatives | Campaign-level negatives | Where to review searches |\n|---|---|---|---|\n| Search | Yes | Yes, plus ad group level | Search terms report |\n| Performance Max | Yes | Yes | Search terms insights |\n| Display and Video | Considered, but less precise | Yes | Placement reports |',
        'Apply the same shared junk themes to Performance Max that you use in Search. Then review its search terms insights each month, because its searches drift more than a tight Search campaign.',
      ],
    },
    {
      title: 'Real Example: Roofing Search Term Cleanup',
      paragraphs: [
        'In a real roofing account, cleaning up search terms with negatives was a key part of the turnaround. Part of the budget was going to low-intent searches that never became roofing leads.',
        'In my [roofing and construction Google Ads case study](/portfolio/roofing-construction-google-ads), I reviewed the search terms and added negatives for irrelevant queries. I also narrowed targeting to local roofing searches and restructured campaigns by service. Within a month, clicks grew from 187 to 1.03K.',
        'Cost per conversion fell from $176 to $36.67 over the same month. Negatives were one part of that change, next to the new structure and ad copy. Still, the result shows how much budget low-intent searches can quietly absorb.',
      ],
    },
    {
      title: 'How Often Should You Review Negatives?',
      paragraphs: [
        'Review the search terms report weekly for the first month of any new campaign, then at least monthly once it is stable. New searches appear all the time, so a list built once will slowly fall behind.',
        '| Account stage | Search terms review | Negative keyword list check |\n|---|---|---|\n| First month after launch | Weekly | Weekly |\n| Stable account | Every 1 to 2 weeks | Monthly |\n| After a big change (new service, broad match, Performance Max) | Weekly for 3 to 4 weeks | Weekly |\n| Quarterly | Look for blocked words that now match services | Remove outdated negatives |',
        'The quarterly check is the one most people skip. If you add a new service, an old negative may now block it. My [Google Search ads management](/services/google-search-ads) includes negative list upkeep as part of the weekly routine.',
        'If you are not sure how much your account wastes today, a [Google Ads audit](/services/google-ads-audit) lists the costly search terms and gives you a negative list ready to apply.',
      ],
    },
    {
      title: 'Frequently Asked Questions',
      paragraphs: [
        '**What are negative keywords in Google Ads?** Negative keywords are words or phrases that stop your ads from showing on certain searches. For example, a roofer can add "jobs" so ads do not show for "roofing jobs near me". They cut wasted clicks, protect your budget and leave more spend for searches from real customers.',
        '**How many negative keywords should I have?** There is no ideal number. Start with the junk themes most service accounts share, such as jobs, DIY, supplies and services you do not offer. Then let the list grow from the search terms report. Quality matters more than size, because one wrong negative can block real leads.',
        '**Should negative keywords be broad, phrase or exact?** Use broad negatives for single junk words like jobs or salary. Use phrase negatives when the word order matters, and exact negatives to block one precise search. Remember that negatives do not match close variants, so add singular and plural forms yourself.',
        '**Can negative keywords hurt my campaign?** Yes, if they block searches that buyers use. A broad negative on "free" can block "free estimate" searches, and a negative on "cost" can block people ready to buy. Check each new negative against your keyword list and watch lead volume after big changes.',
        '**How do I add negative keywords in Google Ads?** Open the search terms report, tick the searches you want to block and click "Add as negative keyword". Choose the ad group, campaign or a shared list, then save. You can also add them from the negative keywords tab or in account settings for account-level negatives.',
        '**What is the difference between a negative keyword list and account-level negatives?** A negative keyword list is a shared list you apply to chosen campaigns. Account-level negatives apply to all Search and Shopping inventory in the account automatically. Use lists for junk themes you manage in one place, and account-level negatives for searches you never want anywhere.',
        '**How often should I update my negative keywords?** Check search terms weekly in the first month of a campaign. After that, review every one to two weeks and check your lists monthly. Recheck after adding a new service, switching to broad match or launching Performance Max, because each change brings in new searches.',
      ],
    },
    {
      title: 'The Short Answer: Block Waste, Not Buyers',
      paragraphs: [
        'Negative keywords stop your ads from showing on searches that will never become customers, like jobs, DIY and supply searches. Use shared lists for junk themes, choose match types on purpose and review the search terms report every week or two.',
        'Want to know how much of your budget goes to the wrong searches? Start with a [Google Ads audit](/services/google-ads-audit), or [contact me](/contact) to talk about your account.',
      ],
    },
  ],
};

export default post;
