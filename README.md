# Triple A Game Studio — Premium Landing

A modern, minimalist, premium landing page rebuild of **triplea-studio.com**.

## Stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS 3.4** with custom design tokens (brand palette, glassmorphism utilities, gaming-infused decorations)
- **Framer Motion** for snappy scroll reveals & modal transitions
- **Google Fonts**: Orbitron (display/headings) + Inter (body)
- **TypeScript** end-to-end

## Static Export

Configured for `output: 'export'` — pure HTML/CSS/JS in the `out/` folder, deployable to any Apache/Nginx shared host. No Node runtime required.

```bash
npm install
npm run build         # produces ./out
```

Upload the contents of `out/` to the web root of your shared hosting.

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Structure

```
app/
  layout.tsx          # Root layout + Google Fonts
  page.tsx            # Single-page composition
  globals.css         # Tailwind + design system
components/
  Header.tsx          # Sticky glassmorphic nav + mobile menu
  Hero.tsx            # High-impact hero with ambient glows
  About.tsx           # What is AAA + comparison table
  Services.tsx        # 4 service pillars
  Partners.tsx        # Production partners grid
  Platforms.tsx       # PC / Console / Mobile / AR-VR
  Engines.tsx         # Unreal / Unity / CryEngine
  Process.tsx         # 5-step alternating timeline
  Portfolio.tsx       # Project gallery
  Genres.tsx          # Genre coverage
  Team.tsx            # Role-based team cards
  Testimonials.tsx    # Client reviews
  FAQ.tsx             # Accordion
  CTA.tsx             # Final call-to-action
  Footer.tsx          # Sitemap + social
  ContactModal.tsx    # Glassmorphic modal w/ simulated submit
  SectionHeading.tsx  # Shared eyebrow + title pattern
  ui/
    Logo.tsx
    Reveal.tsx        # Framer Motion in-view reveal
    AmbientGlows.tsx  # Radial brand-gradient glows
    GridOverlay.tsx   # Tech grid / dots overlays
    Crosshair.tsx     # Decorative crosshair
lib/
  data.ts             # All copy/data extracted from triplea-studio.com
next.config.js        # output: 'export'
tailwind.config.ts
```

## Design System

- **Background**: mid-tone slate/navy (`#10131F` / `#161A2B`) — sophisticated, not pure black.
- **Brand gradient**: `#4D7FFF → #8B5BFF → #FF4D9D` (electric blue → purple → magenta).
- **Glassmorphism**: `backdrop-blur(18–24px)` + low-opacity gradient backgrounds + subtle inset highlight + soft shadow.
- **Gaming details**: thin tech lines, micro-dot grids, ambient blurred gradient spheres, corner crosshairs/frames.
- **Typography**: Orbitron (futuristic display) + Inter (body).
