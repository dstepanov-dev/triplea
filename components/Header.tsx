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

  // Lock page scroll and allow Esc while the mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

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
            'relative z-10 rounded-2xl flex items-center justify-between transition-all duration-500',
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

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Hidden while the mobile panel is open: on short landscape viewports the
                panel's own Contact button is already on screen, and keeping both left
                the pill crowding the close (X) control. */}
            <button
              type="button"
              onClick={onContactClick}
              className={[
                'btn-primary !py-2 !px-4 whitespace-nowrap',
                mobileOpen ? 'hidden lg:inline-flex' : 'hidden xs:inline-flex',
              ].join(' ')}
            >
              <span>Contact Us</span>
              <ArrowIcon />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 text-ink"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              <BurgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                key="menu-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setMobileOpen(false)}
                className="lg:hidden fixed inset-0 z-0 bg-base-950/70 backdrop-blur-sm"
                aria-hidden
              />

              <motion.nav
                key="menu-panel"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="lg:hidden relative z-10 mt-2 header-solid rounded-2xl overflow-hidden max-h-[calc(100vh-6.5rem)] overflow-y-auto overscroll-contain"
                /* `dvh` tracks the *visible* viewport, so the panel stays inside the
                   screen when a mobile browser's address bar is expanded (landscape).
                   The `vh` class above is the fallback where `dvh` is unsupported. */
                style={{ maxHeight: 'calc(100dvh - 6.5rem)' }}
                aria-label="Mobile navigation"
              >
                {/* Champagne hairline along the top edge */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metal-champagne/60 to-transparent"
                />

                <div className="flex items-center justify-between px-5 pt-4 pb-3">
                  <span className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
                    Navigation
                  </span>
                  <span className="h-px flex-1 mx-3 bg-white/[0.07]" />
                  <span className="font-display text-[10px] tracking-widest-2 text-ink-dim">
                    {String(NAV_LINKS.length).padStart(2, '0')}
                  </span>
                </div>

                <ul className="px-2.5 pb-2">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.045, duration: 0.3 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="group relative flex items-center gap-3.5 rounded-xl px-3.5 py-3.5 text-ink-muted hover:text-ink hover:bg-white/[0.05] transition-colors"
                      >
                        {/* Accent bar that grows in on press/hover */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-0 w-[2px] rounded-full bg-brand-gradient transition-all duration-300 group-hover:h-7"
                        />
                        <span className="font-display text-[10px] tracking-widest-2 text-ink-dim group-hover:text-champagne w-6 flex-none">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-base font-semibold tracking-wider-2 flex-1">
                          {link.label}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <div className="px-3.5 pb-4 pt-1">
                  <span aria-hidden className="block h-px bg-white/[0.07] mb-4" />
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onContactClick();
                    }}
                    className="btn-primary w-full justify-center"
                  >
                    <span>Contact Us</span>
                    <ArrowIcon />
                  </button>
                </div>
              </motion.nav>
            </>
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

/**
 * Square viewBox so the glyph's optical centre is the button's centre.
 * The outer bars translate onto the middle axis *before* rotating (CSS applies
 * the right-most function first), so the X crosses exactly at 9,9.
 */
function BurgerIcon({ open }: { open: boolean }) {
  const bar = {
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    style: {
      transformOrigin: '9px 9px',
      transformBox: 'view-box' as const,
      transition: 'transform 0.3s ease, opacity 0.2s ease',
    },
  };
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className="block">
      <line
        x1="2" y1="5" x2="16" y2="5" {...bar}
        style={{ ...bar.style, transform: open ? 'rotate(45deg) translateY(4px)' : 'none' }}
      />
      <line
        x1="2" y1="9" x2="16" y2="9" {...bar}
        style={{ ...bar.style, opacity: open ? 0 : 1 }}
      />
      <line
        x1="2" y1="13" x2="16" y2="13" {...bar}
        style={{ ...bar.style, transform: open ? 'rotate(-45deg) translateY(-4px)' : 'none' }}
      />
    </svg>
  );
}
