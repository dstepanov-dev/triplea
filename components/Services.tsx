'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import AmbientGlows from './ui/AmbientGlows';
import { CONTACT_ANCHOR, SERVICES } from '@/lib/data';

export default function Services() {
  return (
    <section id="services" className="section">
      <AmbientGlows variant="edge" />
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              End-to-end <span className="text-gradient">AAA production</span> — built around your pipeline
            </>
          }
          description="From concept to live operations, our specialist teams plug in where you need them most."
        />

        <div className="mt-10 sm:mt-14 md:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <article className="group relative glass rounded-2xl sm:rounded-3xl p-6 sm:p-7 md:p-8 h-full flex flex-col overflow-hidden transition-all duration-500 hover:translate-y-[-2px] hover:shadow-glass-lg">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-px rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(229,214,176,0.22), rgba(201,184,148,0.15), rgba(101,95,84,0.28))',
                    WebkitMask:
                      'linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)',
                    WebkitMaskComposite: 'xor',
                    maskComposite: 'exclude',
                    padding: '1px',
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-32 -right-20 h-64 w-64 rounded-full bg-brand-purple/12 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                />

                <div className="flex items-center justify-between">
                  <span className="font-display text-[10px] sm:text-xs tracking-widest-2 uppercase text-ink-dim">
                    0{i + 1} / Service
                  </span>
                  <span className="h-px w-10 sm:w-12 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>

                <h3 className="heading-md mt-4 sm:mt-6">{s.title}</h3>
                <p className="mt-3 sm:mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">{s.description}</p>

                <ul className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3 flex-1">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-1 inline-flex h-3.5 w-3.5 flex-none items-center justify-center rounded-sm border border-brand-purple/40 text-brand-purple">
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden>
                          <path d="M1 4l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="text-ink-muted">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 sm:mt-7 pt-5 border-t border-white/[0.06] flex flex-wrap items-center gap-2.5">
                  <a href={s.href} className="btn-link">
                    <span>{s.cta}</span>
                    <ArrowIcon />
                  </a>
                  <a href={CONTACT_ANCHOR} className="btn-link">
                    <span>Get a quote</span>
                    <ArrowIcon />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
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
