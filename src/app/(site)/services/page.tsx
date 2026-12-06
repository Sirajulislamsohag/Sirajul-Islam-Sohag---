import { Services } from '@/components/sections/services';
import { ToolsPlatforms } from '@/components/sections/tools-platforms';
import { ClientReviews } from '@/components/sections/client-reviews';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { TextReveal } from '@/components/animations/text-reveal';
import { Card } from '@/components/ui/card';
import { Search, Target, TrendingUp, ShieldCheck } from 'lucide-react';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { CTASection } from '@/components/sections/cta-section';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRY_PAGES, industryHref } from '@/content/industries';
import { serviceHref } from '@/content/services';
import { FaqList, Section, SectionHeading } from '@/components/landing/shared-sections';
import { absoluteUrl, jsonLdScript, SITE_URL, PERSON_NAME } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Google Ads Services | PPC Management & Tracking',
  absoluteTitle: true,
  description:
    'Google Ads services for Search, PMax, Shopping, tracking, CRO and reporting, built to reduce wasted spend and improve qualified leads and ROAS.',
  path: '/services',
  imageAlt: 'Google Ads services including Search PMax Shopping and conversion tracking',
  keywords: ['Google Ads services', 'PPC services', 'paid search', 'conversion tracking', 'performance marketing'],
});

const TITLE = 'Google Ads Services | PPC Management & Tracking';
const DESCRIPTION =
  'Google Ads services for Search, PMax, Shopping, tracking, CRO and reporting, built to reduce wasted spend and improve qualified leads and ROAS.';

const SERVICE_GUIDE = [
  {
    situation: 'You are new to Google Ads or want someone to run it for you',
    service: 'Google Ads Management',
    slug: 'google-ads-management',
  },
  {
    situation: 'Your account is live but spend is high and leads are low',
    service: 'Google Ads Audit',
    slug: 'google-ads-audit',
  },
  {
    situation: 'You are not sure which leads, calls or sales come from your ads',
    service: 'Conversion Tracking Setup',
    slug: 'google-ads-conversion-tracking',
  },
  {
    situation: 'You want more calls and form leads from people searching for your service',
    service: 'Google Search Ads',
    slug: 'google-search-ads',
  },
  {
    situation: 'You sell products online and need Shopping or Merchant Center help',
    service: 'Google Shopping Management',
    slug: 'google-shopping-management',
  },
  {
    situation: 'Performance Max is spending but you cannot see what is working',
    service: 'Performance Max Management',
    slug: 'performance-max-management',
  },
  {
    situation: 'Your GTM container is messy or tags fire twice',
    service: 'Google Tag Manager Consulting',
    slug: 'google-tag-manager',
  },
  {
    situation: 'GA4 numbers do not match your CRM or ad platform',
    service: 'GA4 Consulting',
    slug: 'ga4-consultant',
  },
  {
    situation: 'You want one clear report instead of five dashboards',
    service: 'Looker Studio Reporting',
    slug: 'looker-studio-dashboard',
  },
];

const COMPARISON = [
  {
    service: 'Google Ads Management',
    slug: 'google-ads-management',
    bestFor: 'Businesses that want ongoing, hands-on account management',
    includes: 'Campaign builds, keywords, ad copy, bidding, budgets, monthly reports',
    firstStep: 'Free account review',
    model: 'Monthly',
  },
  {
    service: 'Google Ads Audit',
    slug: 'google-ads-audit',
    bestFor: 'Accounts spending money without clear results',
    includes: 'Structure, keywords, search terms, tracking, landing pages, priority fix list',
    firstStep: 'Read-only account access',
    model: 'One-time',
  },
  {
    service: 'Google Search Ads',
    slug: 'google-search-ads',
    bestFor: 'Local services and lead generation',
    includes: 'Keyword research, ad groups, RSAs, assets, negative keywords',
    firstStep: 'Keyword and competitor research',
    model: 'Setup or monthly',
  },
  {
    service: 'Performance Max Management',
    slug: 'performance-max-management',
    bestFor: 'Ecommerce and lead gen with solid conversion data',
    includes: 'Asset groups, audience signals, feed checks, brand exclusions',
    firstStep: 'Conversion data check',
    model: 'Setup or monthly',
  },
  {
    service: 'Google Shopping Management',
    slug: 'google-shopping-management',
    bestFor: 'Online stores and product sellers',
    includes: 'Merchant Center, feed fixes, Shopping and PMax campaigns, ROAS goals',
    firstStep: 'Merchant Center review',
    model: 'Setup or monthly',
  },
  {
    service: 'Conversion Tracking',
    slug: 'google-ads-conversion-tracking',
    bestFor: 'Anyone unsure if their reported conversions are real',
    includes: 'Calls, forms, purchases, enhanced conversions, offline imports',
    firstStep: 'Tracking audit',
    model: 'One-time',
  },
  {
    service: 'Google Tag Manager Consulting',
    slug: 'google-tag-manager',
    bestFor: 'Sites with broken, duplicate or missing tags',
    includes: 'Container cleanup, tags, triggers, variables, server-side options',
    firstStep: 'Container review',
    model: 'One-time',
  },
  {
    service: 'GA4 Consulting',
    slug: 'ga4-consultant',
    bestFor: 'Businesses that do not trust their analytics',
    includes: 'GA4 setup, key events, ecommerce data, Google Ads linking',
    firstStep: 'GA4 property audit',
    model: 'One-time',
  },
  {
    service: 'Looker Studio Reporting',
    slug: 'looker-studio-dashboard',
    bestFor: 'Owners who want results in one place',
    includes: 'Google Ads, GA4 and lead data in one live dashboard',
    firstStep: 'Agree on the KPIs',
    model: 'One-time',
  },
];

const PRICING_MODELS = [
  {
    title: 'Monthly management',
    text: 'For ongoing Google Ads management. You pay a monthly fee for the work, and your ad spend is paid directly to Google from your own account.',
  },
  {
    title: 'One-time project',
    text: 'For an audit, a tracking setup, a GTM cleanup, a GA4 fix or a Looker Studio dashboard. The scope and fee are agreed before any work starts.',
  },
  {
    title: 'Setup plus management',
    text: 'For new accounts. A one-time fee covers research, tracking and the campaign build, then a monthly fee covers optimization and reporting.',
  },
];

const SERVICES_FAQS = [
  {
    question: 'Can I hire you for just conversion tracking?',
    answer:
      'Yes. Many clients only need tracking fixed. I can set up or repair calls, forms, purchases, enhanced conversions and offline imports as a one-time project, without taking over your campaigns.',
  },
  {
    question: 'Do you work alongside my existing agency or in-house team?',
    answer:
      'Yes. I can audit the account, fix tracking or build reports while your current team keeps running the campaigns. You get a clear list of findings that anyone on your team can act on.',
  },
  {
    question: 'Which Google Ads service should I start with?',
    answer:
      'If your account is already running, start with an audit. If you are not sure your conversions are real, start with tracking. If you are new to Google Ads, start with management, which includes setup and tracking.',
  },
  {
    question: 'Do I keep ownership of my Google Ads account?',
    answer:
      'Yes. Your Google Ads, GA4 and Tag Manager accounts stay in your name. I work through manager access, so you keep full control and all of your data if we ever stop working together.',
  },
  {
    question: 'Is ad spend included in your fee?',
    answer:
      'No. Ad spend is paid to Google from your own account. My fee covers the work only, so you always see exactly how much goes to Google and how much goes to management.',
  },
  {
    question: 'Do you offer Performance Max and Shopping, or only Search?',
    answer:
      'I manage Search, Performance Max, Shopping, Display, YouTube and Demand Gen. For most local service businesses, Search is the core. For ecommerce, Shopping and Performance Max usually do most of the work.',
  },
  {
    question: 'How soon will I see results?',
    answer:
      'Tracking and waste fixes often show up in the first few weeks. New campaigns usually need 4 to 8 weeks of data before bidding and budgets settle. I share what changed and why in every report.',
  },
  {
    question: 'What do I need to get started?',
    answer:
      'Read-only access to your Google Ads account is enough for a review. For tracking work I also need access to GA4 and Google Tag Manager. If you have no account yet, we start with a short call about your goals.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand',
    description: 'Every project starts with understanding your business, your customers and what you want to achieve.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Then I build a strategy around your goals, your budget and the services you want to grow.',
    icon: Target,
  },
  {
    step: '03',
    title: 'Execute',
    description: 'I implement the campaigns and the tracking, so every lead and sale can be measured.',
    icon: TrendingUp,
  },
  {
    step: '04',
    title: 'Improve',
    description: 'I regularly review the results and keep improving what works.',
    icon: ShieldCheck,
  },
];

export default function ServicesPage() {
  const url = absoluteUrl('/services');
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        author: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en-US',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: COMPARISON.map((row, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Service',
              name: row.service,
              url: absoluteUrl(serviceHref(row.slug)),
              provider: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: PERSON_NAME },
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: SERVICES_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(schema)} />
      <div className="pt-20">
        <Services
          headingAs="h1"
          eyebrow="Get More From Your Google Ads Budget"
          title="Google Ads Services"
          intro={[
            'Running Google Ads is easy. Running profitable campaigns takes a little more work. You need the right keywords, the right audience, good ads, accurate tracking, and regular optimization. That\'s where I can help.',
            'I\'m Sirajul Islam Sohag, a Google Ads Expert and PPC Consultant. I help businesses create, manage, and improve Google Ads campaigns with a focus on qualified leads, sales, and measurable business growth. Whether you\'re starting from scratch or trying to improve an existing account, I\'ll help you find the right direction.',
          ]}
        />
      </div>

      {/* Which service do I need */}
      <Section tone="card" id="which-service">
        <SectionHeading
          title="Which Google Ads service do I need?"
          subtitle="Not sure which service you need? No problem. Pick the situation that sounds most like yours, or tell me about your business and what you're trying to achieve. I'll help you understand where to start and what could make the biggest difference."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {SERVICE_GUIDE.map((item) => (
            <Link
              key={item.slug}
              href={serviceHref(item.slug)}
              className="group h-full rounded-2xl p-5 md:p-6 bg-[var(--bg-card)] border border-[var(--border)] hover:border-primary transition-colors flex flex-col"
            >
              <p className="text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed mb-4">{item.situation}</p>
              <p className="mt-auto inline-flex items-center gap-2 font-heading font-semibold text-primary">
                {item.service}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Comparison table */}
      <Section id="compare-services">
        <SectionHeading
          title="Compare my Google Ads services"
          subtitle="Who each service is for, what it includes and how we usually start."
        />
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[var(--bg-card)] font-heading">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Service</th>
                <th scope="col" className="px-4 py-3 font-semibold">Best for</th>
                <th scope="col" className="px-4 py-3 font-semibold">What is included</th>
                <th scope="col" className="px-4 py-3 font-semibold">First step</th>
                <th scope="col" className="px-4 py-3 font-semibold">Billing</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.slug} className="border-t border-[var(--border)] align-top">
                  <th scope="row" className="px-4 py-3 font-heading font-semibold">
                    <Link href={serviceHref(row.slug)} className="text-primary hover:underline">
                      {row.service}
                    </Link>
                  </th>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{row.bestFor}</td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{row.includes}</td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">{row.firstStep}</td>
                  <td className="px-4 py-3 text-[var(--text-secondary)] whitespace-nowrap">{row.model}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Pricing */}
      <Section tone="card" id="pricing">
        <SectionHeading
          title="How pricing works for Google Ads services"
          subtitle="Every quote is based on your account size, goals and the work involved. Ad spend always stays separate from my fee."
        />
        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {PRICING_MODELS.map((item, index) => (
            <div key={item.title} className="h-full rounded-2xl p-6 md:p-7 bg-[var(--bg-card)] border border-[var(--border)]">
              <div className="w-9 h-9 rounded-full bg-primary/15 text-primary font-heading font-bold flex items-center justify-center mb-4 text-sm">
                {index + 1}
              </div>
              <h3 className="text-lg font-heading font-semibold mb-2">{item.title}</h3>
              <p className="text-sm md:text-[15px] text-[var(--text-secondary)] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[var(--text-secondary)]">
          Want typical price ranges first? Read{' '}
          <Link href="/blog/google-ads-consultant-cost" className="text-primary font-semibold hover:underline">
            how much a Google Ads consultant costs
          </Link>
          , or{' '}
          <Link href="/#contact" className="text-primary font-semibold hover:underline">
            ask for a free quote
          </Link>
          .
        </p>
      </Section>

      {/* Industries */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-10">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-3">Industries</p>
            <h2 className="section-heading mb-4">Who Can I Help?</h2>
            <p className="section-subheading">
              I work with businesses that want to generate leads, attract customers, and grow their sales through Google Ads. This includes home service businesses, local companies, contractors, roofing companies, and e-commerce brands.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {INDUSTRY_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={industryHref(page.slug)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-sm font-heading font-semibold hover:border-primary hover:text-primary transition-colors"
              >
                {page.h1}
                <ArrowRight className="w-3.5 h-3.5 text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ToolsPlatforms />

      {/* 4-Step Process Section */}
      <section className="py-24 relative overflow-hidden bg-[var(--bg-card)]/40 border-y border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <TextReveal as="p" variant="fade-up" className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Understand. Plan. Execute. Improve.
            </TextReveal>
            <TextReveal as="h2" variant="char-reveal" className="section-heading mb-4">
              My Working Process
            </TextReveal>
            <TextReveal as="p" variant="fade-up" delay={0.2} className="section-subheading">
              I believe in keeping the process simple, transparent, and focused on your business goals.
            </TextReveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item, index) => (
              <ScrollReveal key={item.step} delay={index * 0.1}>
                <Card variant="glass" className="h-full relative overflow-hidden group hover-glow">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-number text-4xl font-bold text-gradient opacity-60 group-hover:opacity-100 transition-opacity">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <item.icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-heading font-semibold mb-2">{item.title}</h3>
                  <p className="text-xs md:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services FAQ */}
      <Section id="services-faq">
        <SectionHeading center title="Google Ads services FAQ" subtitle="Questions people ask before choosing a service." />
        <div className="max-w-3xl mx-auto">
          <FaqList faqs={SERVICES_FAQS} />
        </div>
      </Section>

      <ClientReviews />
      <CTASection />
      <Contact />
      <Footer />
    </>
  );
}
