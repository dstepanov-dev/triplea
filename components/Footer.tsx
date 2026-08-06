'use client';

import Logo from './ui/Logo';
import { FOOTER_LINKS, SOCIAL } from '@/lib/data';

const SOCIAL_ICON: Record<string, string> = {
  'Facebook': '/img/Facebook_icon.svg',
  'LinkedIn': '/img/linkedin-svgrepo-com.svg',
  'Instagram': '/img/Instagram_logo.svg',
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
                    className="group inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/[0.04] border border-white/10 hover:border-metal-champagne/40 hover:bg-metal/20 transition-all duration-300"
                  >
                    {/* These are full-colour brand marks whose glyph is white on a solid
                        shape — flattening them to one colour erases the glyph, so desaturate
                        instead and restore the brand colour on hover. */}
                    <img
                      src={SOCIAL_ICON[s.name]}
                      alt=""
                      className="h-[18px] w-[18px] sm:h-5 sm:w-5 [filter:grayscale(1)_brightness(1.35)_opacity(0.85)] group-hover:[filter:grayscale(0)_brightness(1.05)_opacity(1)] transition-all duration-300"
                      loading="lazy"
                      draggable={false}
                    />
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
            <a href="#" className="hover:text-ink-muted transition-colors">Privacy Policy</a>
            <span aria-hidden>·</span>
            <a href="#" className="hover:text-ink-muted transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
