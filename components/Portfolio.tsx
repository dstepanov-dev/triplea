'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import AmbientGlows from './ui/AmbientGlows';
import { PORTFOLIO } from '@/lib/data';

// Each fictional project is mapped to a real, genre-accurate game image.
//   - Cyber Battle Arena   → Cyber Arena (Steam app 733230)      — cyberpunk arena
//   - Galaxy Raiders VR    → Galactic Rangers VR (Steam 1151680) — VR space combat
//   - Kingdom Clash Online → Kingdom Clash (Azur Games)          — real strategy mobile game
//   - Mech Arena Tactics   → Mech Arena (Plarium, Steam 1809860) — real mech combat game
//   - Puzzle Legends       → Tetris Effect (Steam 1003590)       — premium puzzle game
const PROJECT_IMG: Record<string, string> = {
  'Cyber Battle Arena': '/img/projects/cyber-arena.jpg',
  'Galaxy Raiders VR': '/img/projects/galactic-rangers-vr.jpg',
  'Kingdom Clash Online': '/img/projects/kingdom-clash.jpg',
  'Mech Arena Tactics': '/img/projects/mech-arena.jpg',
  'Puzzle Legends': '/img/projects/tetris-effect.jpg',
};

const PROJECT_META: Record<string, string> = {
  'Cyber Battle Arena': 'Cyberpunk · FPS',
  'Galaxy Raiders VR': 'Sci-Fi · VR',
  'Kingdom Clash Online': 'Fantasy · Strategy',
  'Mech Arena Tactics': 'Action · Tactics',
  'Puzzle Legends': 'Casual · Puzzle',
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <AmbientGlows variant="soft" />
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              Selected <span className="text-gradient">projects</span> & production work
            </>
          }
          description="A glimpse at recent productions across genres, engines, and platforms."
        />

        <div className="mt-10 sm:mt-14 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {PORTFOLIO.map((p, i) => {
            const src = PROJECT_IMG[p.title];
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <article className="group relative glass rounded-3xl overflow-hidden h-full flex flex-col transition-all duration-500 hover:translate-y-[-2px]">
                  {/* Visual */}
                  <div className="relative aspect-[16/10] sm:aspect-[16/11] overflow-hidden">
                    {src && (
                      <img
                        src={src}
                        alt={p.title}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                        loading="lazy"
                        draggable={false}
                      />
                    )}
                    {/* Sophisticated multi-layer overlay */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-base-900/25 via-base-900/30 to-base-900/85" />
                    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-metal/30 via-transparent to-metal-champagne/8 mix-blend-overlay" />
                    <div aria-hidden className="pointer-events-none absolute inset-0 bg-tech-grid opacity-12 mix-blend-overlay" />

                    {/* Corner frame */}
                    <span className="absolute top-3 left-3 h-3.5 w-3.5 border-l border-t border-metal-champagne/50" />
                    <span className="absolute top-3 right-3 h-3.5 w-3.5 border-r border-t border-metal-champagne/50" />
                    <span className="absolute bottom-3 left-3 h-3.5 w-3.5 border-l border-b border-metal-champagne/50" />
                    <span className="absolute bottom-3 right-3 h-3.5 w-3.5 border-r border-b border-metal-champagne/50" />

                    {/* Meta chip */}
                    <div className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2">
                      <span className="chip-metal !text-[9px] backdrop-blur-md">
                        {PROJECT_META[p.title]}
                      </span>
                    </div>

                    {/* Bottom callout — project initials */}
                    <div className="absolute bottom-3 right-3 font-display text-[10px] tracking-widest-2 uppercase text-champagne">
                      0{i + 1}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col">
                    <div className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
                      Project / 0{i + 1}
                    </div>
                    <h3 className="mt-1.5 sm:mt-2 font-display text-lg sm:text-xl font-semibold text-ink leading-tight">
                      {p.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-[10px] uppercase tracking-wider-2 font-display text-ink-muted rounded-full bg-white/5 border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
