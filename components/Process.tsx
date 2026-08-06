'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import AmbientGlows from './ui/AmbientGlows';
import { CONTACT_ANCHOR, PROCESS } from '@/lib/data';

export default function Process() {
  return (
    <section id="process" className="section">
      <AmbientGlows variant="edge" />
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="Process"
          title={
            <>
              From concept to live operations — a <span className="text-gradient">repeatable</span> AAA pipeline
            </>
          }
        />

        <div className="mt-10 sm:mt-14 md:mt-16 relative">
          {/* Vertical line */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-3 sm:left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-metal-champagne/30 to-transparent md:-translate-x-1/2"
          />

          <div className="space-y-8 sm:space-y-10 md:space-y-16">
            {PROCESS.map((p, i) => {
              const isRight = i % 2 === 1;
              return (
                <Reveal key={p.step} delay={i * 0.06}>
                  <div
                    className={`relative pl-10 sm:pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-8 lg:gap-12 ${
                      isRight ? 'md:[&>div:first-child]:order-2' : ''
                    }`}
                  >
                    {/* Node */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute left-3 sm:left-4 md:left-1/2 top-2 sm:top-3 -translate-x-1/2 h-3 w-3 rounded-full bg-brand-gradient shadow-glow ring-4 ring-base-900"
                    />

                    <div className={`md:px-4 lg:px-6 ${isRight ? 'md:text-left' : 'md:text-right'}`}>
                      <div className="font-display text-[10px] sm:text-xs uppercase tracking-widest-2 text-ink-dim">
                        Step {p.step}
                      </div>
                      <h3 className="heading-md mt-2 sm:mt-3">{p.title}</h3>
                    </div>
                    <div className="md:px-4 lg:px-6 mt-3 md:mt-0">
                      <div className="glass rounded-2xl p-5 sm:p-6 md:p-6 lg:p-7">
                        <p className="text-sm md:text-base text-ink-muted leading-relaxed">
                          {p.description}
                        </p>
                        <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-2.5">
                          <a href={p.href} className="btn-link">
                            <span>{p.cta}</span>
                            <ArrowIcon />
                          </a>
                          <a href={CONTACT_ANCHOR} className="btn-link">
                            <span>Discuss this step</span>
                            <ArrowIcon />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
