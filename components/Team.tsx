'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import AmbientGlows from './ui/AmbientGlows';
import { TEAM } from '@/lib/data';

export default function Team() {
  return (
    <section id="team" className="section">
      <AmbientGlows variant="edge" />
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="The Team"
          title={
            <>
              Specialists across the <span className="text-gradient">AAA pipeline</span>
            </>
          }
          description="A senior team built around the craft — art, code, design, and production."
        />

        <div className="mt-10 sm:mt-14 grid xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {TEAM.map((t, i) => (
            <Reveal key={t.role} delay={i * 0.05}>
              <div className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-7 h-full group">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="relative h-11 w-11 sm:h-12 sm:w-12 flex-none rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-brand-gradient opacity-90" />
                    <div className="absolute inset-[1.5px] rounded-[14px] bg-base-900 flex items-center justify-center">
                      <span className="font-display text-sm sm:text-base font-bold text-gradient">
                        {t.role.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-base font-semibold tracking-wider-2 text-ink leading-tight">
                      {t.role}
                    </h3>
                    <span className="text-[10px] uppercase tracking-widest-2 font-display text-ink-dim">
                      Triple A · Specialist
                    </span>
                  </div>
                </div>
                <p className="mt-4 sm:mt-5 text-sm text-ink-muted leading-relaxed">{t.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
