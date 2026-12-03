'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { TextReveal } from '@/components/animations/text-reveal';
import { LINKEDIN_RECOMMENDATIONS_URL, REVIEWS } from '@/lib/constants';
import type { Review } from '@/types';

/** Lines the first card up with the 80rem content column (1.5rem minimum on small screens). */
const ROW_INSET = 'max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))';

/** Real LinkedIn recommendations in a horizontally scrolling row (no ratings, no invented reviews). */
export function ClientReviews() {
  const rowRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: 1 | -1) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.querySelector<HTMLElement>('[data-review-card]');
    row.scrollBy({ left: dir * ((card?.offsetWidth ?? 400) + 20), behavior: 'smooth' });
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-[#140a2b] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <TextReveal as="p" variant="fade-up" className="text-primary font-medium text-sm uppercase tracking-wider mb-3">
              Recommendations
            </TextReveal>
            <TextReveal as="h2" variant="char-reveal" className="section-heading mb-4 !text-white">
              What Clients Say
            </TextReveal>
            <TextReveal as="p" variant="fade-up" delay={0.2} className="text-base md:text-lg text-white/70 leading-relaxed">
              Recommendations from clients and managers, published on my LinkedIn profile.
            </TextReveal>
          </div>
          <div className="flex gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous recommendations"
              className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next recommendations"
              className="w-11 h-11 rounded-full bg-primary text-[#140a2b] flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={rowRef}
        className="flex items-start gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: ROW_INSET, scrollPaddingInline: ROW_INSET }}
      >
        {REVIEWS.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <a
          href={LINKEDIN_RECOMMENDATIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-8 text-sm font-heading font-semibold text-primary hover:opacity-80"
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
      className="snap-start shrink-0 w-[85vw] sm:w-[440px] lg:w-[520px] flex flex-col rounded-3xl bg-[#fffdf8] text-[#1a1530] p-6 md:p-7"
    >
      <figcaption className="flex items-center gap-4 mb-4">
        {review.photo ? (
          <Image
            src={review.photo}
            alt={`${review.name}, LinkedIn profile photo`}
            width={56}
            height={56}
            className="w-14 h-14 rounded-full object-cover shrink-0 ring-1 ring-black/5"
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
          <p className="text-sm text-[#1a1530]/65">
            {review.role}, {review.company}
          </p>
        </div>
      </figcaption>

      <blockquote className={`text-base md:text-[17px] leading-relaxed text-[#1a1530]/90 ${open ? '' : 'line-clamp-3'}`}>
        {review.text}
      </blockquote>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-[#1a1530]/10 pt-4 text-sm">
          <span className="text-[#1a1530]/60">
            {review.date}
            <span className="hidden sm:inline"> · {review.relationship}</span>
          </span>
          <span className="flex items-center gap-4 font-medium">
            {long && (
              <button type="button" onClick={() => setOpen((v) => !v)} className="hover:text-primary transition-colors">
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
