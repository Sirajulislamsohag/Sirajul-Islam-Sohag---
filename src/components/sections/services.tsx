import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TextReveal } from '@/components/animations/text-reveal';
import { SERVICE_PAGES, serviceHref } from '@/content/services';

/**
 * "What I offer" section: one card per service page (/services/<slug>).
 * Used on the homepage and at the top of /services (as the H1 there).
 */
export function Services({
  headingAs = 'h2',
  eyebrow = 'WHAT I OFFER',
  title = 'Google Ads Services That Scale Businesses',
  intro = [
    'End-to-end Google Ads management and PPC services, from strategy and campaign build to tracking and optimization. Google advertising services designed to lower your cost per lead and maximize return on ad spend.',
  ],
}: { headingAs?: 'h1' | 'h2'; eyebrow?: string; title?: string; intro?: string[] } = {}) {
  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <TextReveal as="p" variant="fade-up" className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
            {eyebrow}
          </TextReveal>
          <TextReveal as={headingAs} variant="char-reveal" className="section-heading mb-4">
            {title}
          </TextReveal>
          {intro.map((text, index) => (
            <TextReveal key={index} as="p" variant="fade-up" delay={0.2} className={`section-subheading${index > 0 ? ' mt-4' : ''}`}>
              {text}
            </TextReveal>
          ))}
        </div>

        {/* Service pages */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICE_PAGES.map((service) => (
            <Link
              key={service.slug}
              href={serviceHref(service.slug)}
              className="group flex flex-col justify-between rounded-2xl p-6 md:p-7 bg-[var(--bg-card)] border border-[var(--border)] hover:border-primary/50 transition-colors"
            >
              <div>
                <h3 className="text-lg font-heading font-bold mb-2 group-hover:text-primary transition-colors">{service.name}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{service.cardText ?? service.heroHeadline}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-primary">
                Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
