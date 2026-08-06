'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import { GENRES } from '@/lib/data';

export default function Genres() {
  return (
    <section id="genres" className="section">
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="Genres & Industries"
          title={
            <>
              Genres we <span className="text-gradient">build</span> & ship
            </>
          }
        />

        <div className="mt-10 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {GENRES.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.06}>
              <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-7 h-full">
                <h3 className="font-display text-base sm:text-lg font-semibold text-ink tracking-wider-2">
                  {g.name}
                </h3>
                <span className="block mt-2 h-px w-10 bg-brand-gradient" />
                <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5">
                  {g.points.map((pt) => (
                    <li key={pt} className="text-sm text-ink-muted leading-relaxed flex gap-2">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-brand-magenta" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
