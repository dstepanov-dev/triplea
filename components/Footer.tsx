'use client';

import Logo from './ui/Logo';
import { FOOTER_LINKS, SOCIAL } from '@/lib/data';

/**
 * Inline single-path glyphs drawn with currentColor. The brand SVGs in /public are
 * full-colour marks whose glyph is a white shape on a solid field — any monochrome
 * treatment of those erases the glyph and leaves a blank blob.
 */
const SOCIAL_ICON: Record<string, string> = {
  Facebook:
    'M13.5 21.9v-8.4h2.8l.42-3.26H13.5V8.16c0-.94.26-1.58 1.61-1.58h1.72V3.66c-.3-.04-1.32-.13-2.51-.13-2.48 0-4.18 1.52-4.18 4.3v2.4H7.33v3.27h2.81v8.4h3.36z',
  LinkedIn:
    'M6.94 4.94a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0zM3.13 8.44h3.63V20H3.13V8.44zm5.82 0h3.48v1.58h.05c.48-.91 1.67-1.87 3.44-1.87 3.68 0 4.36 2.42 4.36 5.57V20h-3.63v-5.53c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.13 1.44-2.13 2.93V20H8.95V8.44z',
  Instagram:
    'M12 2h.01c2.72 0 3.06.01 4.12.06 1.07.05 1.8.22 2.43.47.66.25 1.22.6 1.77 1.14.55.55.89 1.11 1.15 1.77.24.64.41 1.36.46 2.43.05 1.07.06 1.41.06 4.13s-.01 3.06-.06 4.13c-.05 1.07-.22 1.79-.46 2.43a4.9 4.9 0 0 1-1.15 1.77c-.55.55-1.11.89-1.77 1.15-.64.24-1.36.41-2.43.46-1.07.05-1.41.06-4.13.06s-3.06-.01-4.13-.06c-1.07-.05-1.79-.22-2.43-.46a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.24-.64-.41-1.36-.46-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.13c.05-1.07.22-1.79.46-2.43.26-.66.6-1.22 1.15-1.77.55-.54 1.11-.89 1.77-1.14.64-.25 1.36-.42 2.43-.47C8.94 2.01 9.28 2 12 2zm0 1.8c-2.67 0-2.99.01-4.05.06-.98.05-1.51.21-1.86.35-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.35-.3.88-.35 1.86-.05 1.06-.06 1.38-.06 4.03s.01 2.97.06 4.03c.05.98.21 1.51.35 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.35.14.88.3 1.86.35 1.06.05 1.38.06 4.05.06s2.99-.01 4.05-.06c.98-.05 1.51-.21 1.86-.35.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.35.3-.88.35-1.86.05-1.06.06-1.38.06-4.03s-.01-2.97-.06-4.03c-.05-.98-.21-1.51-.35-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.35-.14-.88-.3-1.86-.35-1.06-.05-1.38-.06-4.05-.06zM12 6.87a5.13 5.13 0 1 1 0 10.26 5.13 5.13 0 0 1 0-10.26zm0 1.8a3.33 3.33 0 1 0 0 6.66 3.33 3.33 0 0 0 0-6.66zm5.34-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z',
};

type FooterProps = {
  onContactClick: () => void;
};

export default function Footer({ onContactClick }: FooterProps) {
  return (
    <footer className="relative pt-14 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-6 md:px-10 border-t border-white/5">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-metal-champagne/40 to-transparent" />

      <div className="container-tight">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-4 sm:mt-5 text-ink-muted leading-relaxed max-w-md text-sm">
              Triple A Studio is a leading AAA game art studio delivering top-quality 2D & 3D assets, animations, and UI/UX design. We help developers and studios worldwide create visually stunning, technically polished games for PC, console, and mobile.
            </p>
            <button onClick={onContactClick} className="btn-accent mt-5 sm:mt-6">
              Start a Project
            </button>
          </div>

          <div className="lg:col-span-4">
            <div className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
              Sitemap
            </div>
            {/* CSS columns rather than a grid: a wrapping label (e.g. "Game Engines &
                Technologies") must not stretch the row height of its neighbour. */}
            <ul className="mt-4 sm:mt-5 columns-2 gap-x-4 space-y-2.5">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href} className="break-inside-avoid">
                  <a href={l.href} className="text-sm text-ink-muted hover:text-ink transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials are centered on mobile and tablet, left-aligned from xl up */}
          <div className="lg:col-span-3 text-center xl:text-left">
            <div className="font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
              Follow
            </div>
            <ul className="mt-4 sm:mt-5 flex flex-nowrap items-center justify-center xl:justify-start gap-3 sm:gap-3.5">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="group inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/[0.04] border border-white/10 text-ink-muted hover:text-metal-champagne hover:border-metal-champagne/40 hover:bg-metal/20 transition-all duration-300"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                      className="h-[18px] w-[18px] sm:h-5 sm:w-5 transition-transform duration-300 group-hover:scale-110"
                    >
                      <path d={SOCIAL_ICON[s.name]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 sm:mt-5 text-xs text-ink-muted leading-relaxed max-w-xs mx-auto xl:mx-0">
              Follow us across platforms for project drops, behind-the-scenes, and studio updates.
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 pt-5 sm:pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-[11px] sm:text-xs text-ink-dim font-display tracking-wider-2">
            © {new Date().getFullYear()} TRIPLE A STUDIO. All rights reserved.
          </div>
          <div className="text-xs text-ink-dim flex items-center gap-4">
            <a href="/privacy-policy/" className="hover:text-ink-muted transition-colors">Privacy Policy</a>
            <span aria-hidden>·</span>
            <a href="/terms/" className="hover:text-ink-muted transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
