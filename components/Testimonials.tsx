'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import { TESTIMONIALS } from '@/lib/data';

function Stars({ rating }: { rating: string }) {
  const value = parseFloat(rating);
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          aria-hidden
          className={i < Math.round(value) ? 'text-metal-champagne' : 'text-white/15'}
        >
          <path
            fill="currentColor"
            d="M7 1l1.8 3.9 4.2.6-3 3 .8 4.2L7 10.8 3.2 12.7 4 8.5 1 5.5l4.2-.6L7 1z"
          />
        </svg>
      ))}
      <span className="ml-1.5 text-xs font-display tracking-wider-2 text-ink-muted">{rating}</span>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="section">
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="Client Reviews"
          title={
            <>
              Trusted by <span className="text-gradient">designers, producers</span> & creative leads
            </>
          }
        />

        <div className="mt-10 sm:mt-14 grid md:grid-cols-3 gap-4 sm:gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <article className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-7 h-full flex flex-col">
                <Stars rating={t.rating} />
                <p className="mt-5 sm:mt-6 text-sm sm:text-base text-ink leading-relaxed flex-1">"{t.quote}"</p>
                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.06]">
                  <div className="font-display text-sm font-semibold text-ink">{t.name}</div>
                  <div className="text-xs text-ink-muted mt-0.5">{t.role}</div>
                  <div className="text-[10px] uppercase tracking-widest-2 font-display text-ink-dim mt-2">
                    {t.date}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
