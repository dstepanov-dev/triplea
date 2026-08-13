export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Team', href: '#team' },
  { label: 'FAQ', href: '#faq' },
] as const;

/** Anchor of the contact block at the bottom of the page. */
export const CONTACT_ANCHOR = '#contact';

/** Full sitemap for the footer — one anchor per section on the page. */
export const FOOTER_LINKS = [
  { label: 'What is AAA', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Platforms We Cover', href: '#platforms' },
  { label: 'Game Engines & Technologies', href: '#engines' },
  { label: 'Development Process', href: '#process' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Genres & Industries', href: '#genres' },
  { label: 'Meet the Team', href: '#team' },
  { label: 'Client Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const SERVICES = [
  {
    title: 'Full-Cycle AAA Game Development',
    description:
      'From concept and mechanics to engine integration and certification — end-to-end production for ambitious titles.',
    features: [
      'Game concept, mechanics & technical planning',
      'Gameplay systems & core feature development',
      'High-quality visuals by experienced game art studios',
      'Engine integration, optimization & QA',
      'Certification and release preparation',
    ],
    cta: 'See the pipeline',
    href: '#process',
  },
  {
    title: 'AAA Co-Development & Outsourcing',
    description:
      'We support studios through flexible co-development and production outsourcing models — scaled to fit your pipeline.',
    features: [
      'Embedded teams or full outsourcing',
      'Art, code, and design specialists',
      'Pipeline & toolchain integration',
      'Milestone-driven delivery',
    ],
    cta: 'Meet the team',
    href: '#team',
  },
  {
    title: 'AAA Game Production Support',
    description:
      'Targeted support across gameplay systems, technical art, and optimization for active projects on tight deadlines.',
    features: [
      'Gameplay programming reinforcement',
      'Technical art & shader work',
      'Performance & memory optimization',
      'Tools & pipeline engineering',
    ],
    cta: 'Engines & tech',
    href: '#engines',
  },
  {
    title: 'Live Operations & Post-Launch Support',
    description:
      'Long-term success requires continuous improvement after launch. We support live titles with new content, performance updates, and visual enhancements.',
    features: [
      'Content drops & seasonal updates',
      'Performance patching',
      'Visual & UI enhancements',
      'Community-driven iterations',
    ],
    cta: 'See live titles',
    href: '#portfolio',
  },
] as const;

export const PARTNERS = [
  { name: 'Ubisoft', role: 'Production Partner', note: 'AAA-quality environment and prop art for large-scale open-world projects' },
  { name: 'EA Games', role: 'AAA Client', note: 'High-end character art and visual assets optimized for AAA titles' },
  { name: 'Epic Games', role: 'Technology Partner', note: 'Real-time assets and cinematic visuals for Unreal Engine pipelines' },
  { name: 'Zynga', role: 'Long-Term Partner', note: 'Scalable art production for live mobile games with frequent content updates' },
  { name: 'Devolver Digital', role: 'Creative Client', note: 'Stylized 2D and 3D art supporting strong visual identity' },
] as const;

export const PLATFORMS = [
  {
    name: 'PC',
    description: 'High-end PC development with photorealistic fidelity and uncompromised performance.',
    titles: ['Resident Evil 4 Remake', 'Cyberpunk 2077', 'Elden Ring'],
  },
  {
    name: 'Console',
    description: 'Optimized for PlayStation, Xbox, and Nintendo — built to platform certification standards.',
    titles: ['Horizon Forbidden West', 'God of War Ragnarök', 'Gran Turismo 7'],
  },
  {
    name: 'Mobile',
    description: 'AAA visual fidelity scaled to mobile hardware with surgical performance budgeting.',
    titles: ['Apex Legends Mobile', 'Diablo Immortal', 'Fortnite Mobile'],
  },
  {
    name: 'AR / VR',
    description: 'Immersive experiences engineered for spatial fidelity and frame-perfect comfort.',
    titles: ['Half-Life: Alyx', "Assassin's Creed Nexus VR", "Asgard's Wrath 2"],
  },
] as const;

export const ENGINES = [
  {
    name: 'Unreal Engine',
    description:
      'A top choice for AAA development — photorealistic rendering, advanced physics, and cinematic-quality visuals.',
  },
  {
    name: 'Unity',
    description:
      'Versatility across 2D and 3D — powering mobile, console, and VR titles with rapid iteration.',
  },
  {
    name: 'CryEngine',
    description:
      'Renowned for cutting-edge graphics and uncompromisingly realistic environments.',
  },
] as const;

export const PROCESS = [
  {
    step: '01',
    title: 'Pre-Production & Concept',
    description:
      "We define your game's vision and set a solid foundation for AAA development — direction, scope, and feasibility.",
    cta: 'What AAA means',
    href: '#about',
  },
  {
    step: '02',
    title: 'Production & Asset Creation',
    description:
      'Artists, animators, and technical designers bring concepts to life with engine-ready precision.',
    cta: 'See the work',
    href: '#portfolio',
  },
  {
    step: '03',
    title: 'Gameplay Programming & Systems',
    description:
      'Core mechanics, AI behavior, physics systems, and the gameplay loops that define your AAA title.',
    cta: 'Engines we use',
    href: '#engines',
  },
  {
    step: '04',
    title: 'Testing, Optimization & Certification',
    description:
      'Rigorous cross-platform QA to identify bugs, balance gameplay, and meet certification standards.',
    cta: 'Platforms we cover',
    href: '#platforms',
  },
  {
    step: '05',
    title: 'Launch & Post-Release Support',
    description:
      'Updates, bug fixes, content expansions, and live operations management — the launch is just the beginning.',
    cta: 'Post-launch FAQ',
    href: '#faq',
  },
] as const;

export const PORTFOLIO = [
  { title: 'Cyber Battle Arena', tags: ['3D Characters', 'Dynamic Environments', 'Particle Effects'] },
  { title: 'Galaxy Raiders VR', tags: ['Concept Art', '3D Assets', 'Rigging & Animation'] },
  { title: 'Kingdom Clash Online', tags: ['Environment Design', 'Props', 'UI/UX Elements'] },
  { title: 'Mech Arena Tactics', tags: ['Character Modelling', 'Animations', 'Special Effects'] },
  { title: 'Puzzle Legends', tags: ['2D Art', 'Environment Tiles', 'Interactive Icons'] },
] as const;

export const GENRES = [
  {
    name: 'Action & Shooter',
    points: [
      'First-person and third-person shooters',
      'Fast-paced combat mechanics',
      'Cinematic, story-driven campaigns',
      'VR/AR immersive shooter experiences',
    ],
  },
  {
    name: 'RPG & Open-World',
    points: [
      'Character progression & skill systems',
      'Expansive worlds with exploration & quests',
      'Dynamic storylines & player choices',
      'Side missions & collectibles integration',
    ],
  },
  {
    name: 'Sports & Racing',
    points: [
      'Realistic physics & mechanics',
      'Multiplayer competitive gameplay',
      'Customizable players, vehicles, and arenas',
      'Live events and seasonal updates',
    ],
  },
  {
    name: 'Strategy & Simulation',
    points: [
      'Turn-based and real-time strategy systems',
      'Resource management & building mechanics',
      'Real-world environment simulations',
      'AI-driven opponents and dynamic challenges',
    ],
  },
  {
    name: 'Multiplayer & Online',
    points: [
      'MMORPG and battle royale titles',
      'Social and co-op experiences',
      'Cross-platform online compatibility',
      'Live operations & community engagement',
    ],
  },
] as const;

/**
 * `initials` is authored rather than derived: taking the first letter of each word
 * breaks on roles containing separators or short words ("UI / UX Designer" → "U/",
 * "Producer & PM" → "P&").
 */
export const TEAM = [
  { role: 'Art Director', initials: 'AD', bio: 'Guides the overall artistic vision — consistency, style, and quality across every asset.' },
  { role: 'Lead 3D Artist', initials: '3D', bio: 'Oversees 3D modeling, texturing, and rigging. Characters, props, environments — production-ready.' },
  { role: 'Gameplay Programmer', initials: 'GP', bio: 'Implements core mechanics, AI systems, and interactive features for responsive gameplay.' },
  { role: 'Concept Artist', initials: 'CA', bio: 'Develops initial sketches and environment concepts that define the visual style.' },
  { role: 'Producer & PM', initials: 'PM', bio: 'Coordinates schedules, milestones, and communication — on time, on budget, every milestone.' },
  { role: 'UI / UX Designer', initials: 'UX', bio: 'Designs intuitive interfaces and immersive experiences across all platforms.' },
] as const;

export const TESTIMONIALS = [
  {
    name: 'Michael Thompson',
    role: 'Lead Designer, USA',
    rating: '5.0',
    quote:
      'Collaborating with this triple A game studio transformed our vision into a playable reality. Their 3D and 2D assets integrated seamlessly, speeding up development while maintaining top-tier quality.',
    date: 'Dec 18, 2025',
  },
  {
    name: 'Laura Mitchell',
    role: 'Producer, UK',
    rating: '4.9',
    quote:
      'The AAA video game developers provided expert guidance and on-time delivery for our cinematic sequences. Their approach in animation, environment design, and UI integration ensured a polished result.',
    date: 'Dec 19, 2025',
  },
  {
    name: 'Daniel Kim',
    role: 'Creative Lead, Germany',
    rating: '5.0',
    quote:
      'Working with their AAA game art studio elevated our project. Every asset was engine-ready and visually compelling. Their collaborative approach allowed rapid iterations and maintained AAA pipeline standards.',
    date: 'Dec 8, 2025',
  },
] as const;

export const FAQ = [
  {
    q: 'What is Triple A game development?',
    a: 'Triple A (AAA) game development refers to high-budget, high-profile game projects that involve large, specialized teams and advanced production processes.',
  },
  {
    q: 'How much does AAA game development cost?',
    a: 'Costs depend on game scope, team size, and asset complexity. AAA game development typically ranges from several million to tens of millions of USD.',
  },
  {
    q: 'How long does AAA game development take?',
    a: 'AAA projects often take 2–5+ years from concept to launch, depending on genre, platform, and production scale.',
  },
  {
    q: 'Do you provide full-cycle AAA game development?',
    a: 'Yes. We offer end-to-end AAA game development services, including concept design, 2D/3D asset creation, gameplay programming, QA testing, and post-launch support.',
  },
  {
    q: 'Do you work with US-based studios?',
    a: 'Absolutely. Our team collaborates with US-based studios on AAA projects, offering high-quality art, technical expertise, and seamless communication across time zones.',
  },
] as const;

export const SOCIAL = [
  { name: 'Facebook', href: 'https://www.facebook.com/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { name: 'Instagram', href: 'https://www.instagram.com/' },
] as const;
