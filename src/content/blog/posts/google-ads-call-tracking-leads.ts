import type { StaticBlogPost } from '../types';

const post: StaticBlogPost = {
  slug: 'google-ads-call-tracking-leads',
  title: 'Google Ads Call Tracking: Count Calls That Become Leads',
  category: 'Google Lead Generation',
  excerpt:
    'Google Ads call tracking shows which ads, keywords and campaigns make your phone ring. Learn the 4 call conversion types, how to set call length, and how to count only calls that become real leads.',
  tags: ['Call Tracking', 'Google Ads Call Tracking', 'Phone Call Conversions', 'Lead Quality', 'Google Lead Generation'],
  author: 'Sirajul Islam Sohag',
  readTime: 10,
  publishedAt: '2026-12-04T15:48:51.000Z',
  updatedAt: '2026-12-12T15:58:00.000Z',
  thumbnailAlt:
    'Google Ads call tracking flow: an ad shows a Google forwarding number, the call is measured for length and quality, and only qualified calls count as lead conversions',
  seo: {
    metaTitle: 'Google Ads Call Tracking: Count Calls That Become Leads',
    metaDescription:
      'Google Ads call tracking, made practical: set up calls from ads and website calls, choose a call length, and count only calls that turn into real paying leads.',
    keywords: [
      'google ads call tracking',
      'google ads phone call conversions',
      'google forwarding number',
      'website call conversions',
      'ai-qualified call leads',
    ],
  },
  keyTakeaways: [
    'Google Ads call tracking uses Google forwarding numbers to tie each phone call to the campaign and ad group behind it.',
    'Calls from ads and calls to your website number are real calls. Clicks on a mobile phone number are only taps, so keep them secondary.',
    'Set the minimum call length by timing a real booking call, not by guessing.',
    'AI-qualified call leads judge recorded calls by intent, but only for US and Canadian numbers with call recording on.',
    'Judge campaigns by cost per qualified call, not cost per call. The ranking often changes.',
  ],
  sourcesChecked: '2026-12-04',
  editorialNote:
    'The budget, call and lead numbers in the cost per qualified call example and the call length worksheet are illustrative, not client data. The 630 calls and 373 call leads come from a real mobile tire service case study in my portfolio. Google Ads Help pages on phone call conversion tracking, Google forwarding numbers and AI-qualified call leads, and the YouGov contact preference study, were checked on December 4, 2026.',
  sections: [
    {
      paragraphs: [
        'Google Ads call tracking connects each phone call to the ad, keyword and campaign that produced it. It uses Google forwarding numbers on your ads and website, then counts calls that pass a length or quality test as conversions in your account.',
        'Calls still matter. A [2025 YouGov study](https://business.yougov.com/content/51802-how-americans-prefer-to-contact-businesses-for-customer-service) found phone is the top way Americans prefer to contact businesses, at 35%. Email came second at 23%.',
        'This guide is for US home service owners who get most leads by phone. You will learn the 4 call conversion types, the setup steps, how to pick a call length, and how to judge calls by quality. You also get a call length worksheet and a real case study figure. I have managed Google Ads for US home service businesses for 3+ years.',
      ],
    },
    {
      title: 'What Is Google Ads Call Tracking?',
      paragraphs: [
        'Google Ads call tracking is a set of tools that measures phone calls caused by your ads. It shows which campaigns make the phone ring, so bidding can favor them.',
        'It works through a Google forwarding number. [Google Ads Help on forwarding numbers](https://support.google.com/google-ads/answer/2382961?hl=en) says the number shows in place of your business number. Google records the time, duration, campaign and ad group, then routes the call to your real line.',
        'The caller does not notice any of this. Your phone rings as normal, and the details appear in your account. Without this, a call from an ad looks the same as a call from a yard sign.',
      ],
    },
    {
      title: 'Which Call Conversion Types Should You Use?',
      paragraphs: [
        'Most service businesses should use calls from ads and calls to a website number as their main call conversions. Clicks on a mobile phone number should stay secondary, because they measure taps, not calls.',
        '[Google Ads Help on phone call conversion tracking](https://support.google.com/google-ads/answer/6100664?hl=en) lists 4 types. Here is how they compare for a lead generation account.',
        '| Call conversion type | What it counts | Needs | Best role |\n|---|---|---|---|\n| Calls from ads | Calls made from call assets, location assets or call ads | Call reporting on | Primary |\n| Calls to a website number | Calls to a forwarding number on your site after an ad click | Google tag plus phone snippet | Primary |\n| Clicks on a mobile number | Taps on the number on your mobile site | Google tag | Secondary |\n| Imported call conversions | Calls marked as sales in your CRM or call tool | A system that records outcomes | Primary once reliable |',
        'The mobile click row is the trap. Google says it can track those clicks, but not the calls themselves. A person can tap, hang up and still count as a lead.',
      ],
    },
    {
      title: 'How Do You Set Up Google Ads Call Tracking?',
      paragraphs: [
        'You set up Google Ads call tracking by turning on call reporting and creating phone call conversion actions. Website calls also need the Google tag and a phone snippet on your pages.',
        '1. **Turn on call reporting.** Open Account settings in Google Ads and switch on call reporting, so your ads show a forwarding number.\n2. **Add a call asset.** Add your business number as a call asset, and link your Google Business Profile for location assets.\n3. **Create a calls from ads conversion.** In Goals, create a phone call conversion and choose the phone call lead category.\n4. **Create a website calls conversion.** Add the Google tag and the phone snippet to every page that shows your number.\n5. **Set the minimum call length.** Use a length that matches a real enquiry, as explained below.\n6. **Mark each action primary or secondary.** Real calls are primary. Mobile number clicks are secondary.\n7. **Test it.** Click your own ad on a phone, call the number shown, and check the call appears.',
        'Google Tag Manager is a common way to add the website tag. One limit to know: the default JavaScript tag tracks only one number per page.',
        'If you would rather have this built and tested for you, my [Google Ads conversion tracking service](/services/google-ads-conversion-tracking) covers calls, forms and GA4.',
      ],
    },
    {
      title: 'How Long Should a Call Be to Count?',
      paragraphs: [
        'A call should count when it is long enough to be a real enquiry, which you can measure by timing one. For many service businesses, that means getting past the greeting, the phone menu and the first question.',
        'Google leaves the number to you. Set it too low, and wrong numbers and robocalls count as leads. Set it too high, and short booking calls go missing, so bidding learns too little.',
        '### Call length worksheet (illustrative)',
        '| Step | What to measure | Example time |\n|---|---|---|\n| Greeting and phone menu | Time until a person answers | 15 seconds |\n| Shortest real enquiry | "Do you service my area? Can you come today?" | 30 seconds |\n| Buffer | Extra time for hold or a slow answer | 15 seconds |\n| Minimum call length | Total of the rows above | 60 seconds |',
        'Copy the table and fill in your own times. Then check your call details every month. If many real bookings fall just under the line, lower it.',
      ],
    },
    {
      title: 'What Are AI-Qualified Call Leads?',
      paragraphs: [
        'AI-qualified call leads are calls that Google AI judges to show real buying intent, based on the call recording. They let Google Ads count calls by quality, not only by length.',
        '[Google Ads Help on AI-qualified call leads](https://support.google.com/google-ads/answer/16913326) says only qualified calls count when a call is recorded. If a call cannot be recorded, it counts when it passes your duration. If no forwarding number is available, Google uses ad interaction data.',
        '### Who can use it',
        '- Both the caller and your business number must be in the United States or Canada.\n- Call recording must be on. Google turns it on by default for most advertisers.\n- Healthcare and financial services advertisers start with recording off and can turn it on manually.\n- You can turn recording off in Account settings under Call ads.',
        'Tell your team that calls from ads may be recorded. Then review a sample of qualified calls each month. AI is a strong filter, but your booked jobs are still the final test.',
      ],
    },
    {
      title: 'How Does Call Tracking Improve Lead Quality?',
      paragraphs: [
        'Call tracking improves lead quality by showing which campaigns bring real customers, not just rings. Once you can see that, budget moves toward the campaigns that book jobs.',
        '### Example: cost per call vs cost per qualified call (illustrative)',
        'Picture a contractor spending $3,000 a month across two campaigns. Each campaign gets $1,500. Here is what the call data shows after one month.',
        '| Campaign | Spend | Calls counted | Qualified calls | Cost per call | Cost per qualified call |\n|---|---|---|---|---|---|\n| Campaign A | $1,500 | 70 | 28 | $21.43 | $53.57 |\n| Campaign B | $1,500 | 50 | 40 | $30.00 | $37.50 |',
        'Campaign A looks cheaper per call. Once job seekers, existing customers and spam are removed, Campaign B wins by about $16 per qualified call. Without quality data, you would move budget the wrong way.',
        '### What this looked like in a real account',
        'In my [mobile tire service case study](/portfolio/tire-service-google-ads), calls from ads and calls from the website were primary conversions. Click-to-call taps were secondary. The account produced 630 phone calls and 373 qualified call leads in 30 days, so about 59% of calls were real leads. To grade form leads the same way, see how to [improve Google Ads lead quality with a lead scorecard](/blog/improve-google-ads-lead-quality).',
      ],
    },
    {
      title: 'What Are Common Call Tracking Mistakes?',
      paragraphs: [
        'The most common call tracking mistakes make calls look better or worse than they are. Each one teaches Smart Bidding the wrong lesson.',
        '- **Mobile clicks set as primary.** Bidding chases taps, and many taps never become calls.\n- **The same call counted twice.** Google call tracking and an imported call tool both count one caller.\n- **No website call tracking.** Many people click the ad, read the page, then call the number on the site.\n- **A call length of a few seconds.** Hang-ups and wrong numbers inflate your lead count.\n- **A phone tree that breaks calls.** Google warns that systems using early media can cause missed calls to be reported.\n- **Ads running when nobody answers.** Missed calls waste spend and cannot become customers.',
        'You can test most of these with your own phone and a few test calls. If you find several, a full [Google Ads audit](/services/google-ads-audit) is worth it before you raise the budget.',
      ],
    },
    {
      title: 'Do You Need a Third-Party Call Tracking Tool?',
      paragraphs: [
        'Many small service businesses do not need a third-party call tracking tool at the start. Google forwarding numbers are free and cover calls from ads and website calls.',
        '| Factor | Google Ads call tracking | Third-party call tracking tool |\n|---|---|---|\n| Cost | No extra cost | Monthly subscription |\n| Sources tracked | Google Ads only | Google Ads, SEO, Facebook, print and more |\n| Call outcomes | AI-qualified calls or call length | Tags, scoring and CRM sync |\n| Countries | Forwarding numbers in about 30 countries | Depends on the provider |\n| Best for | One main ad channel | Several channels and a sales team |',
        'A paid tool makes sense when you run ads on several channels or need every call tied to a sale. If you add one, import its qualified calls into Google Ads. Do not let it count the same calls as Google does.',
        'Calls are one part of the picture. For where they fit in a full review, see how a consultant handles [conversion tracking in a Google Ads audit](/blog/google-ads-consultant-audit). To test calls and forms together, use these [Google Ads conversion tracking checks for GA4 and GTM](/blog/ga4-gtm-google-ads-tracking).',
      ],
    },
    {
      title: 'Frequently Asked Questions',
      paragraphs: [
        '**How does Google Ads call tracking work?** Google Ads shows a Google forwarding number on your ads or website in place of your business number. When someone calls, Google records the time, duration, campaign and ad group, then routes the call to your real phone. Calls that pass your length or quality test count as conversions.',
        '**Is Google Ads call tracking free?** Yes. Google forwarding numbers and call reporting have no extra cost on top of your ad spend. You only pay for the clicks and calls your ads already generate. Third-party call tracking tools charge a monthly fee, so they make sense when you need features Google does not offer.',
        '**Can Google Ads track phone calls from my website?** Yes. Website call conversions show a forwarding number on your site to people who arrived from an ad. You need the Google tag and a phone snippet on each page that shows your number. The default tag tracks one number per page, so plan pages with care.',
        '**What is a good minimum call length for Google Ads?** There is no single right number. Time a real call from greeting to the first service question, then add a short buffer. Write that number down as your threshold. Then review call details each month and lower it if real bookings fall just under the line.',
        '**Should click-to-call be a primary conversion?** Usually not. A click on a phone number on your mobile site measures a tap, not a completed call. Keep it as a secondary conversion, so you can see it in reports. Use calls from ads and website calls as primary, because they record real conversations.',
        '**Does Google Ads record phone calls?** It can. Call recording is on by default for most advertisers whose calls use US or Canadian numbers. Google uses recordings to judge lead quality for AI-qualified call leads. You can turn recording off in Account settings, and calls then count based on duration instead.',
      ],
    },
    {
      title: 'Track Calls That Become Customers',
      paragraphs: [
        'Google Ads call tracking ties every phone call to the campaign behind it through Google forwarding numbers. Use calls from ads and website calls as primary conversions, set a call length from a real call, and judge campaigns by cost per qualified call.',
        'Want your calls tracked and tested properly? Start with a [Google Ads audit](/services/google-ads-audit), see real results in my [portfolio](/portfolio), or [contact me](/contact) to talk about your account.',
      ],
    },
  ],
};

export default post;
