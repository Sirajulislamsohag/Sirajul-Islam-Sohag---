import { TextReveal } from '@/components/animations/text-reveal';
import { LINKEDIN_RECOMMENDATIONS_URL, REVIEWS } from '@/lib/constants';
import type { Review } from '@/types';

/** Real LinkedIn recommendations, shown in full (no ratings, no invented reviews). */
export function ClientReviews() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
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

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <p className="text-center mt-10">
          <a
            href={LINKEDIN_RECOMMENDATIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-primary hover:opacity-80"
          >
            <LinkedInIcon className="w-4 h-4" /> Read all recommendations on LinkedIn
          </a>
        </p>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const initials = review.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <figure className="h-full flex flex-col justify-between rounded-2xl p-6 md:p-7 bg-[var(--bg-card)] border border-[var(--border)]">
      <blockquote className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
        &ldquo;{review.text}&rdquo;
      </blockquote>

      <figcaption className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full ring-2 ring-primary/30 shrink-0 flex items-center justify-center bg-primary text-white text-xs font-bold font-heading"
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-heading font-semibold text-[var(--text)] leading-tight">{review.name}</p>
            <p className="text-xs text-[var(--text-muted)]">
              {review.role}, {review.company}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {review.relationship}
              {review.date ? ` · ${review.date}` : ''}
            </p>
          </div>
        </div>
        <span title="LinkedIn recommendation" className="shrink-0 text-[#0A66C2]">
          <LinkedInIcon className="w-6 h-6" />
          <span className="sr-only">LinkedIn recommendation</span>
        </span>
      </figcaption>
    </figure>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
