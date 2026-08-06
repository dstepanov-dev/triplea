'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import AmbientGlows from './ui/AmbientGlows';
import { PLATFORMS } from '@/lib/data';

const ICONS: Record<string, React.ReactNode> = {
  PC: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="4" width="18" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 20h6M12 16v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  Console: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2" y="7" width="20" height="10" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="12" r="1.2" fill="currentColor" />
      <circle cx="16" cy="12" r="1.2" fill="currentColor" />
      <path d="M7 11v2M6 12h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  Mobile: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 18h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  'AR / VR': (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2" y="8" width="20" height="9" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8" cy="12.5" r="1.5" fill="currentColor" />
      <circle cx="16" cy="12.5" r="1.5" fill="currentColor" />
    </svg>
  ),
};

const TITLE_IMG: Record<string, string> = {
  'Resident Evil 4 Remake': '/img/resident-evil-4-pc.jfif',
  'Cyberpunk 2077': '/img/cyberpunk2077.jfif',
  'Elden Ring': '/img/eldenring.jfif',
  'Horizon Forbidden West': '/img/horizon-forbidden-west.jfif',
  'God of War Ragnarök': '/img/god-of-war-ragnarok.jpg',
  'Gran Turismo 7': '/img/gran-turismo7.jfif',
  'Apex Legends Mobile': '/img/apex-legends-mobile.jpg',
  'Diablo Immortal': '/img/diablo-immortals.webp',
  'Fortnite Mobile': '/img/fortnite-mobile.jfif',
  'Half-Life: Alyx': '/img/half-life-alyx.jpg',
  "Assassin's Creed Nexus VR": '/img/assassins-creed-nexus-vr.avif',
  "Asgard's Wrath 2": '/img/asgards-wrath-2.webp',
};

export default function Platforms() {
  return (
    <section id="platforms" className="section">
      <AmbientGlows variant="soft" />
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="Platforms"
          title={
            <>
              Built for every <span className="text-gradient">screen and surface</span>
            </>
          }
          description="From PC giants to mobile flagships and immersive VR — engineered to platform standards."
        />

        <div className="mt-10 sm:mt-14 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PLATFORMS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className="glass rounded-3xl p-5 sm:p-6 md:p-7 h-full flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-magenta [&>svg]:h-5 [&>svg]:w-5 sm:[&>svg]:h-5.5 sm:[&>svg]:w-5.5">
                    {ICONS[p.name]}
                  </div>
                  <span className="chip-metal">0{i + 1}</span>
                </div>

                <h3 className="mt-4 sm:mt-5 font-display text-lg sm:text-xl font-semibold tracking-wider-2">
                  {p.name}
                </h3>
                <p className="mt-2 sm:mt-3 text-sm text-ink-muted leading-relaxed">
                  {p.description}
                </p>

                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.06]">
                  <div className="font-display text-[10px] uppercase tracking-widest-2 text-champagne">
                    Reference titles
                  </div>
                  <ul className="mt-3 sm:mt-4 space-y-3">
                    {p.titles.map((t) => (
                      <li key={t} className="group flex items-center gap-3">
                        <span className="relative h-16 w-24 sm:h-[72px] sm:w-28 flex-none overflow-hidden rounded-lg border border-white/10 bg-base-800 shadow-glass">
                          {TITLE_IMG[t] && (
                            <img
                              src={TITLE_IMG[t]}
                              alt={t}
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                              loading="lazy"
                              draggable={false}
                            />
                          )}
                          <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-base-900/40 via-transparent to-transparent" />
                        </span>
                        <span className="text-xs sm:text-sm text-ink leading-tight">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
