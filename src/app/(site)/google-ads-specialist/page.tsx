import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BadgeCheck, Check, Minus } from 'lucide-react';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';
import { ClientReviews } from '@/components/sections/client-reviews';
import { CtaButtons } from '@/components/landing/cta-buttons';
import { HeroPortrait } from '@/components/sections/hero-portrait';
import { TrustedBrands } from '@/components/sections/trusted-brands';
import { CaseStudiesSection } from '@/components/case-studies/case-studies-section';
import {
  Breadcrumbs,
  CheckList,
  FaqList,
  Section,
  SectionHeading,
  TitledGrid,
} from '@/components/landing/shared-sections';
import { caseStudyHref } from '@/content/case-studies';
import { SERVICE_PAGES, serviceHref } from '@/content/services';
import { pageMetadata, absoluteUrl, jsonLdScript, SITE_URL, PERSON_NAME } from '@/lib/seo';

/**
 * Commercial landing page for the head term "google ads specialist".
 * The blog posts cover the informational side (what the role is, skills, AdWords vs Google Ads)
 * and link here; this page is for people ready to hire.
 * Every number on this page comes from a published case study in src/content/case-studies.ts.
 */

const PATH = '/google-ads-specialist';
const SEO_TITLE = 'Google Ads Specialist | Up to 79% Lower Cost per Lead';
const META_DESCRIPTION =
  'Hire a certified Google Ads specialist with 3+ years managing Search, Performance Max and conversion tracking. Real results, clear reports. Book a free audit.';
const H1 = 'Google Ads Specialist';

export const metadata: Metadata = pageMetadata({
  title: SEO_TITLE,
  absoluteTitle: true,
  description: META_DESCRIPTION,
  path: PATH,
  imageAlt: 'Sirajul Islam Sohag, certified Google Ads specialist',
  keywords: [
    'google ads specialist',
    'hire a google ads specialist',
    'google ads expert',
    'google ads consultant',
    'ppc specialist',
    'google adwords specialist',
  ],
});

const PROOF = [
  { value: '630', label: 'Phone calls in 30 days', detail: 'Mobile tire service', slug: 'tire-service-google-ads' },
  { value: '-79%', label: 'Cost per conversion', detail: 'Roofing and construction ($176 to $36.67)', slug: 'roofing-construction-google-ads' },
  { value: '67 to 282', label: 'Phone calls a month', detail: 'Home services company', slug: 'home-services-google-ads' },
  { value: '-29%', label: 'Cost per lead on 20% less spend', detail: 'Roofing company', slug: 'roofing-google-ads' },
];

const WHAT_I_DO = [
  {
    title: 'Campaign strategy & setup',
    text: 'I research keywords, audiences and offers, then structure Search, Shopping, Demand Gen or Performance Max campaigns around how your customers actually buy.',
  },
  {
    title: 'Tracking & analytics',
    text: 'I set up conversion tracking, Google Tag Manager and GA4 so spend is tied to real leads, revenue or ROAS rather than vanity clicks.',
  },
  {
    title: 'Optimization & testing',
    text: 'I refine bidding, ad copy, landing page alignment and negative keywords to cut wasted spend and lower your cost per lead.',
  },
  {
    title: 'Adapting to AI & automation',
    text: 'I guide smart bidding and AI-driven campaign types while keeping the focus on business strategy, data quality and strong creative inputs.',
  },
];

const PROCESS = [
  {
    title: 'Audit and tracking first',
    text: 'I review your account, search terms, settings and conversion tracking. Calls, forms and sales are checked in Google Tag Manager and GA4 before any spend decision is made.',
  },
  {
    title: 'Fix the structure',
    text: 'Campaigns are rebuilt around services and intent, with tight keyword themes, negative keyword lists, location targeting and ad copy that matches what people search for.',
  },
  {
    title: 'Optimize every week',
    text: 'I review search terms, bids, budgets, assets and landing pages weekly. Budget moves toward the searches that produce leads and away from the ones that do not.',
  },
  {
    title: 'Report in business terms',
    text: 'Each month you get spend, leads, cost per lead, calls versus forms and what I changed. You always know where the money went and what happens next.',
  },
];

type Cell = string | boolean;
const COMPARISON: { label: string; specialist: Cell; agency: Cell; inhouse: Cell; diy: Cell }[] = [
  { label: 'Who works on your account', specialist: 'The specialist you hired', agency: 'Often a junior account manager', inhouse: 'Your employee', diy: 'You' },
  { label: 'Google Ads is their full-time focus', specialist: true, agency: 'Varies', inhouse: 'Often split with other jobs', diy: false },
  { label: 'Conversion tracking set up properly', specialist: true, agency: 'Varies', inhouse: 'Depends on skills', diy: 'Rarely' },
  { label: 'You own the account and data', specialist: true, agency: 'Not always', inhouse: true, diy: true },
  { label: 'Direct line to the person doing the work', specialist: true, agency: false, inhouse: true, diy: true },
  { label: 'Long-term contract required', specialist: false, agency: 'Common', inhouse: 'Salary and benefits', diy: false },
];

const FAQS = [
  {
    question: 'What does a Google Ads specialist do?',
    answer:
      'A Google Ads specialist plans, builds, tracks and optimizes paid campaigns on Google Search, Performance Max, Shopping, Display and YouTube. The goal is leads or sales at a profitable cost. Day to day, that means keyword research, ad copy, bidding, budget control, conversion tracking and reporting.',
  },
  {
    question: 'When is it worth hiring a Google Ads specialist?',
    answer:
      'It is worth hiring a specialist when ads are spending money but leads feel expensive, when you cannot tell which clicks turn into customers, or when you do not have time to manage the account every week. A short audit usually shows whether ongoing management will pay for itself.',
  },
  {
    question: 'Google Ads specialist vs agency: which is better?',
    answer:
      'A specialist gives you one experienced person who works on your account directly. Agencies can offer more channels and a larger team, but accounts are often handled by junior staff. For most small and mid-sized businesses that mainly need Google Ads, a specialist is simpler and more accountable.',
  },
  {
    question: 'How much does a Google Ads specialist cost?',
    answer:
      'Pricing depends on account size and scope. Common models are a monthly retainer, a percentage of ad spend or a one-time setup and audit fee. Compare what is included, especially tracking and reporting. My guide to Google Ads consultant cost explains each pricing model.',
  },
  {
    question: 'Do I need an audit or ongoing management?',
    answer:
      'Start with an audit if you have an existing account and want to know what is wrong before committing. Choose ongoing management if you want someone to run the account every week. Many clients start with an audit and move to management once the fixes are clear.',
  },
  {
    question: 'What happens if someone else manages my account now?',
    answer:
      'You do not need to start over. I review the account history, keep what works and fix what does not. Your campaigns, conversion data and history stay in your own Google Ads account, so nothing is lost when management changes.',
  },
  {
    question: 'Will I own my Google Ads account?',
    answer:
      'Yes. The account, billing, tracking and data stay in your name. I work through manager account access, which you can remove at any time. You should never have to ask a specialist for your own account.',
  },
  {
    question: 'Which businesses do you work with?',
    answer:
      'I mainly work with US home service and local service businesses, such as roofing, HVAC, plumbing, remodeling, cleaning and auto services, plus eCommerce brands running Shopping and Performance Max. I also manage accounts in Canada, the UK, Australia and Europe.',
  },
];

const RELATED_READING = [
  { href: '/blog/what-does-a-google-ads-specialist-do', label: 'What does a Google Ads specialist do?' },
  { href: '/blog/google-ads-specialist-skills', label: 'Google Ads specialist skills that actually matter' },
  { href: '/blog/google-adwords-specialist', label: 'Google AdWords specialist vs Google Ads specialist' },
  { href: '/blog/how-to-hire-a-google-ads-expert', label: 'How to hire a Google Ads expert' },
  { href: '/blog/google-ads-consultant-cost', label: 'Google Ads consultant cost' },
  { href: '/blog/google-ppc-campaign-types', label: 'The 6 types of Google PPC campaigns' },
  { href: '/blog/google-ads-advertising-budget', label: 'How to set a Google Ads budget' },
  { href: '/blog/google-ppc-campaigns-ad-scheduling', label: 'PPC ad scheduling for local services' },
  { href: '/blog/roofing-google-ads-case-study-cost-per-lead', label: 'Roofing Google Ads case study' },
];

const SERVICE_SLUGS = [
  'google-ads-management',
  'google-ads-audit',
  'google-search-ads',
  'performance-max-management',
  'google-shopping-management',
  'google-ads-conversion-tracking',
];

function CellValue({ value }: { value: Cell }) {
  if (value === true) return <Check className="w-5 h-5 text-emerald-500 mx-auto" aria-label="Yes" />;
  if (value === false) return <Minus className="w-5 h-5 text-[var(--text-muted)] mx-auto" aria-label="No" />;
  return <span>{value}</span>;
}

export default function GoogleAdsSpecialistPage() {
  const url = absoluteUrl(PATH);
  const services = SERVICE_SLUGS.map((s) => SERVICE_PAGES.find((p) => p.slug === s)).filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: SEO_TITLE,
        description: META_DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${url}#service` },
        author: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Google Ads Specialist',
        serviceType: 'Google Ads management',
        description: META_DESCRIPTION,
        url,
        provider: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: PERSON_NAME, jobTitle: 'Google Ads Specialist' },
        areaServed: [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'Australia' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Google Ads Specialist', item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(schema)} />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden border-b border-[var(--border)] bg-gradient-to-b from-primary/5 via-transparent to-transparent">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10" />
        <div className="max-w-7xl mx-auto px-6">
          <Breadcrumbs items={[{ label: 'Google Ads Specialist' }]} />
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-primary font-medium text-xs md:text-sm uppercase tracking-wider mb-3">
                Certified Google Ads specialist for US businesses
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight mb-4">{H1}</h1>
              <p className="text-xl md:text-2xl font-heading font-semibold text-[var(--text)] mb-4">
                More qualified leads, a lower cost per lead and higher ROAS with accurate tracking.
              </p>
              <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-4">
                A Google Ads specialist plans, launches, tracks and optimizes advertising campaigns across Google Search,
                Performance Max, Shopping, Display and YouTube to generate leads or sales at a profitable cost. Unlike a
                general PPC marketer who splits time across many ad platforms, I focus on Google&apos;s ecosystem, including
                Google Analytics 4, Google Tag Manager and Merchant Center.
              </p>
              <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-6">
                I plan, launch, track and optimize paid advertising campaigns across Google&apos;s network, including Search,
                Display, YouTube, Shopping and Performance Max, to drive leads, sales or visibility.
              </p>
              <CheckList
                items={[
                  'One specialist works on your account directly, not a junior team',
                  'Calls, forms and sales tracked with GA4 and Google Tag Manager',
                  'You keep full ownership of your account and data',
                  'Monthly reports in leads and cost per lead, not just clicks',
                ]}
              />
              <CtaButtons context="Google Ads specialist" primaryLabel="Book a Free Google Ads Audit" className="mt-8" size="lg" />
            </div>
            <div className="order-last lg:order-none">
              <HeroPortrait alt="Sirajul Islam Sohag, certified Google Ads specialist" />
            </div>
          </div>
        </div>
      </section>

      {/* Client logos, same as the homepage */}
      <TrustedBrands />

      {/* Proof */}
      <section className="py-12 md:py-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-[var(--text-muted)] mb-8 inline-flex w-full justify-center items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-emerald-500" /> Results from real Google Ads accounts I manage
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {PROOF.map((p) => (
              <Link
                key={p.slug}
                href={caseStudyHref(p.slug)}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 md:p-6 hover:border-primary/50 transition-colors"
              >
                <p className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-1">{p.value}</p>
                <p className="text-sm font-semibold text-[var(--text)]">{p.label}</p>
                <p className="text-xs md:text-sm text-[var(--text-muted)] mt-1">{p.detail}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  View case study <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Direct intro (no question heading), keeps the definition sentence for answer engines */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl font-heading font-semibold leading-relaxed text-[var(--text)] mb-6">
            Work directly with a certified Google Ads specialist on campaign builds, conversion tracking, testing and
            daily optimization. You get one accountable expert focused on qualified leads and sales, backed by 3+ years
            of hands-on experience and real results from the accounts I manage.
          </p>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Want the full picture of the role? Read{' '}
            <Link href="/blog/what-does-a-google-ads-specialist-do" className="text-primary font-medium hover:underline">
              what a Google Ads specialist does day to day
            </Link>{' '}
            and{' '}
            <Link href="/blog/google-ads-specialist-skills" className="text-primary font-medium hover:underline">
              the skills that actually matter
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* What I do */}
      <Section tone="card">
        <SectionHeading title="What I Do" subtitle="Four parts of the job that turn Google Ads spend into qualified leads and sales." />
        <TitledGrid items={WHAT_I_DO} columns={2} icon={<BadgeCheck className="w-6 h-6 text-primary" />} />
        <div className="mt-10 text-center">
          <CtaButtons context="Google Ads specialist" primaryLabel="Get a Second Opinion on Your Account" className="justify-center" />
        </div>
      </Section>

      {/* Services */}
      <Section>
        <SectionHeading
          title="My Google Ads services"
          subtitle="Everything your account needs, from the first audit to weekly optimization and monthly reporting."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <Link
              key={service!.slug}
              href={serviceHref(service!.slug)}
              className="group rounded-2xl p-6 bg-[var(--bg-card)] border border-[var(--border)] hover:border-primary/50 transition-colors"
            >
              <h3 className="font-heading font-semibold mb-2 group-hover:text-primary transition-colors flex items-center justify-between gap-2">
                {service!.name}
                <ArrowRight className="w-4 h-4 text-primary shrink-0" />
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{service!.heroHeadline}</p>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-sm text-[var(--text-muted)]">
          See all <Link href="/services" className="text-primary hover:underline">Google Ads services</Link> or the{' '}
          <Link href="/industries" className="text-primary hover:underline">industries I work with</Link>.
        </p>
      </Section>

      {/* Process */}
      <Section tone="card">
        <SectionHeading title="How I manage your Google Ads" subtitle="A simple, repeatable process that puts tracking and lead quality first." />
        <TitledGrid items={PROCESS} numbered />
      </Section>

      {/* Comparison */}
      <Section>
        <SectionHeading
          title="Google Ads specialist vs agency vs in-house"
          subtitle="Who should run your Google Ads? A quick comparison of the usual options."
        />
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="w-full min-w-[720px] text-left text-sm md:text-base">
            <thead className="bg-[var(--bg-card)]">
              <tr>
                <th scope="col" className="px-5 py-4 font-heading font-semibold"> </th>
                <th scope="col" className="px-5 py-4 font-heading font-semibold text-primary text-center">Google Ads specialist</th>
                <th scope="col" className="px-5 py-4 font-heading font-semibold text-center">Agency</th>
                <th scope="col" className="px-5 py-4 font-heading font-semibold text-center">In-house hire</th>
                <th scope="col" className="px-5 py-4 font-heading font-semibold text-center">Do it yourself</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label} className="border-t border-[var(--border)]">
                  <th scope="row" className="px-5 py-4 font-medium text-[var(--text)]">{row.label}</th>
                  <td className="px-5 py-4 text-center bg-primary/5 text-[var(--text)]"><CellValue value={row.specialist} /></td>
                  <td className="px-5 py-4 text-center text-[var(--text-secondary)]"><CellValue value={row.agency} /></td>
                  <td className="px-5 py-4 text-center text-[var(--text-secondary)]"><CellValue value={row.inhouse} /></td>
                  <td className="px-5 py-4 text-center text-[var(--text-secondary)]"><CellValue value={row.diy} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-[var(--text-muted)]">
          Comparing an employee with outside help? Read{' '}
          <Link href="/blog/google-ads-manager-vs-employee" className="text-primary hover:underline">
            Google Ads manager vs in-house hire
          </Link>
          .
        </p>
      </Section>

      {/* Case studies */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-card)]/40">
        <CaseStudiesSection
          id="specialist-case-studies"
          title="View My Case Studies"
          subtitle="Before and after results from campaigns I manage. Client names are kept private."
        />
      </section>

      {/* Switching */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-tight mb-5">Switching specialists without starting over</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
            Changing who manages your Google Ads should not reset your results. Your account history, conversion data and
            learning stay in your own account. I start by finding what already works, keep it, and fix the rest.
          </p>
          <CheckList
            columns={2}
            items={[
              'Full account review before any changes',
              'Tracking checked before any budget moves',
              'Winning keywords and ads kept, waste removed',
              'Access through a manager account you control',
            ]}
          />
        </div>
      </Section>

      {/* Recommendations */}
      <ClientReviews />

      {/* FAQ */}
      <Section tone="card">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Hiring a Google Ads specialist: frequently asked questions" center />
          <FaqList faqs={FAQS} />
          <p className="mt-8 text-sm text-[var(--text-muted)] text-center">
            More on pricing in my guide to{' '}
            <Link href="/blog/google-ads-consultant-cost" className="text-primary hover:underline">
              Google Ads consultant cost
            </Link>
            .
          </p>
        </div>
      </Section>

      {/* Related reading */}
      <Section>
        <h2 className="text-2xl md:text-3xl font-heading font-bold tracking-tight mb-6">Related reading</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RELATED_READING.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 hover:border-primary/50 transition-colors"
              >
                <span className="font-medium group-hover:text-primary transition-colors">{r.label}</span>
                <ArrowRight className="w-4 h-4 text-primary shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-5">Work with a Google Ads specialist who tracks what matters</h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Book a free call. I will look at your account, your tracking and your goals, and show you where the biggest
            gains are before you commit to anything.
          </p>
          <CtaButtons context="Google Ads specialist" primaryLabel="Book a Free Google Ads Audit" className="justify-center" size="lg" />
        </div>
      </section>

      <Contact />
      <Footer />
    </>
  );
}
