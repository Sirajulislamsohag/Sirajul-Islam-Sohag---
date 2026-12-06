import type { StaticBlogPost } from '../types';

const post: StaticBlogPost = {
  slug: 'google-ads-manager-report',
  title: 'Google Ads Report: What Your Manager Should Show You',
  category: 'Google PPC Campaign Management',
  excerpt:
    'What a Google Ads report from your manager should include: the 8 sections that matter, which metrics are vanity, how to check the numbers yourself, red flags, and a copyable template.',
  tags: ['Google Ads Reporting', 'PPC Reporting', 'Google Ads Manager', 'Cost per Lead', 'Looker Studio'],
  author: 'Sirajul Islam Sohag',
  readTime: 11,
  publishedAt: '2026-12-06T15:58:00.000Z',
  thumbnailAlt:
    'Google Ads report template showing spend, calls, forms, cost per lead, qualified leads and booked jobs compared with last month',
  seo: {
    metaTitle: 'Google Ads Report: What Your Manager Should Show You',
    metaDescription:
      'A Google Ads report should show spend, real leads, cost per lead and what changed. See the 8 sections to expect, the red flags, and a free template to copy.',
    keywords: [
      'google ads report',
      'google ads monthly report',
      'ppc report for clients',
      'google ads reporting metrics',
      'google ads report template',
    ],
  },
  keyTakeaways: [
    'A Google Ads report should lead with spend, real leads, cost per lead and booked jobs, not clicks.',
    'Calls and forms should be reported separately, by campaign or service.',
    'The Conversions column only counts primary actions. All conversions also counts secondary actions, so the two can differ a lot.',
    'Every report should list the changes made, what did not work and next month\'s plan.',
    'You can check any report yourself with admin access, Report Editor and change history.',
  ],
  sourcesChecked: '2026-12-06',
  editorialNote:
    'The numbers in the report template are illustrative, not client data. The calls, form leads, cost per conversion and spend figures in the honest report example come from a real home services case study in my portfolio. The Gartner 2025 CMO Spend Survey and the Google Ads Help pages on All conversions, Report Editor and change history were checked on December 6, 2026.',
  sections: [
    {
      paragraphs: [
        'A Google Ads report should show what you spent, how many real leads you got, and what each lead cost. It should also explain what your manager changed, what did not work, and the plan for next month, with clicks kept as supporting detail.',
        'That clarity matters more when money is tight. [Gartner\'s 2025 CMO Spend Survey](https://www.gartner.com/en/newsroom/press-releases/2025-05-12-gartner-2025-cmo-spend-survey-reveals-marketing-budgets-have-flatlined-at-seven-percent-of-overall-company-revenue) found marketing budgets flat at 7.7% of company revenue. In the same survey, 59% of marketing leaders said their budget was not enough for their strategy.',
        'This guide is for US business owners who pay someone to run Google Ads. You will get the 8 sections every report needs, a metric priority table, red flags, and a copyable template. I have managed Google Ads for US home service businesses for 3+ years.',
      ],
    },
    {
      title: 'What Is a Google Ads Report?',
      paragraphs: [
        'A Google Ads report is a summary of what your ad spend produced over a set period, usually a month. A good one turns account data into a few clear answers: what you got, what it cost and what happens next.',
        'Reports come in three common forms. Most businesses need the first one, and many benefit from the second as well.',
        '| Report type | What it is | Best for | Weak spot |\n|---|---|---|---|\n| Monthly written report | A short PDF, email or doc from your manager | Explaining results, changes and next steps | Only as honest as the person writing it |\n| Live dashboard | A Looker Studio page that updates on its own | Checking numbers any day without logging in | Shows numbers, not reasons |\n| Scheduled Google Ads report | A Report Editor table emailed by Google | Raw numbers straight from the account | Hard to read without context |',
        'The written report is where your manager explains the numbers. The dashboard and the scheduled report are where you check them.',
      ],
    },
    {
      title: 'What Should a Google Ads Report Include?',
      paragraphs: [
        'A Google Ads report should include 8 sections, from spend and leads to next month\'s plan. Each one answers a question you would otherwise have to ask, so nothing important hides between the lines.',
        '1. **Spend against budget.** What you spent this month, compared with your plan and with last month.\n2. **Leads by type.** Phone calls and form submissions counted separately, never blended into one vague number.\n3. **Cost per lead by campaign or service.** One average hides the campaign that is wasting money.\n4. **Lead quality.** How many leads your team marked as real, qualified customers.\n5. **Cost per booked job or revenue.** What it cost to win actual work, once you share job outcomes.\n6. **Changes made and why.** Keywords added, negatives blocked, bids or budgets moved.\n7. **What did not work.** A test that failed or a metric that went the wrong way, said plainly.\n8. **Next month\'s plan.** Two or three priorities, each tied to a number above.',
        'Sections 4 and 5 need your help. Your manager cannot see which callers booked a job unless your team records it. Even a simple spreadsheet of lead outcomes makes the report far more useful.',
        'For the routine work that should sit behind each report, see my guide to [what a Google Ads manager does every month](/blog/what-does-a-google-ads-manager-do).',
      ],
    },
    {
      title: 'Which Metrics Matter Most?',
      paragraphs: [
        'The metrics that matter most are the ones tied to money: spend, leads, cost per lead and booked jobs. Clicks, impressions and click-through rate are diagnostic. They help explain a change, but they should never be the headline.',
        '| Metric | What it tells you | Decision it drives | Report priority |\n|---|---|---|---|\n| Cost per lead | What each call or form cost | Where to move budget | Headline |\n| Leads (calls and forms) | How many people contacted you | Whether volume meets your goal | Headline |\n| Cost per booked job | What it cost to win real work | Whether ads are profitable | Headline, when you share outcomes |\n| Search impression share | How often your ads showed when they could | Whether budget or rank limits growth | Supporting |\n| Conversion rate | Share of clicks that became leads | Whether landing pages work | Supporting |\n| Cost per click | Price of each visit | Whether competition is rising | Supporting |\n| Click-through rate | Share of people who clicked your ad | Whether ads match searches | Diagnostic only |\n| Impressions | How often ads showed | Little on its own | Diagnostic only |',
        'A report that opens with impressions is selling activity, not results. Ask your manager to put cost per lead and booked jobs on the first page.',
      ],
    },
    {
      title: 'Why Do Report Conversions Differ From Your Leads?',
      paragraphs: [
        'Report conversions often differ from your real leads because Google Ads can count actions that are not leads. The most common causes are secondary actions, duplicate counting and settings that count clicks on a phone number as calls.',
        'Google Ads has two conversion columns. [Google\'s guide to All conversions](https://support.google.com/google-ads/answer/3419678) explains that the Conversions column holds primary actions used for bidding. All conversions adds secondary actions, view-through conversions and some other types.',
        'So a report quoting All conversions can look much bigger than your phone log. Ask which column the report uses. Then ask which actions count as primary in that column.',
        '### Quick conversion sanity check',
        '- Count the calls and forms your team actually received last month.\n- Compare that number with the conversions in the report.\n- If the report is far higher, ask for a list of every primary conversion action.\n- Look for page views, button clicks or duplicate form tags counted as leads.',
        'If the numbers still do not match, the tracking needs fixing before any other change. My post on [Google Ads call tracking](/blog/google-ads-call-tracking-leads) covers the call side in detail.',
      ],
    },
    {
      title: 'How Often Should You Get a Report?',
      paragraphs: [
        'Most local service businesses should get one written report each month, plus a quick check-in when something big changes. Weekly written reports usually add noise, because a week of data is too small to judge.',
        '| Frequency | What to expect | Who does it |\n|---|---|---|\n| Daily or any time | Live dashboard with spend and leads | Automatic |\n| Weekly | Search terms, budget pacing and tracking checks | Your manager, inside the account |\n| Monthly | Written report with the 8 sections above | Your manager, sent to you |\n| Quarterly | Review of goals, budget and lead quality trends | You and your manager together |',
        'A live dashboard removes the waiting. My [Looker Studio dashboard service](/services/looker-studio-dashboard) puts Google Ads, GA4 and lead data on one page that updates by itself.',
      ],
    },
    {
      title: 'What Does an Honest Report Look Like?',
      paragraphs: [
        'An honest report shows the good news next to the context that explains it. The most common gap is growth reported without the spend that paid for it.',
        'Here is a real example from my [home services Google Ads case study](/portfolio/home-services-google-ads). Between October and December 2025, monthly phone calls grew from 67 to 282. Form leads grew from 54 to 117.',
        'Those are strong numbers on their own. But monthly ad spend also rose from $9.88K to $27.6K, so part of the growth came from a bigger budget. The fair measure is cost per conversion, which fell from $104 to $92.53.',
        'A report that only said "calls up more than 4x" would be true and still misleading. A good Google Ads report puts spend, volume and cost per lead side by side. Then you can judge the result yourself.',
      ],
    },
    {
      title: 'How Can You Check the Report Yourself?',
      paragraphs: [
        'You can check any report yourself if you own the account and have admin access. Google Ads gives you the same tools your manager uses, and these checks fit into a short monthly routine.',
        '1. **Confirm your access.** Make sure you hold admin access to your own Google Ads account and billing.\n2. **Schedule a raw report.** [Google\'s Report Editor guide](https://support.google.com/google-ads/answer/7489070) shows how to build a table and email it to yourself on a schedule.\n3. **Match spend.** Compare the spend in the report with the charges on your Google Ads billing page.\n4. **Match leads.** Compare reported calls and forms with what your team logged.\n5. **Read change history.** [Google\'s change history page](https://support.google.com/google-ads/answer/19888) shows who changed what and when, for up to 2 years.\n6. **Scan search terms.** Open the search terms report and look for obvious junk with spend.',
        'If the changes listed in the report do not appear in change history, ask why. Real work leaves a trail in the account.',
      ],
    },
    {
      title: 'Red Flags in a Google Ads Report',
      paragraphs: [
        'The biggest red flag is a report that never mentions leads or cost per lead. Next is a conversion count far higher than the calls and forms your team received.',
        '- The first page shows only clicks, impressions and click-through rate.\n- Calls and forms are blended into one "conversions" number.\n- All conversions is quoted without saying so.\n- No changes are listed, or the same changes repeat every month.\n- Nothing ever goes wrong, month after month.\n- Every problem ends with "increase the budget".\n- Date ranges change between reports, so months cannot be compared.\n- You cannot log in to see the numbers yourself.',
        'One flag is not proof of bad management. Three or more is a good reason to get a [Google Ads audit](/services/google-ads-audit) from someone with no stake in the account.',
      ],
    },
    {
      title: 'Google Ads Report Template to Copy',
      paragraphs: [
        'Use this template as the first page of every monthly report. Ask your manager to fill in the numbers, then add the written sections below it.',
        '### Example first page (illustrative numbers)',
        '| Line | This month | Last month | How it is calculated |\n|---|---|---|---|\n| Ad spend | $4,000 | $3,800 | From Google Ads |\n| Phone calls | 32 | 28 | Primary call conversions |\n| Form leads | 18 | 17 | Primary form conversions |\n| Total leads | 50 | 45 | Calls plus forms |\n| Cost per lead | $80.00 | $84.44 | Spend divided by total leads |\n| Qualified leads | 34 | 29 | Marked by your team |\n| Cost per qualified lead | $117.65 | $131.03 | Spend divided by qualified leads |\n| Booked jobs | 12 | 10 | From your records |\n| Cost per booked job | $333.33 | $380.00 | Spend divided by booked jobs |',
        'In this example, cost per lead improved by about 5%. Cost per booked job improved by about 12%, which is the number that pays the bills. Both figures are made up to show the math.',
        'Below the table, add three short written parts: changes made, what did not work and next month\'s plan. Keep the whole report readable in five minutes.',
      ],
    },
    {
      title: 'Frequently Asked Questions',
      paragraphs: [
        '**How do I get a report from Google Ads?** Open Report Editor from the reports area of your Google Ads account. Pick metrics like cost, conversions and cost per conversion, then segment by campaign. You can download the table or schedule it to arrive by email. Your manager should still send a written report that explains the numbers.',
        '**What should a monthly Google Ads report include?** It should include spend against budget, calls and forms separately, cost per lead by campaign, lead quality, and cost per booked job when you share outcomes. It should also list the changes made, what did not work and next month\'s plan. Clicks and impressions can appear as supporting detail.',
        '**How often should my Google Ads manager send a report?** Once a month suits most local service businesses. A month gives enough data to judge cost per lead and lead quality. Your manager should still check the account weekly. A live dashboard lets you see spend and leads any day without waiting for the next report.',
        '**What is the difference between Conversions and All conversions?** The Conversions column counts only primary conversion actions, which Google uses for bidding. All conversions adds secondary actions, view-through conversions and some other types. That is why All conversions is often much higher. A report should say which column it uses, and real leads should match the primary column.',
        '**Is click-through rate important in a Google Ads report?** It is useful but not a goal. Click-through rate shows whether your ads match what people search for. A high click-through rate with few leads usually points to a landing page or targeting problem. Keep it as a supporting metric, below leads and cost per lead.',
        '**Can I see my Google Ads data without my manager?** Yes, if you own the account and have admin access. You can view campaigns, schedule your own reports and read change history at any time. If your manager will not give you access to your own account, treat that as a serious warning sign.',
        '**Is a Looker Studio dashboard better than a PDF report?** They do different jobs. A Looker Studio dashboard updates on its own and lets you check numbers any day. A written report explains why numbers moved and what happens next. Most businesses get the best result from both: a live dashboard plus a short monthly summary.',
      ],
    },
    {
      title: 'The Short Answer: Ask for Leads, Not Clicks',
      paragraphs: [
        'A Google Ads report earns its place when it shows spend, real leads, cost per lead and booked jobs, with the changes and next steps beside them. Ask which conversion column it uses, and check it against your own records each month.',
        'Not sure your current reports tell the full story? Start with a [Google Ads audit](/services/google-ads-audit), or [contact me](/contact) to talk about clearer reporting for your account.',
      ],
    },
  ],
};

export default post;
