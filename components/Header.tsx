'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './ui/Logo';
import { NAV_LINKS } from '@/lib/data';

type HeaderProps = {
  onContactClick: () => void;
};

export default function Header({ onContactClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled ? 'py-2' : 'py-3 sm:py-4',
      ].join(' ')}
    >
      <div className="container-tight px-3 sm:px-6 md:px-10">
        <div
          className={[
            'rounded-2xl flex items-center justify-between transition-all duration-500',
            scrolled
              ? 'header-solid px-3 sm:px-4 py-2 sm:py-2.5'
              : 'glass px-3 sm:px-5 py-2.5 sm:py-3',
          ].join(' ')}
        >
          <Logo />

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-2 text-sm font-medium text-ink-muted hover:text-ink transition-colors group"
              >
                {link.label}
                <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onContactClick}
              className="btn-primary !py-2 !px-4 hidden xs:inline-flex"
            >
              <span>Contact Us</span>
              <ArrowIcon />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 text-ink"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              <BurgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden mt-2 header-solid rounded-2xl p-3 flex flex-col"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink rounded-lg hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onContactClick();
                }}
                className="btn-primary mt-2 justify-center xs:hidden"
              >
                Contact Us
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
      <line x1="1" y1="1" x2="17" y2="1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" style={{
        transform: open ? 'rotate(45deg) translate(3px, 3px)' : 'none',
        transformOrigin: 'center',
        transition: 'transform 0.3s ease',
      }} />
      <line x1="1" y1="7" x2="17" y2="7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" style={{
        opacity: open ? 0 : 1,
        transition: 'opacity 0.2s ease',
      }} />
      <line x1="1" y1="13" x2="17" y2="13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" style={{
        transform: open ? 'rotate(-45deg) translate(3px, -3px)' : 'none',
        transformOrigin: 'center',
        transition: 'transform 0.3s ease',
      }} />
    </svg>
  );
}
