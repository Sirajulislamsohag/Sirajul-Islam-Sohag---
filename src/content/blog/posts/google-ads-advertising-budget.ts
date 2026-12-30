import type { StaticBlogPost } from '../types';

const post: StaticBlogPost = {
  slug: 'google-ads-advertising-budget',
  title: 'Google Ads Advertising Budget: How to Set It for Leads',
  category: 'Google PPC Campaign Management',
  excerpt:
    'Set your Google Ads budget from the booked jobs and leads you need, not a round number. This guide shows the lead-based formula, a worked example, a service split and a copyable budget worksheet.',
  tags: ['Google Ads Budget', 'Cost per Lead', 'PPC Budget Planning', 'Lead Generation', 'Daily Budget'],
  author: 'Sirajul Islam Sohag',
  readTime: 11,
  publishedAt: '2026-11-29T15:56:03.000Z',
  updatedAt: '2026-12-30T15:49:17.000Z',
  thumbnailAlt:
    'Google Ads advertising budget worksheet working backward from booked jobs to leads, cost per lead, monthly budget and an average daily budget divided by 30.4',
  seo: {
    metaTitle: 'Google Ads Advertising Budget: How to Set It for Leads',
    metaDescription:
      'Set your Google Ads advertising budget from your lead goal: the formula, a worked example, how Google spends daily budgets and when to raise it. Free worksheet.',
    keywords: [
      'google ads advertising budget',
      'google ads budget',
      'how much to spend on google ads',
      'google ads daily budget',
      'google ads cost per lead',
    ],
  },
  keyTakeaways: [
    'Build your Google Ads budget backward: booked jobs, then leads, then cost per lead, then a monthly figure.',
    'Your daily budget is your monthly budget divided by 30.4, the average number of days Google uses.',
    'Google can spend up to 2 times your average daily budget on one day, but not more than 30.4 times it in a month for most campaigns.',
    'Raise the budget only when a campaign is limited by budget and its cost per lead is on target.',
    'More budget is not always the fix. Wasted spend and weak tracking usually need attention first.',
  ],
  sourcesChecked: '2026-11-29',
  editorialNote:
    'The job targets, close rates, click costs and budget splits in the worked examples are illustrative, not results from a real account. Budget rules come from the Google Ads Help and Google blog pages linked above, and the before and after figures come from real case studies in my portfolio. All sources were checked on November 29, 2026.',
  sections: [
    {
      paragraphs: [
        'Set your Google Ads advertising budget by working backward from the leads you need each month. Multiply that lead goal by a realistic cost per lead, then divide the monthly total by 30.4 to get the average daily budget Google uses.',
        'This matters more in 2026, because Google keeps changing how budgets pace. Since June 1, 2026, campaigns that switch off whole days with an ad schedule pace toward the full monthly limit, per [Google Ads Help on budget pacing for ad scheduling](https://support.google.com/google-ads/answer/16913225).',
        'This guide is for US contractors and home service owners who want leads, not just clicks. You will get the formula, a worked example, a service split and a copyable worksheet. I have managed Google Ads for US home service businesses for 3+ years, and I will show real figures from my case studies.',
      ],
    },
    {
      title: 'What Is a Google Ads Advertising Budget?',
      paragraphs: [
        'A Google Ads advertising budget is the amount you allow Google to spend on a campaign over a set period. Most campaigns use an average daily budget, and Google converts it into a monthly limit.',
        'Google can spend more than your daily figure on a busy day and less on a quiet one. Per [Google Ads Help on average daily budgets](https://support.google.com/google-ads/answer/6385083), the daily limit is 2 times your average daily budget for most campaigns. The monthly limit is 30.4 times it.',
        'Google also offers campaign total budgets for campaigns with a fixed start and end date. The table compares the two options.',
        '| Feature | Average daily budget | Campaign total budget |\n|---|---|---|\n| How you set it | An amount per day | One amount for the whole campaign |\n| Daily limit | Up to 2 times the daily budget | No daily limit |\n| Maximum charge | 30.4 times the daily budget per month | Never more than the total |\n| Length | Runs until you pause it | 3 to 90 days for Search, Performance Max and Shopping |\n| Can you switch later? | Yes, you can edit the amount anytime | No, budget type is fixed at creation |\n| Best for | Steady, year-round lead generation | Short promotions and seasonal pushes |',
        'For most service businesses, the average daily budget is the right default. A campaign total budget suits a short push, such as a three-week spring tune-up offer.',
      ],
    },
    {
      title: 'How Do You Calculate a Budget for Leads?',
      paragraphs: [
        'Calculate a Google Ads advertising budget for leads by starting with the booked jobs you want, then working back to leads and cost. The result is a monthly figure tied to revenue, not a guess.',
        '1. **Set a booked job goal.** Decide how many new jobs a month you want from Google Ads.\n2. **Find your close rate.** Divide booked jobs by leads from the last few months. Use calls and forms together.\n3. **Work out the leads you need.** Divide the job goal by your close rate.\n4. **Set your maximum cost per lead.** Multiply what you can afford to win one job by your close rate.\n5. **Multiply leads by cost per lead.** That is your monthly budget.\n6. **Divide by 30.4.** That is your average daily budget.',
        '### Worked example (illustrative)',
        'Picture a small HVAC company that wants 20 extra booked jobs a month. The owner closes 40% of leads and can afford $150 in ad cost to win one job.',
        '| Step | Example input | Result |\n|---|---|---|\n| Booked jobs wanted | 20 a month | 20 jobs |\n| Close rate | 40% | 20 / 0.40 = 50 leads |\n| Maximum cost per lead | $150 x 0.40 | $60 per lead |\n| Monthly budget | 50 leads x $60 | $3,000 a month |\n| Average daily budget | $3,000 / 30.4 | $98.68 a day |',
        'These numbers are an example only. Your job value, close rate and click costs will differ, so swap in your own figures.',
      ],
    },
    {
      title: 'How Do You Estimate Cost per Lead First?',
      paragraphs: [
        'Estimate cost per lead by dividing your expected cost per click by your expected conversion rate. If clicks cost $6 and 10% of visitors call or fill a form, each lead costs about $60. Law firms pay far more, as my breakdown of [Google Ads cost per lead for lawyers by practice area](/blog/lawyer-google-ads-cost) shows.',
        'Get the click cost from Keyword Planner inside Google Ads, filtered to your service area. National averages can mislead, because click prices vary by city, trade and competitor.',
        'The conversion rate is harder to know before launch. Start with a cautious guess, then replace it with your own data after the first month. Real conversion tracking for calls and forms makes this possible.',
        'If the estimate comes out above your maximum cost per lead, do not just spend more. Narrow the service area, focus on your highest-intent services or improve the landing page first.',
      ],
    },
    {
      title: 'How Should You Split Budget by Service?',
      paragraphs: [
        'Split your budget by giving the most money to the services that win the most profitable jobs at an acceptable cost per lead. Lower-value services get a smaller share until they prove themselves.',
        'Here is an illustrative split of the $3,000 monthly budget from the example above. It is not a client result or a Google rule.',
        '| Service campaign | Why it gets this share | Share | Monthly | Daily (/ 30.4) |\n|---|---|---|---|---|\n| Emergency repair | Highest intent and fastest bookings | 50% | $1,500 | $49.34 |\n| System replacement | Highest job value, longer sales cycle | 35% | $1,050 | $34.54 |\n| Maintenance plans | Lower value, builds repeat customers | 15% | $450 | $14.80 |\n| **Total** | | **100%** | **$3,000** | **$98.68** |',
        'Separate campaigns per service let you move money without guessing. In my [home services Google Ads case study](/portfolio/home-services-google-ads), I split the account into campaigns for each core service and city. That structure let the budget follow the work that booked jobs.',
        'If you also run Performance Max or remarketing, my guide to [Google PPC campaign types](/blog/google-ppc-campaign-types) shows how to split budget by campaign type.',
      ],
    },
    {
      title: 'How Does Google Spend Your Daily Budget?',
      paragraphs: [
        'Google spends your average daily budget unevenly, aiming to match the days with more searches. Over a month, it stays within 30.4 times your daily budget for most campaigns.',
        'Ad schedules now affect this. Under the June 2026 change, a $100 daily budget on a campaign that runs only 20 days a month can still pace to $3,040. Google\'s own example says to set about $66 a day if you want to spend $2,000 over those 20 days.',
        'Check pacing in the middle of each month with these steps:',
        '1. **Find your expected spend.** Multiply the monthly budget by the day of the month, then divide by 30.4.\n2. **Compare it with actual spend.** On day 15 of a $3,000 budget, expected spend is about $1,480.\n3. **Look for the cause of any gap.** Underspend often means low search volume or low bids. Overspend often means broad keywords or a budget raise.\n4. **Fix the cause, not only the number.** Add negative keywords or adjust bids before you change the budget.',
        'Google is also adding smarter pacing tools. At [Google Marketing Live 2026](https://blog.google/products/ads-commerce/bidding-budgeting-google-marketing-live-2026/), Google said advertisers using campaign total budgets saw a 66% average reduction in manual budget adjustments compared with daily budgets.',
      ],
    },
    {
      title: 'When Should You Raise or Cut Your Budget?',
      paragraphs: [
        'Raise your Google Ads advertising budget when a campaign keeps hitting its limit and cost per lead stays on target. Cut or hold it when cost per lead is above your maximum, because more money will only buy more of the same problem.',
        'These signs support a raise:',
        '- The campaign shows a "Limited by budget" status for most of the month\n- The Search lost IS (budget) column shows you miss searches because money runs out\n- Cost per lead is at or below your maximum\n- Leads are turning into booked jobs, not just calls\n- Your team answers calls and forms quickly, even in busy weeks',
        'When you raise it, move in modest steps, such as 10% to 20%, and give each change a couple of weeks. Big jumps make it hard to see which change helped. Contractors with long sales cycles can follow my [contractor Google Ads budget guide](/blog/contractor-google-ads-budget) for a 90-day ramp plan.',
        '### Real example: cutting spend lowered cost per lead',
        'In one [roofing Google Ads case study](/portfolio/roofing-google-ads), monthly ad spend fell from a $3.57K average to $2.85K. Over the same period, cost per conversion dropped from $54.76 to $38.99, and monthly form leads rose from a 42 average to 54. The fix was cutting waste, not adding budget. For roofing click and lead prices, read my breakdown of [roofing Google Ads cost per click and per lead](/blog/roofing-google-ads-cost).',
        '### Real example: scaling after the structure was fixed',
        'In the home services account, monthly ad spend grew from $9.88K to $27.6K. Phone calls rose from 67 to 282 a month, and cost per conversion fell from $104 to $92.53. Part of that growth came from the larger budget, but it worked because the campaigns were rebuilt first.',
      ],
    },
    {
      title: 'Copy This Google Ads Budget Worksheet',
      paragraphs: [
        'This worksheet turns the formula into a one-page Google Ads advertising budget plan. Fill in the right column with your own numbers and review it every month.',
        '| Line | How to fill it in | Your number |\n|---|---|---|\n| Booked jobs wanted per month | Your growth goal from Google Ads | ___ |\n| Close rate | Booked jobs / leads, last 3 months | ___% |\n| Leads needed | Jobs / close rate | ___ |\n| Ad cost you can afford per job | Part of your gross profit per job | $___ |\n| Maximum cost per lead | Cost per job x close rate | $___ |\n| Expected cost per lead | Click cost / conversion rate | $___ |\n| Monthly budget | Leads needed x expected cost per lead | $___ |\n| Average daily budget | Monthly budget / 30.4 | $___ |\n| Review date | Mid-month pacing check | ___ |',
        'If the expected cost per lead is higher than your maximum, the plan does not work yet. Fix targeting, tracking or the landing page before you raise spend.',
      ],
    },
    {
      title: 'What Budget Mistakes Waste the Most Money?',
      paragraphs: [
        'The costliest budget mistakes are spreading money too thin and paying for searches that never become jobs. Both make a healthy budget look too small.',
        '- **Too many services or cities on a small budget.** Each campaign gets too few clicks to learn anything.\n- **No conversion tracking.** You cannot know your cost per lead, so every budget decision is a guess.\n- **Ignoring search terms.** Clicks from job seekers, DIY searchers and supply shoppers drain the budget.\n- **Raising the budget to fix a bad month.** Weak results usually come from targeting or tracking, not spend.\n- **Forgetting seasonality.** Demand for heating, cooling and roofing work shifts through the year, so review the budget each season.',
        'Run an HVAC company? My [seasonal HVAC lead generation calendar](/blog/google-lead-generation-hvac) shows when to move budget between cooling, heating and maintenance.',
        'A [Google Ads management](/services/google-ads-management) service handles these checks every week. If you manage the account yourself, put them on your calendar.',
      ],
    },
    {
      title: 'Frequently Asked Questions',
      paragraphs: [
        '**How much should I spend on Google Ads per month?** There is no single right amount. Multiply the leads you need each month by a realistic cost per lead in your area. For example, 50 leads at $60 each is $3,000 a month. Start with a figure you can sustain for at least a few months while you collect data.',
        '**How do I calculate my Google Ads daily budget?** Divide your monthly budget by 30.4, the average number of days in a month that Google uses. A $3,000 monthly budget becomes about $98.68 a day. Google may spend more on busy days, but most campaigns stay within 30.4 times the daily budget for the month.',
        '**Can Google Ads spend more than my daily budget?** Yes. On a single day, most campaigns can spend up to 2 times the average daily budget. Over a month, Google will not charge more than 30.4 times the daily budget for most campaigns. Think of the daily budget as a monthly limit spread across the days.',
        '**Is $500 a month enough for Google Ads?** It can be enough for a narrow test in a small area with low click costs. At $6 a click, $500 buys roughly 80 clicks a month. That may bring only a handful of leads, so focus the budget on one service and your best neighborhoods.',
        '**When should I increase my Google Ads budget?** Increase it when a campaign is limited by budget, cost per lead is on target and leads turn into booked jobs. Make sure your team can handle more calls. Raise it in modest steps, such as 10% to 20%, so you can see the effect of each change.',
        '**What is a good cost per lead for Google Ads?** A good cost per lead is one that still leaves a profit after you close the job. Multiply what you can afford to spend to win one job by your close rate. If you can spend $150 per job and close 40% of leads, a $60 lead works.',
        '**How do I set a budget for Google Ads?** Start from the number of leads you want and your expected cost per lead, then multiply them for a monthly budget. Divide that by 30.4 to get the daily budget. Run it for a few weeks, then raise spend only where your cost per lead stays profitable.'
      ],
    },
    {
      title: 'Set the Budget From Your Lead Goal',
      paragraphs: [
        'Your Google Ads advertising budget should come from the leads you need, the cost per lead you can afford and your close rate. Divide the monthly figure by 30.4 for the daily budget. Then raise it only when the campaign is limited by budget and still hits your cost per lead.',
        'Want a second opinion on your numbers? Start with a [Google Ads audit](/services/google-ads-audit) to find wasted spend, or [contact me](/contact) to plan a budget around your lead goal.',
      ],
    },
  ],
};

export default post;
