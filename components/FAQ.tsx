'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from './ui/Reveal';
import SectionHeading from './SectionHeading';
import { FAQ as FAQ_ITEMS } from '@/lib/data';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container-tight relative">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions about <span className="text-gradient">AAA development</span>
            </>
          }
        />

        <div className="mt-10 sm:mt-14 max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.05}>
                <div className={`glass rounded-2xl overflow-hidden transition-all ${isOpen ? 'border-gradient' : ''}`}>
                  <button
                    type="button"
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm sm:text-base md:text-lg font-semibold text-ink leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`h-6 w-6 sm:h-7 sm:w-7 rounded-full flex items-center justify-center flex-none transition-all ${
                        isOpen ? 'bg-brand-gradient text-base-900 rotate-45' : 'bg-white/5 border border-white/10 text-ink-muted'
                      }`}
                      aria-hidden
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-ink-muted leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
