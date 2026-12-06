import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/sections/page-header';
import { CTASection } from '@/components/sections/cta-section';
import { Contact } from '@/components/sections/contact';
import { Footer } from '@/components/sections/footer';
import { INDUSTRY_PAGES, industryHref } from '@/content/industries';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Google Ads by Industry | Home Services, Local & E-commerce',
  absoluteTitle: true,
  description:
    'Google Ads management by industry: roofing, HVAC, plumbing, electricians, contractors, cleaning, auto, dentists, law firms, local businesses and e-commerce.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        badge="Industries"
        title="Every Business Is Different. Your Google Ads Strategy Should Be Too."
        subtitle="A roofing company and an online clothing store don't need the same advertising strategy. One wants more inspection requests and phone calls. The other wants more online purchases. That's why I don't use the same campaign structure for every business. I take time to understand your industry, services, customers, location, competition, and goals before building a strategy."
        breadcrumbCurrent="Industries"
      />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRY_PAGES.map((page) => (
            <Link
              key={page.slug}
              href={industryHref(page.slug)}
              className="group flex flex-col justify-between rounded-2xl p-7 bg-[var(--bg-card)] border border-[var(--border)] hover:border-primary/50 transition-colors"
            >
              <div>
                <h2 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">{page.h1}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{page.cardText ?? page.heroHeadline}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-primary">
                See the strategy <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12">
          <div className="rounded-2xl p-7 md:p-8 bg-[var(--bg-card)] border border-[var(--border)] max-w-3xl">
            <h2 className="text-xl md:text-2xl font-heading font-bold mb-3">Don&apos;t See Your Industry?</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-5">
              That&apos;s okay. You don&apos;t need to fit into a specific category to benefit from a good Google Ads strategy. Let&apos;s talk about your business, your customers, and your goals.
            </p>
            <Link href="/#contact" className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-primary">
              Book a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      <CTASection />
      <Contact />
      <Footer />
    </>
  );
}
