'use client';

import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import { PARTNERS } from '@/lib/data';

const PARTNER_LOGOS: Record<string, string> = {
  'Ubisoft': '/img/logo-ubisoft.svg',
  'EA Games': '/img/logo-ea.png',
  'Epic Games': '/img/logo-epicgames.png',
  'Zynga': '/img/logo-zynga.png',
  'Devolver Digital': '/img/logo-devolver.png',
};

export default function Partners() {
  return (
    <section id="partners" className="section !py-16 sm:!py-20">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Trusted by"
          title={
            <>
              Production partners across <span className="text-gradient">global studios</span>
            </>
          }
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {PARTNERS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <article className="group relative glass rounded-2xl p-5 sm:p-6 h-full flex flex-col transition-all duration-500 hover:translate-y-[-2px]">
                <div className="h-16 sm:h-18 md:h-20 flex items-center justify-center">
                  <img
                    src={PARTNER_LOGOS[p.name]}
                    alt={`${p.name} logo`}
                    className="max-h-14 sm:max-h-16 md:max-h-[68px] max-w-[160px] sm:max-w-[180px] w-auto h-auto opacity-95 transition-all duration-500 [filter:grayscale(0.25)_brightness(1.15)]"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="mt-4 text-center font-display text-base sm:text-lg font-semibold text-ink tracking-wider-2">
                  {p.name}
                </div>
                <div className="mt-1 text-center text-[10px] uppercase tracking-widest-2 font-display text-champagne">
                  {p.role}
                </div>
                <div className="mt-3 pt-3 border-t border-white/[0.06] text-[13px] sm:text-sm text-ink-muted leading-relaxed text-center">
                  {p.note}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
