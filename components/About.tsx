'use client';

import Reveal from './ui/Reveal';
import AmbientGlows from './ui/AmbientGlows';
import GridOverlay from './ui/GridOverlay';
import SectionHeading from './SectionHeading';

const COMPARE = [
  { f: 'Budget', aaa: 'High (millions USD)', indie: 'Low to medium' },
  { f: 'Team Size', aaa: 'Large, specialized', indie: 'Small, multitasking' },
  { f: 'Production Time', aaa: '2–5+ years', indie: 'Months to 1–2 years' },
  { f: 'Visual Quality', aaa: 'High-end, cinematic', indie: 'Stylized or minimalist' },
  { f: 'Asset Production', aaa: 'Professional, outsource-capable', indie: 'Limited in-house or freelance' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <AmbientGlows variant="soft" />
      <GridOverlay variant="dots" />
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="What is AAA"
          title={
            <>
              High-budget production with{' '}
              <span className="text-gradient">cinematic quality</span> and uncompromised performance
            </>
          }
          description="Triple A game development means immersive gameplay, polished visuals, and robust technical performance — attention to detail, cinematic storytelling, and cutting-edge graphics."
        />

        <div className="mt-10 sm:mt-14 md:mt-16 grid lg:grid-cols-5 gap-5 sm:gap-6">
          <Reveal className="lg:col-span-2">
            <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-7 md:p-8 h-full corner-frame relative">
              <div className="font-display text-xs tracking-widest-2 text-ink-dim uppercase">
                Key features of AAA
              </div>
              <ul className="mt-5 sm:mt-6 space-y-3.5 sm:space-y-4">
                {[
                  'Immersive, story-driven gameplay',
                  'Cinematic storytelling at every beat',
                  'Cutting-edge real-time graphics',
                  'Production-grade engineering & QA',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-1.5 inline-flex h-1.5 w-1.5 flex-none rounded-full bg-brand-gradient" />
                    <span className="text-sm sm:text-base text-ink leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.15}>
            {/* Mobile: stacked cards. md+: traditional table */}
            <div className="glass rounded-2xl sm:rounded-3xl p-1 overflow-hidden">
              {/* MOBILE / SMALL TABLET — stacked card view.
                  AAA and Indie are stacked vertically rather than side by side so
                  the longer values stay readable down to ~360px (Samsung). */}
              <div className="md:hidden rounded-[14px] sm:rounded-[22px] bg-base-900/40 overflow-hidden">
                <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/[0.06]">
                  <span className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
                    AAA vs Indie
                  </span>
                  <span className="chip-metal">Comparison</span>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {COMPARE.map((row, idx) => (
                    <div key={row.f} className="px-4 sm:px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-[10px] tracking-widest-2 text-ink-dim">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-[11px] uppercase tracking-widest-2 text-ink">
                          {row.f}
                        </span>
                        <span aria-hidden className="h-px flex-1 bg-white/[0.07]" />
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="flex items-start gap-3 rounded-xl border border-metal-champagne/20 bg-metal/[0.18] px-3 py-2.5">
                          <span className="font-display text-[9px] uppercase tracking-widest-2 text-champagne mt-0.5 w-9 flex-none">
                            AAA
                          </span>
                          <span className="flex-1 text-[13px] text-ink leading-snug">{row.aaa}</span>
                        </div>
                        <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                          <span className="font-display text-[9px] uppercase tracking-widest-2 text-ink-dim mt-0.5 w-9 flex-none">
                            Indie
                          </span>
                          <span className="flex-1 text-[13px] text-ink-muted leading-snug">{row.indie}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* DESKTOP — table view */}
              <div className="hidden md:block rounded-[22px] bg-base-900/40 overflow-hidden">
                <div className="grid grid-cols-3 px-6 py-4 border-b border-white/5">
                  <div className="font-display text-[10px] tracking-widest-2 uppercase text-ink-dim">Feature</div>
                  <div className="font-display text-[10px] tracking-widest-2 uppercase text-gradient">AAA</div>
                  <div className="font-display text-[10px] tracking-widest-2 uppercase text-ink-dim">Indie</div>
                </div>
                {COMPARE.map((row, idx) => (
                  <div
                    key={row.f}
                    className={`grid grid-cols-3 px-6 py-4 text-sm md:text-[15px] ${
                      idx % 2 === 0 ? 'bg-white/[0.015]' : ''
                    }`}
                  >
                    <div className="text-ink-muted">{row.f}</div>
                    <div className="text-ink font-medium">{row.aaa}</div>
                    <div className="text-ink-dim">{row.indie}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
