import Logo from './ui/Logo';
import AmbientGlows from './ui/AmbientGlows';

export type LegalSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

/** Shared shell for the standalone legal pages (Privacy Policy, Terms). */
export default function LegalPage({ title, intro, updated, sections }: LegalPageProps) {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 py-3 sm:py-4">
        <div className="container-tight px-3 sm:px-6 md:px-10">
          <div className="header-solid rounded-2xl flex items-center justify-between px-3 sm:px-5 py-2.5 sm:py-3">
            <Logo />
            <a href="/" className="btn-ghost !py-2 !px-4 text-xs">
              <BackIcon />
              <span>Back to site</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative section pt-28 sm:pt-36">
        <AmbientGlows variant="edge" />
        <div className="container-tight relative max-w-4xl">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-magenta shadow-[0_0_8px_rgba(229,214,176,0.85)]" />
            Legal
          </span>
          <h1 className="heading-lg mt-4 sm:mt-6">{title}</h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-ink-muted leading-relaxed">{intro}</p>
          <div className="mt-4 font-display text-[10px] uppercase tracking-widest-2 text-ink-dim">
            Last updated: {updated}
          </div>

          <div className="mt-10 sm:mt-14 space-y-4 sm:space-y-5">
            {sections.map((s, i) => (
              <section key={s.heading} className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="font-display text-[10px] tracking-widest-2 text-ink-dim">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden className="h-px w-8 bg-brand-gradient" />
                </div>
                <h2 className="heading-md mt-3 sm:mt-4">{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-3 sm:mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm">
                        <span className="mt-1.5 inline-flex h-1.5 w-1.5 flex-none rounded-full bg-brand-gradient" />
                        <span className="text-ink-muted leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-10 sm:mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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
      </main>
    </>
  );
}

function BackIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
