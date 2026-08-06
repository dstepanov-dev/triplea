'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import { ENGINES } from '@/lib/data';

const ENGINE_IMG: Record<string, string> = {
  'Unreal Engine': '/img/unreal-engine.webp',
  'Unity': '/img/unity-engine.png',
  'CryEngine': '/img/cryengine.png',
};

export default function Engines() {
  return (
    <section id="engines" className="section">
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="Tech Stack"
          title={
            <>
              Engines we <span className="text-gradient">specialize</span> in
            </>
          }
        />

        <div className="mt-10 sm:mt-14 grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {ENGINES.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.08}>
              <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-7 h-full corner-frame relative flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-brand-gradient shadow-glow" />
                  <span className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
                    Engine {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="mt-5 sm:mt-6 h-20 sm:h-24 flex items-center">
                  <img
                    src={ENGINE_IMG[e.name]}
                    alt={`${e.name} logo`}
                    className="max-h-[72px] sm:max-h-20 w-auto opacity-95 [filter:brightness(1.2)_contrast(0.95)] drop-shadow-[0_2px_14px_rgba(201,184,148,0.22)]"
                    loading="lazy"
                    draggable={false}
                  />
                </div>

                <h3 className="mt-4 sm:mt-5 font-display text-xl sm:text-2xl font-bold text-ink">{e.name}</h3>
                <p className="mt-2 sm:mt-3 text-sm text-ink-muted leading-relaxed flex-1">{e.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
