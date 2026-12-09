import type { StaticBlogPost } from '../types';

const post: StaticBlogPost = {
  slug: 'ga4-gtm-google-ads-tracking',
  title: 'Google Ads Conversion Tracking: 10 GA4 and GTM Checks',
  category: 'Google PPC Campaign Management',
  excerpt:
    'Google Ads conversion tracking only helps when every real lead is counted once. Use these GA4 and Google Tag Manager checks to test tags, fix duplicate conversions and explain why GA4 and Google Ads numbers differ.',
  tags: ['Conversion Tracking', 'Google Ads Conversion Tracking', 'GA4', 'Google Tag Manager', 'Tag Assistant'],
  author: 'Sirajul Islam Sohag',
  readTime: 11,
  publishedAt: '2026-12-09T15:48:29.000Z',
  thumbnailAlt:
    'Google Ads conversion tracking checks: a lead form and phone call pass through Google Tag Manager and GA4, then reach Google Ads once as Recording conversions',
  seo: {
    metaTitle: 'Google Ads Conversion Tracking: 10 GA4 and GTM Checks',
    metaDescription:
      'Google Ads conversion tracking checks for GA4 and GTM: test every tag, stop double counting and explain number gaps. Use the free 10-point checklist today.',
    keywords: [
      'google ads conversion tracking',
      'google ads conversion tracking not working',
      'ga4 key events in google ads',
      'google tag manager conversion tracking',
      'google ads vs ga4 conversions',
    ],
  },
  keyTakeaways: [
    'Test every call and form with Google Tag Manager Preview and Tag Assistant before you trust a single conversion.',
    'A healthy conversion action shows Recording, counts once per lead and is set as primary only if it should drive bidding.',
    'Double counting usually comes from tracking the same lead with both the Google Ads tag and an imported GA4 key event.',
    'GA4 and Google Ads will never match exactly, because they credit different dates, channels and attribution models.',
    'Run the 10-point checklist after every website change, form change or new campaign launch.',
  ],
  sourcesChecked: '2026-12-09',
  editorialNote:
    'The spend, lead and conversion numbers in the double counting example are illustrative, not client data. The before and after figures come from a real roofing and construction case study in my portfolio. Google Ads Help pages on Tag Assistant, primary and secondary conversion actions and data discrepancies, and the Google blog post on GA4 key events, were checked on December 9, 2026.',
  sections: [
    {
      paragraphs: [
        'Google Ads conversion tracking is working when each real call or form sends one clean signal to Google Ads. Check it by testing every lead action in Google Tag Manager Preview and Tag Assistant, then confirming each one shows as Recording and counts once.',
        'Two Google changes make these checks matter. In March 2024, Google [renamed GA4 conversions to key events](https://blog.google/products/marketingplatform/analytics/evolving-google-analytics-for-more-insightful-measurement/) so both tools define conversions the same way. Google also says to [allow 24 to 48 hours](https://support.google.com/google-ads/answer/7457111?hl=en) before comparing GA4 and Google Ads numbers.',
        'This guide is for US home service owners and marketers who want numbers they can trust before raising budget. You get a status table, a double counting test, a GA4 versus Google Ads comparison and a 10-point checklist. I have managed Google Ads tracking for US home service businesses for 3+ years.',
      ],
    },
    {
      title: 'What Is Google Ads Conversion Tracking?',
      paragraphs: [
        'Google Ads conversion tracking is a system that records when an ad click turns into a valuable action. For a home service business, that action is usually a phone call, a form submission or a booking.',
        'Each recorded conversion teaches Smart Bidding which clicks are worth paying more for. So a broken or inflated signal does more than spoil a report. It steers your budget toward the wrong searches.',
        'There are two common ways to send website leads into Google Ads. The table compares them.',
        '| Method | How it works | Strengths | Watch out for |\n|---|---|---|---|\n| Google Ads conversion tag | A Google Ads tag fires on the lead, often through Google Tag Manager | Fast reporting, built for Google Ads bidding | Must be tested on every form and call button |\n| Imported GA4 key event | A GA4 key event is linked and imported into Google Ads | One setup feeds both GA4 and Google Ads | Slower to report, and easy to double count with a tag |\n| Both, one as primary | Both exist, but only one is primary for bidding | Lets you compare the two sources | Needs clear naming so nobody flips the wrong one |',
        'For most local lead accounts, the Google Ads tag works best as the primary signal. The GA4 key event stays as a secondary action for comparison.',
      ],
    },
    {
      title: 'How Do GA4, GTM and Google Ads Connect?',
      paragraphs: [
        'GA4, Google Tag Manager and Google Ads each do one job in the chain. Google Tag Manager fires the tags, GA4 measures the whole website, and Google Ads uses conversions to bid.',
        '- **Google Tag Manager** holds your tags and triggers. It decides when the Google Ads conversion tag and GA4 events fire.\n- **Conversion Linker** is a Google Tag Manager tag that stores ad click details. Without it, Google Ads can miss conversions it should credit.\n- **Google Analytics 4** records events from every traffic source, not just ads. You mark the important ones as key events.\n- **Google Ads** receives conversions from its own tag or from linked GA4 key events, then uses them for reporting and bidding.',
        'A problem anywhere in this chain shows up as missing, late or doubled conversions. If you want an expert to set up the GA4 side properly, see my [GA4 consultant service](/services/ga4-consultant). For container cleanup, my [Google Tag Manager consultant service](/services/google-tag-manager) covers tags, triggers and Conversion Linker.',
      ],
    },
    {
      title: 'How Do You Check Tracking Is Working?',
      paragraphs: [
        'You check tracking by creating a real test lead and watching each tag fire. Do this for every call button and every form, not just one.',
        '1. **Open Google Tag Manager Preview.** Load your site in Preview mode so you can see which tags fire on each action.\n2. **Submit a real test form.** Fill in the form with test details and confirm the Google Ads conversion tag fires once, only after a successful submit.\n3. **Tap every call button.** Check that click-to-call tags fire on mobile, and that calls from ads use a Google forwarding number.\n4. **Check Conversion Linker.** Confirm it fires on all pages, including the landing pages your ads use.\n5. **Run Tag Assistant from Google Ads.** In Goals, hover over a conversion status and select Troubleshoot to start a test session.\n6. **Check GA4 DebugView.** Confirm the matching GA4 event arrives and is marked as a key event if you need it.\n7. **Wait, then review the status.** Confirm the action moves toward Recording in the Google Ads conversions summary.',
        'Per [Google Ads Help on Tag Assistant](https://support.google.com/google-ads/answer/10989978?hl=en), conversions verified in a test session appear in your account after about 30 minutes. Start the test on a landing page, not the thank you page, so the full journey is checked.',
        '### What do the conversion statuses mean?',
        'The status column in Google Ads tells you which actions need work. Here is what each one usually points to.',
        '| Status | What it usually means | What to do |\n|---|---|---|\n| Recording | Conversions are arriving | Spot check counts against your real leads each month |\n| No recent conversions | The tag works, but nothing was recorded lately | Check if leads really stopped, or a form changed |\n| Unverified | Google has not yet seen the tag record a conversion | Run a Tag Assistant test with a real test lead |\n| Tag inactive | Google has not detected the tag recently | Look for a removed tag, a new site theme or a paused container |\n| Needs attention | Google found a setup problem | Open the action and follow the troubleshooting prompt |\n| Misconfigured | Google Tag Manager cannot find a conversion label | Create a manual conversion action and copy its ID and label |',
      ],
    },
    {
      title: 'Are You Counting the Same Lead Twice?',
      paragraphs: [
        'You may be counting leads twice if Google Ads shows more conversions than your phone log and inbox. The most common cause is one lead tracked by both a Google Ads tag and an imported GA4 key event, with both set as primary.',
        'Per [Google Ads Help on primary and secondary actions](https://support.google.com/google-ads/answer/11461796?hl=en), primary actions appear in the Conversions column and are used for bidding. Secondary actions only report in All conversions. So two primary actions for one form tell Smart Bidding that each lead happened twice.',
        '### Common causes of duplicate conversions',
        '- **Two sources, both primary.** The Google Ads tag and the GA4 import both count the same form.\n- **Thank you page reloads.** A trigger on page view counts again when someone refreshes or bookmarks the page.\n- **Button click triggers.** The tag fires on a click even when the form fails to submit.\n- **Tag installed twice.** A hardcoded Google tag and a Google Tag Manager tag both run on the same page.\n- **Taps counted as calls.** Click-to-call taps sit as primary next to real calls from ads.',
        'For lead forms, set the count to One instead of Every in the conversion action settings. That stops one person from counting twice after a reload or a second submit.',
        '### Example: how double counting hides your real cost',
        'Picture a contractor spending $3,000 in a month. Real leads are 25 forms and 15 calls, so 40 in total. But the form is counted by both the Google Ads tag and the GA4 import.',
        '| Measure | What Google Ads reports | What really happened |\n|---|---|---|\n| Form conversions | 50 | 25 |\n| Call conversions | 15 | 15 |\n| Total conversions | 65 | 40 |\n| Cost per conversion | $46.15 | $75.00 |',
        'The account looks about 38% cheaper per lead than it really is. These numbers are an illustrative example, not client data. Use your own spend and lead counts to run the same test.',
      ],
    },
    {
      title: 'Why Do GA4 and Google Ads Numbers Differ?',
      paragraphs: [
        'GA4 and Google Ads numbers differ because they measure in different ways. A small gap is normal, but a gap that grows month after month means something broke.',
        'Per the same Google Ads Help page on data discrepancies, Google Ads reports conversions on the date of the ad interaction. It can also add conversions up to 90 days after the click. GA4 usually shows the day the conversion happened.',
        '| Factor | Google Ads | GA4 |\n|---|---|---|\n| Date credited | Date of the ad interaction | Date the conversion happened |\n| Channels credited | Only Google Ads interactions | Every channel, such as organic and direct |\n| Attribution | Your Google Ads attribution model | Your GA4 attribution settings |\n| Counting | One or Every, set per conversion action | Key event counting set in GA4 |\n| Late conversions | Can be added up to 90 days after the click | Shown on the day they happen |',
        'So compare like with like. Use the same date range, wait 48 hours after the period ends, and compare only Google Ads traffic in GA4. If the gap is still large, look for a missing Conversion Linker or a tag that does not fire on every form.',
      ],
    },
    {
      title: 'Google Ads Conversion Tracking Checklist',
      paragraphs: [
        'Use this checklist to review Google Ads conversion tracking every month. Run it again after any website change, form change or new campaign.',
        '| # | Check | Done? |\n|---|---|---|\n| 1 | Every form and call button fires its tag once in Google Tag Manager Preview | ___ |\n| 2 | Form tags fire only after a successful submit | ___ |\n| 3 | Conversion Linker fires on all pages | ___ |\n| 4 | Each lead source has only one primary conversion action | ___ |\n| 5 | Lead forms count One, not Every | ___ |\n| 6 | Calls from ads and website calls are tracked separately from form leads | ___ |\n| 7 | Click-to-call taps are set as secondary | ___ |\n| 8 | All active actions show Recording or have a known reason not to | ___ |\n| 9 | Google Ads totals are close to your real lead log for the month | ___ |\n| 10 | GA4 key events match the Google Ads actions they are meant to mirror | ___ |',
        'Check 9 is the one most owners skip. Count your real calls and forms from your phone system and inbox, then compare. A gap of more than a few leads deserves a closer look.',
        'For a full setup or rebuild, my [Google Ads conversion tracking setup service](/services/google-ads-conversion-tracking) covers calls, forms, GA4 and Google Tag Manager in one plan.',
      ],
    },
    {
      title: 'What Does Clean Tracking Look Like?',
      paragraphs: [
        'Clean tracking means each lead type has its own conversion action and the totals match real leads. It lets you see which campaign produced which kind of lead.',
        'In my [roofing and construction Google Ads case study](/portfolio/roofing-construction-google-ads), phone calls and lead forms were tracked as separate conversions. Call and form tracking was reviewed so bidding learned from real leads. From November to December 2025, form leads went from 19 to 38 and calls from 6 to 21. Cost per conversion fell from $176 to $36.67.',
        'Search term cleanup did most of the heavy lifting in that account. But separate, reviewed tracking is what made those before and after figures trustworthy. Without it, a drop in cost per conversion could simply mean leads were being counted twice.',
      ],
    },
    {
      title: 'Frequently Asked Questions',
      paragraphs: [
        '**How do I know if my Google Ads conversion tracking is working?** Submit a real test lead while Google Tag Manager Preview is open, and confirm the Google Ads tag fires once. Then run Tag Assistant from the conversions summary in Google Ads. A working action moves to Recording, and its monthly total stays close to your real lead count.',
        '**Should I use the Google Ads tag or import GA4 key events?** For most local lead accounts, the Google Ads tag works best as the primary action, because it reports faster and is built for Google Ads bidding. You can still import the matching GA4 key event as a secondary action. That way you can compare the two without double counting leads.',
        '**Why does Google Ads show more conversions than GA4?** Google Ads credits conversions to the date of the ad interaction and can add them up to 90 days later. GA4 also splits credit across every channel. Duplicate tags can inflate Google Ads too, so check that each lead has only one primary conversion action.',
        '**How long does it take for conversions to show in Google Ads?** Conversions verified in a Tag Assistant test usually appear in about 30 minutes. Normal reporting can take several hours to update. Google suggests waiting 24 to 48 hours before comparing Google Ads with GA4. Conversions can also be added later, up to 90 days after the click.',
        '**What is the Conversion Linker tag in Google Tag Manager?** Conversion Linker is a Google Tag Manager tag that saves ad click information in first-party cookies on your website. Google Ads uses that information to credit conversions to the right click. It should fire on every page, especially the landing pages your ads send traffic to.',
        '**Should phone calls be a primary conversion in Google Ads?** Real calls from ads and from your website should usually be primary for a home service business, with a sensible minimum call length. Click-to-call taps are weaker, because a tap is not a completed call. Keep taps as secondary so they do not inflate the numbers bidding learns from.',
      ],
    },
    {
      title: 'Check Your Tracking Before You Scale',
      paragraphs: [
        'Google Ads conversion tracking is healthy when every real call and form is counted once, by one primary action, and shows as Recording. Test each lead action with Google Tag Manager Preview and Tag Assistant, and set the GA4 import as secondary. Then compare Google Ads totals with your real lead log every month before you raise budget.',
        'Not sure your account counts leads correctly? Start with a [Google Ads audit](/services/google-ads-audit), or [contact me](/contact) to review your tracking together.',
      ],
    },
  ],
};

export default post;
