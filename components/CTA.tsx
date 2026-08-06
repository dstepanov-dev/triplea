'use client';

import Reveal from './ui/Reveal';
import AmbientGlows from './ui/AmbientGlows';

type CTAProps = {
  onContactClick: () => void;
};

export default function CTA({ onContactClick }: CTAProps) {
  return (
    <section id="contact" className="section">
      <div className="container-tight">
        <Reveal>
          <div className="relative glass-strong rounded-2xl sm:rounded-[2rem] overflow-hidden p-7 sm:p-10 md:p-16 text-center">
            <AmbientGlows variant="soft" />
            <div className="absolute inset-0 bg-tech-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

            <div className="relative">
              <span className="eyebrow justify-center inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta shadow-[0_0_8px_rgba(229,214,176,0.85)]" />
                Ready when you are
              </span>
              <h2 className="heading-lg mt-4 sm:mt-6 max-w-3xl mx-auto">
                Let's build your next{' '}
                <span className="text-gradient">AAA title</span>
              </h2>
              <p className="mt-4 sm:mt-5 max-w-xl mx-auto text-sm sm:text-base text-ink-muted leading-relaxed">
                Tell us about your project. We'll come back with a structured plan and the right specialists for the job.
              </p>
              <button onClick={onContactClick} className="btn-primary mt-7 sm:mt-9">
                <span>Contact Us</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
