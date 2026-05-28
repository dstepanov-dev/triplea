'use client';

import { motion } from 'framer-motion';
import AmbientGlows from './ui/AmbientGlows';
import GridOverlay from './ui/GridOverlay';
import Crosshair from './ui/Crosshair';

type HeroProps = {
  onContactClick: () => void;
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero({ onContactClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 md:px-10"
    >
      <AmbientGlows variant="hero" />
      <GridOverlay variant="grid" />

      {/* Decorative crosshairs — hidden on smallest screens to save space */}
      <Crosshair className="hidden xs:block absolute left-4 sm:left-6 top-24 sm:top-32 h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" />
      <Crosshair className="hidden xs:block absolute right-4 sm:right-8 bottom-20 sm:bottom-24 h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" />

      {/* Decorative tech lines */}
      <div aria-hidden className="hidden sm:block absolute left-0 top-1/2 h-px w-24 md:w-40 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div aria-hidden className="hidden sm:block absolute right-0 top-1/3 h-px w-24 md:w-40 bg-gradient-to-l from-transparent via-white/20 to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="container-tight relative z-10 flex flex-col items-center text-center"
      >
        <motion.div variants={item}>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta shadow-[0_0_8px_rgba(229,214,176,0.85)]" />
            AAA Game Development Studio
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="heading-xl mt-5 sm:mt-6 max-w-5xl text-balance"
        >
          We craft{' '}
          <span className="text-gradient">high-end</span>,{' '}
          production-ready{' '}
          <span className="relative inline-block">
            <span className="text-gradient">games</span>
            <span className="absolute -bottom-1 left-0 right-0 h-px bg-brand-gradient/60" />
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 sm:mt-7 max-w-2xl text-sm sm:text-base md:text-lg text-ink-muted leading-relaxed px-2 sm:px-0"
        >
          An AAA game development studio delivering immersive, polished experiences for PC, console, and mobile platforms — built by specialists, shipped on time.
        </motion.p>

        <motion.div variants={item} className="mt-8 sm:mt-10 flex flex-col xs:flex-row gap-3 items-center w-full xs:w-auto">
          <button onClick={onContactClick} className="btn-primary w-full xs:w-auto justify-center">
            <span>Start a Project</span>
            <ArrowIcon />
          </button>
          <a href="#services" className="btn-accent w-full xs:w-auto justify-center">
            Explore Services
          </a>
        </motion.div>

        {/* Stat tiles */}
        <motion.div
          variants={item}
          className="mt-14 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 md:gap-5 w-full max-w-4xl"
        >
          {[
            { k: '10+', v: 'Years in production' },
            { k: '50+', v: 'AAA titles shipped' },
            { k: '3', v: 'Engine specializations' },
            { k: '24/7', v: 'Live ops coverage' },
          ].map((s) => (
            <div key={s.v} className="relative glass rounded-2xl p-3.5 sm:p-4 md:p-5 corner-frame">
              <div className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-gradient">{s.k}</div>
              <div className="mt-1 text-[11px] sm:text-xs md:text-sm text-ink-muted leading-tight">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-ink-dim"
      >
        <span className="text-[10px] font-display tracking-widest-2 uppercase">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
