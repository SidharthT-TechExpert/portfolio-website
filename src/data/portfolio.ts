import type { EngineeringNote, ProjectItem, SocialLink, StackGroup } from '../types/portfolio';

export const PROFILE = {
  name: 'Sidharth T',
  role: 'Full-Stack Developer',
  heroEyebrow: 'FULL-STACK DEVELOPER · KERALA, INDIA',
  heroHeadline: 'I build reliable web applications.',
  heroDescription:
    'I build practical applications with Node.js, NestJS and modern database technologies.',
  email: 'sidhartht900@gmail.com',
  location: 'Kannur, Kerala, India',
  availability: 'Open to Full-Stack & Backend roles (Remote)',
  portfolioUrl: 'https://sidhartht.online/',
  githubUrl: 'https://github.com/SidharthT-TechExpert',
  linkedinUrl: 'https://www.linkedin.com/in/imsidharth-t/',
  resumeUrl: '/Sidharth-T-Resume.pdf',
  resumeFileName: 'Sidharth_T_Resume.pdf',
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'speak-and-shine',
    number: '01',
    title: 'Speak & Shine',
    statusLabel: 'Live',
    statusTone: 'live',
    tagline: 'AI English fluency lab',
    summary: 'Speaking practice platform with WhatsApp prompts and AI feedback.',
    roleSummary:
      'Lead Architect across 1,299 of 1,503 commits: Express 5 video queue, 12-frame browser extractor, R2 Range magic-byte + SSRF guards, JWT grace revocation, and Docker/Nginx deployment.',
    problemSolved:
      'Replaces manual clip review with automated rubric scoring, browser frame extraction, and scheduled cohort prompts.',
    businessImpact:
      'Automates daily WhatsApp speaking missions, presigned media validation, and Razorpay cohort billing.',
    cardHighlights: [
      '12-frame browser Canvas extraction with SHA-256 hashing before upload',
      'Presigned Cloudflare R2 ingestion validated via 8 KiB Range magic-byte checks',
      'Baileys WhatsApp daily prompts, LiveKit rooms, and Groq Whisper + Llama scoring',
    ],
    allHighlights: [
      'Extracted 12 frames via Canvas in browser with SHA-256 hashing and direct presigned R2 uploads checked via 8 KiB Range reads.',
      'Processed audio via 15-worker videoQueue, single-pass ffmpeg volumedetect, Redis securityCache hits, and Groq Whisper + Llama Vision.',
      'Scheduled daily Baileys WhatsApp cohort prompts, LiveKit video sessions, Socket.io chat, and 18h/24h R2 cleanup crons.',
      'Argon2id auth with 60s concurrent refresh grace, post-60s reuse revocation, 5-role RBAC, and Razorpay HMAC webhooks.',
    ],
    testingNotes: [
      'Vitest suite: 23/23 files (189/189 tests passing, mocked DB/APIs) plus 12/12 daily-reset tests',
      'Vite build compiles 979 modules cleanly; unauthenticated /api/video/proxy SSRF hardening remains on backlog',
    ],
    architectureFlow: [
      { title: 'Browser Capture', detail: '12-frame + RNNoise' },
      { title: 'Express 5 API', detail: 'Range verify + JWT grace' },
      { title: 'Queue + AI', detail: 'Groq · LiveKit · Baileys' },
    ],
    techStack: ['Node.js', 'MongoDB', 'Baileys WhatsApp', 'Groq AI', 'Express 5', 'Redis'],
    screenshot: {
      src: '/projects/speak-shine.webp',
      alt: 'Speak & Shine AI Fluency Lab dark dashboard showing Podcast Near-Disaster mission, audio waveform, dynamic teleprompter, and practice window timer',
      width: 628,
      height: 318,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Speak-Shine-',
    demoUrl: 'https://speak-shine.sidhartht.online/',
    demoLabel: 'Live Demo',
  },
  {
    id: 'electro',
    number: '02',
    title: 'Electro',
    statusLabel: 'Live',
    statusTone: 'live',
    tagline: 'E-commerce storefront & refund engine',
    summary:
      'Electronics e-commerce application with stock reservation and proportional refund handling.',
    roleSummary:
      'Solo engineer across all 360 commits: Express 5 MVC storefront, atomic MongoDB inventory locks, Redis sessions/caches, Razorpay verification, and proportional refunds.',
    problemSolved:
      'Stops checkout overselling during asynchronous online payments and prevents discount math drift on partial returns.',
    businessImpact:
      'Auto-releases unpaid reservations every minute via cron and credits exact proportional wallet refunds with PDF and Excel reporting.',
    cardHighlights: [
      '15-minute atomic stock reservations (variants.$.reserved) with 1-minute cron expiry',
      'Razorpay HMAC-SHA256 payment verification and late-capture auto-refunds',
      'Proportional refund calculation across immutable coupon and delivery splits',
    ],
    allHighlights: [
      'Incremented variants.$.reserved atomically during checkout for 15 minutes, released every minute by node-cron with Socket.io updates.',
      'Verified Razorpay HMAC-SHA256 signatures before decrementing stock and reserved counts (auto-refunding expired captures).',
      'Computed partial refunds proportionally from immutable originalCouponDiscount and deliveryCharge into WalletTransaction records.',
      'Used Redis for 15-minute Buy Now sessions, OTP limits, and catalog caches plus Admin PDFKit/ExcelJS exports.',
    ],
    testingNotes: [
      'ESLint passes with 0 errors and Tailwind user/admin CSS builds compile cleanly',
      'No automated unit suite in repo; concurrency, expiry, and refund math verified in service source',
    ],
    architectureFlow: [
      { title: 'Checkout UI', detail: 'Redis Buy-Now TTL' },
      { title: 'MongoDB + Cron', detail: '15m reserved stock lock' },
      { title: 'Razorpay + Wallet', detail: 'HMAC + refund math' },
    ],
    techStack: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Razorpay', 'Socket.io'],
    screenshot: {
      src: '/projects/electro.webp',
      alt: 'Electro storefront showing navigation bar, electronics hero banner, and quick checkout actions',
      width: 640,
      height: 328,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Electro.V2',
    demoUrl: 'https://electro.sidhartht.online/',
    demoLabel: 'Live Demo',
  },
  {
    id: 'quickbite',
    number: '03',
    title: 'QuickBite',
    statusLabel: 'In development',
    statusTone: 'wip',
    tagline: 'Destination dining pre-booking platform',
    summary: 'Restaurant management platform with multi-role access and slot locking.',
    roleSummary:
      'Authored all 235 post-reset commits covering the 36-model Prisma schema, NestJS tenant guards, booking locks, SVG floor plan, and Next.js 15 portals.',
    problemSolved:
      'Eliminates sold-out signature dishes and long walk-in wait queues by reserving table seating and dish portion quotas prior to arrival.',
    businessImpact:
      'Keeps multi-portal operations, availability rules, and pre-paid bookings coordinated in a single transactional PostgreSQL database.',
    cardHighlights: [
      'Multi-role subdomain portals (Admin, Owner, Outlet) behind TenantScopeGuard',
      'Atomic booking & dish slot locks via PostgreSQL pg_advisory_xact_lock',
      'Dual-admin SVG floor plan review workflow and Menu Studio portion quotas',
    ],
    allHighlights: [
      'Host-based subdomain portals (Next.js 15) with Throttler, JWT, Roles, and TenantScope guards plus Redis jti revocation.',
      'Atomic reservations using pg_advisory_xact_lock per slot, calendar/holiday precedence rules, and HMAC-SHA256 VIP Pass QR generation.',
      'Interactive SVG Floor Plan with dual-admin review, portion Menu Studio, and SSRF-protected geo search.',
      'Active development scope remaining: Billing, Kitchen, Orders, and Users module wiring, standalone portals, live payment gateway checkout, and public domain launch.',
    ],
    testingNotes: [
      '9/9 NestJS Jest suites (57/57 tests, mocked Prisma/Redis) covering advisory locks, IDOR isolation, JWT revocation, and SSRF allowlists',
      'Workspace pnpm typecheck passes across API, web, and mobile packages',
    ],
    architectureFlow: [
      { title: 'Next.js 15 Edge', detail: 'Subdomain portals' },
      { title: 'NestJS 11 API', detail: 'RBAC + TenantScope' },
      { title: 'Postgres + Redis', detail: 'Advisory locks + JTI' },
    ],
    techStack: ['NestJS', 'PostgreSQL', 'Redis', 'Next.js 15', 'Prisma 6'],
    privateRepoNote: 'Private repository',
  },
  {
    id: 'hired-tms',
    number: '04',
    title: 'HireD TMS',
    statusLabel: 'Team Lead',
    statusTone: 'team',
    tagline: 'B2B fleet dispatch & billing monorepo',
    summary:
      'B2B fleet platform integrating two React portals, an Expo mobile application and 15 NestJS modules.',
    roleSummary:
      'Team Lead (347 of 432 non-merge commits across 5 developers): built the 15-module NestJS API, 37 SQL migrations, R2 KYC storage, atomic trip closure, and client delivery.',
    problemSolved:
      'Replaces phone-booked dispatch coordination, manual KYC checks, and disputed month-end payouts.',
    businessImpact:
      'OTP-verified trip completion settles payroll and driver wallets atomically while monthly invoices enforce dual-admin sign-off.',
    allHighlights: [
      'Led 5-developer Buildathon delivery (347 of 432 non-merge commits) across Admin Portal (15 pages), B2B Portal, Expo App, and 174 routes.',
      'Wrapped OTP trip closure, payroll creation, and wallet credits in BEGIN + SELECT ... FOR UPDATE SQL transactions.',
      'Added sanitizeTripForUser stripping margins and closing OTPs from driver responses and driver PII from partner views.',
      'Built proximity dispatch, dual-admin statement approval, Argon2id/rotating refresh JWTs, and R2 KYC checks.',
    ],
    testingNotes: [
      'Backend Jest suite: 41/41 suites (558/558 tests) passing on RBAC, rollback, dual-admin billing, and file validation',
      '57/57 driver-app and 6/6 b2b-portal tests pass; 150/155 admin-portal tests pass (5 stale fixture dates in orders.test.ts)',
    ],
    architectureFlow: [
      { title: '3 Client Apps', detail: 'Admin · B2B · Expo' },
      { title: 'NestJS Monolith', detail: '15 modules · 174 routes' },
      { title: 'Postgres + R2', detail: '37 migrations · KYC' },
    ],
    techStack: ['NestJS', 'PostgreSQL', 'Expo', 'React 19', 'TypeScript'],
    githubUrl: 'https://github.com/Buildathon-HireD-Brototype-2026/BuildMatrix',
  },
  {
    id: 'doga',
    number: '05',
    title: 'Doga',
    statusLabel: 'Live',
    statusTone: 'live',
    tagline: 'Cross-platform GridFS audio player',
    summary: 'Web and Android audio player with GridFS streaming and offline caching.',
    roleSummary:
      'Solo builder across all 110 commits: NestJS 10 byte-range streaming API, MongoDB GridFS pipeline, Nginx/Vercel configs, and Expo React Native client.',
    problemSolved:
      'Combines personal audio/video uploads and playlists into one seekable player with offline file caching.',
    businessImpact:
      'Streams self-hosted audio via HTTP 206 byte ranges and validates offline tracks before playback.',
    allHighlights: [
      'Ingested 50 MB uploads with MIME allowlists, ffprobe duration checks, optional ffmpeg AAC conversion, and GridFS 206/HEAD streaming.',
      'Probed catalog streams with 64-byte Range checks and failed over long mixes (>900s) to official YouTube IFrame / WebView bridges.',
      'Added Helmet, explicit CORS allowlist, ThrottlerGuard, NoSQL/XSS sanitization, plain lyrics, and sleep timer.',
    ],
    testingNotes: [
      'NestJS backend TypeScript check and nest build pass; no automated tests yet and mobile tsc has 3 pre-existing prop errors',
    ],
    complianceNote:
      'Personal technical study exploring HTTP 206 GridFS streaming and hybrid playback failovers; third-party extractors are not intended for commercial redistribution.',
    techStack: ['NestJS 10', 'MongoDB', 'Expo 52', 'GridFS'],
    screenshot: {
      src: '/projects/doka.webp',
      alt: 'Doga cross-platform web player displaying playlist library, uploads, and transport bar',
      width: 640,
      height: 400,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Doka-',
    demoUrl: 'https://doga.sidhartht.online/',
    demoLabel: 'Live Demo',
  },
  {
    id: 'attendance-tracker',
    number: '06',
    title: 'Attendance Tracker',
    tagline: 'Session roster & printable reports',
    summary: 'Trainer session tracker and admin student roster producing shareable HTML reports.',
    roleSummary:
      'Created the original v1 Vite/Firebase build shown here and maintain the repository; teammate Midhlaj vk authored the current v2 Express 5 + MongoDB rewrite via PR #17.',
    problemSolved:
      'Replaces scattered attendance notes with a centrally managed student directory linked to standardized session reports.',
    businessImpact:
      'Lets trainers log sessions quickly while keeping roster updates behind authenticated admin sessions.',
    allHighlights: [
      'Created v1 Vite/Firebase app covering admin, batch management, and session output reports.',
      'Current main branch (by Midhlaj vk) runs Express 5 + Mongoose + connect-mongo 4h sessions with no-store cache headers.',
      'Streams optional Google Meet CSV files via Multer memoryStorage to Cloudinary and renders printable reports at /sessions/:id.',
    ],
    testingNotes: [
      '13/13 JS files on main pass Node v24 syntax checks; no automated test suite and live demo is currently offline',
    ],
    techStack: ['Node.js', 'Express 5', 'MongoDB', 'Cloudinary'],
    screenshot: {
      src: '/projects/attendance.webp',
      alt: 'Attendance Tracker session form and printable output interface',
      width: 640,
      height: 400,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/attendance-trackers',
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'payments',
    letter: 'A',
    area: 'Concurrency & Payments',
    projectRef: 'Electro',
    projectId: 'electro',
    title: 'Two-phase stock locks and proportional refunds.',
    problem:
      'Concurrent checkouts can oversell limited inventory while partial returns can miscalculate stacked coupons and shipping.',
    solution:
      'Hold inventory for 15 minutes during payment initiation, expire abandoned locks automatically, and calculate partial refunds proportionally per order item.',
    details:
      'MongoDB atomic variants.$.reserved locks, one-minute cron expiry, Razorpay HMAC-SHA256 validation and proportional original coupon discount calculations.',
    technologies: ['MongoDB', 'Node-cron', 'Razorpay', 'Wallet Ledger'],
  },
  {
    id: 'media',
    letter: 'B',
    area: 'Media Security',
    projectRef: 'Speak & Shine',
    projectId: 'speak-and-shine',
    title: 'Client frame sampling and magic-byte R2 validation.',
    problem:
      'Running server-side video decoding on every upload wastes worker RAM while trusting Content-Type headers exposes storage to spoofed files.',
    solution:
      'Extract sample frames directly in the browser, verify uploaded file signatures via partial Range reads, and keep refresh rotation concurrent-safe.',
    details:
      '12-frame Canvas extraction, SHA-256 hashes, R2 host allowlisting, 8 KiB Range magic-byte inspection and 60-second JWT refresh grace.',
    technologies: ['Canvas API', 'Cloudflare R2', 'SHA-256', 'JWT Grace'],
  },
  {
    id: 'architecture',
    letter: 'C',
    area: 'Multi-Role & Transactions',
    projectRef: 'QuickBite / HireD TMS',
    projectId: 'quickbite',
    title: 'Tenant isolation and row-locked settlements.',
    problem:
      'Multi-tenant operations risk cross-outlet data leaks while concurrent slot bookings or trip payouts risk double-booking and race conditions.',
    solution:
      'Enforce guard-level tenant scopes, revoke tokens in Redis, and wrap state transitions inside PostgreSQL advisory or row-level locks.',
    details:
      'NestJS TenantScopeGuard, Redis jti revocation, pg_advisory_xact_lock slot bookings and FOR UPDATE SQL trip-closure rollbacks.',
    technologies: ['NestJS', 'PostgreSQL', 'Redis', 'RBAC'],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    label: 'Frontend & Mobile',
    items: [
      { name: 'React', primary: true },
      { name: 'Next.js 15', primary: true },
      { name: 'React Native (Expo)' },
      { name: 'TypeScript', primary: true },
      { name: 'Tailwind CSS' },
      { name: 'TanStack Query' },
      { name: 'Zustand' },
    ],
  },
  {
    label: 'Backend & APIs',
    items: [
      { name: 'Node.js', primary: true },
      { name: 'NestJS', primary: true },
      { name: 'Express 5' },
      { name: 'REST APIs', primary: true },
      { name: 'Socket.io' },
      { name: 'WebSockets' },
      { name: 'Swagger' },
    ],
  },
  {
    label: 'Data & Authentication',
    items: [
      { name: 'PostgreSQL', primary: true },
      { name: 'MongoDB', primary: true },
      { name: 'Redis', primary: true },
      { name: 'Prisma ORM' },
      { name: 'Argon2id' },
      { name: 'JWT Rotation' },
      { name: 'RBAC' },
      { name: 'Google OAuth' },
    ],
  },
  {
    label: 'Payments & Infrastructure',
    items: [
      { name: 'Razorpay' },
      { name: 'Cloudflare R2' },
      { name: 'Groq AI' },
      { name: 'Nodemailer' },
      { name: 'Docker' },
      { name: 'Nginx' },
      { name: 'Vercel' },
      { name: 'Jest' },
      { name: 'Vitest' },
    ],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', username: 'SidharthT-TechExpert', url: 'https://github.com/SidharthT-TechExpert' },
  { name: 'LinkedIn', username: 'imsidharth-t', url: 'https://www.linkedin.com/in/imsidharth-t/' },
  { name: 'YouTube', username: '@ImSidhartht', url: 'https://youtube.com/@ImSidhartht' },
  { name: 'Telegram', username: 'Sidharth_T', url: 'https://t.me/Sidharth_T' },
  { name: 'Instagram', username: 'im_sidhar_th', url: 'https://www.instagram.com/im_sidhar_th/' },
];
