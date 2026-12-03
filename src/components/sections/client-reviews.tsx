'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { GSAPMarquee } from '@/components/animations/marquee';
import { TextReveal } from '@/components/animations/text-reveal';
import { LINKEDIN_RECOMMENDATIONS_URL, REVIEWS } from '@/lib/constants';
import type { Review } from '@/types';

/** Real LinkedIn recommendations in an auto-scrolling row (pauses on hover). No ratings, no invented reviews. */
export function ClientReviews() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="text-center max-w-2xl mx-auto">
          <TextReveal as="p" variant="fade-up" className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
            Recommendations
          </TextReveal>
          <TextReveal as="h2" variant="char-reveal" className="section-heading mb-4">
            What Clients Say
          </TextReveal>
          <TextReveal as="p" variant="fade-up" delay={0.2} className="section-subheading">
            Recommendations from clients and managers, published on my LinkedIn profile.
          </TextReveal>
        </div>
      </div>

      <GSAPMarquee pauseOnHover speed={35} gap={20}>
        {REVIEWS.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </GSAPMarquee>

      <div className="max-w-7xl mx-auto px-6 text-center">
        <a
          href={LINKEDIN_RECOMMENDATIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-10 text-sm font-heading font-semibold text-primary hover:opacity-80"
        >
          Read all recommendations on LinkedIn <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const [open, setOpen] = useState(false);
  const long = review.text.length > 170;
  const initials = review.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <figure
      data-review-card
      className="shrink-0 w-[310px] sm:w-[400px] lg:w-[460px] flex flex-col rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text)] p-6 md:p-7 hover:border-primary/50 transition-colors"
    >
      <figcaption className="flex items-center gap-4 mb-4">
        {review.photo ? (
          <Image
            src={review.photo}
            alt={`${review.name}, LinkedIn profile photo`}
            width={56}
            height={56}
            className="w-14 h-14 rounded-full object-cover shrink-0 ring-2 ring-primary/30"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center bg-primary text-white text-sm font-bold font-heading"
          >
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-base md:text-lg font-heading font-bold leading-tight">{review.name}</p>
          <p className="text-sm text-[var(--text-muted)]">
            {review.role}, {review.company}
          </p>
        </div>
      </figcaption>

      <blockquote className={`text-sm md:text-base leading-relaxed text-[var(--text-secondary)] ${open ? '' : 'line-clamp-3'}`}>
        {review.text}
      </blockquote>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-sm">
          <span className="text-[var(--text-muted)]">
            {review.date}
            <span className="hidden sm:inline"> · {review.relationship}</span>
          </span>
          <span className="flex items-center gap-4 font-medium text-[var(--text)]">
            {long && (
              <button type="button" onClick={() => setOpen((v) => !v)} className="text-primary hover:opacity-80 transition-opacity">
                {open ? 'Show less' : 'Read more'}
              </button>
            )}
            <a
              href={LINKEDIN_RECOMMENDATIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </span>
        </div>
      </div>
    </figure>
  );
}
