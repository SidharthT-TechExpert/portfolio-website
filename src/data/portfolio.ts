import type {
  EngineeringCaseStudy,
  PortfolioIconName,
  ProjectItem,
  SkillCategory,
  SocialLink,
  WorkflowStep,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Sidharth T',
  role: 'Full-Stack Developer',
  subRole: 'MERN Stack | Node.js | NestJS | TypeScript',
  focusLine: 'Backend engineering and API architecture focus',
  headlineRoles: [
    'Full-Stack Developer',
    'MERN Stack & NestJS Developer',
    'Backend & API Developer',
  ],
  heroPlainSummary:
    'I build web applications that help businesses manage operations, automate workflows, process online payments, and run reliable backend systems.',
  heroBio:
    'Project-driven developer building practical React interfaces, Node.js & NestJS backends, and PostgreSQL/MongoDB/Redis architectures.',
  email: 'sidhartht900@gmail.com',
  phone: '+91 8848096746',
  location: 'Kannur, Kerala, India',
  availability: 'Open to Remote Opportunities',
  portfolioUrl: 'https://sidhartht.online/',
  githubUrl: 'https://github.com/SidharthT-TechExpert',
  linkedinUrl: 'https://www.linkedin.com/in/imsidharth-t/',
  resumeUrl: '/Sidharth-T-Resume.pdf',
  resumeFileName: 'Sidharth_T_Resume.pdf',
};

export const FLAGSHIP_PROJECT: ProjectItem = {
  id: 'quickbite',
  title: 'QuickBite',
  badge: 'FLAGSHIP · IN DEVELOPMENT',
  badgeClasses: 'bg-indigo-500/15 border-indigo-400/30 text-indigo-300',
  accentClass: 'card-accent-blue',
  statusLabel: 'IN DEVELOPMENT',
  statusColor: 'text-amber-300',
  tagline: 'Destination Dining & Pre-Booking Platform',
  taglineColor: 'text-indigo-300',
  plainSummary:
    'A multi-portal restaurant pre-booking platform that lets diners reserve arrival slots, tables, and limited daily dishes before traveling, paired with Admin, Owner, and Outlet portals.',
  description:
    'Turborepo/pnpm monorepo with Next.js 15 portals and a NestJS 11 API backed by a 36-model PostgreSQL/Prisma schema, Redis token revocation, advisory-locked slot reservations, interactive SVG floor plans, and 4-doc partner KYC.',
  roleSummary:
    'Authored 100% of the 235 post-reset monorepo commits, designing the 36-model Prisma schema, NestJS RBAC/tenant security layer, advisory-locked booking transactions, interactive SVG floor-plan and calendar engines, and Next.js portals.',
  problemSolved:
    'Eliminated sold-out signature dishes and long walk-in wait queues at high-demand destination restaurants by locking table capacity and dish portion quotas ahead of arrival.',
  businessImpact:
    'Keeps outlet availability rules, dual-admin verified floor plans, menu portion quotas, and pre-paid booking slots consistent inside one multi-tenant PostgreSQL database.',
  testingNotes: [
    'NestJS Jest security suites: 9/9 suites (57/57 tests passing) covering pg_advisory_xact_lock booking concurrency, JWT revocation, IDOR/cross-outlet guards, SSRF allowlists, and 2-admin floor-plan review (mocked Prisma/Redis)',
    'Workspace checks: pnpm typecheck passes across @quickbite/api, @quickbite/web, and @quickbite/mobile; Next.js lint passes with 0 errors',
  ],
  architectureFlow: [
    { title: 'Next.js 15 Edge', detail: 'Subdomain Portals', toneClass: 'text-cyan-300' },
    { title: 'NestJS 11 API', detail: 'RBAC + Tenant Guards', toneClass: 'text-indigo-300' },
    { title: 'Postgres + Redis', detail: 'Advisory Locks + JTI', toneClass: 'text-emerald-300' },
  ],
  features: [
    'Global Throttler, JWT, Roles & TenantScope guards with Redis jti revocation & brute-force lockouts',
    'Atomic booking transactions via PostgreSQL pg_advisory_xact_lock & HMAC-SHA256 Digital VIP Pass QR',
    'Interactive SVG Floor Plan (2-admin review), Portion Menu Studio, Availability Calendar & R2 KYC Vault',
  ],
  allHighlights: [
    'Implemented: Host-based subdomain rewrites and global NestJS guard stack (ThrottlerGuard -> JwtAuthGuard -> RolesGuard -> TenantScopeGuard) with Redis token revocation across 36 Prisma models.',
    'Implemented: Atomic booking flow acquiring PostgreSQL pg_advisory_xact_lock per outlet slot, enforcing override/holiday availability precedence, cut-off times, and HMAC-SHA256 VIP Pass QR generation.',
    'Implemented: Interactive SVG Floor Plan with dual-admin publish verification, Quarter/Half/Full menu portion studio, Availability Calendar engine, SSRF-protected geo lookups, and in-portal Outlet Kitchen Queue transitions.',
    'In active development: Wiring standalone /billing and /kitchen routes, completing stubbed NestJS modules, live external payment gateway widget integration, and production domain launch.',
  ],
  bulletColor: 'text-indigo-400',
  techStack: ['Next.js 15', 'React 19', 'TypeScript', 'NestJS 11', 'PostgreSQL', 'Prisma 6', 'Redis'],
  privateRepoNote: 'Private Repository',
  delay: 0,
};

export const QUICKBITE_TIERS: { icon: PortfolioIconName; title: string; subtitle: string; highlight: boolean }[] = [
  { icon: 'shield', title: '1. Guard Stack', subtitle: 'JWT, Roles & Scope', highlight: false },
  { icon: 'bolt', title: '2. Booking Locks', subtitle: 'Advisory Xact Lock', highlight: true },
  { icon: 'building', title: '3. Outlet Portals', subtitle: 'Floor Plan & Menus', highlight: false },
  { icon: 'utensils', title: '4. Queue & VIP', subtitle: 'In-Portal KDS + QR', highlight: false },
];

export const QUICKBITE_IMPLEMENTED = [
  'Throttler, JWT, Roles & TenantScope guards with Redis jti revocation',
  'PostgreSQL pg_advisory_xact_lock slot bookings + HMAC-SHA256 VIP Pass QR',
  'Interactive SVG Floor Plan (2-admin review), Menu Studio & Calendar rules',
];

export const QUICKBITE_IN_PROGRESS = [
  'Completing empty Billing/Kitchen/Orders/Users module stubs & standalone portals',
  'Live payment gateway widget integration & production domain deployment',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hired-tms',
    title: 'HireD TMS (BuildMatrix)',
    badge: 'Team Lead · 5-Dev Buildathon',
    badgeClasses: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300',
    accentClass: 'card-accent-indigo',
    statusLabel: 'TEAM PROJECT',
    statusColor: 'text-indigo-300',
    isLivePulse: false,
    tagline: 'B2B Fleet Dispatch & Billing Platform',
    taglineColor: 'text-indigo-400',
    plainSummary:
      'A B2B transportation management system connecting corporate shippers, operations admins, and drivers across two React web portals and an Expo mobile app.',
    description:
      'Five-member Buildathon monorepo (4 apps, 15 NestJS modules, 174 endpoints, 37 PostgreSQL migrations) uniting order dispatch, OTP-verified trip closure, wallet payroll, and dual-admin monthly billing.',
    roleSummary:
      'As Team Lead and Full-Stack Architect (347 of 432 non-merge commits), I built the 15-module NestJS API, 37 PostgreSQL migrations, dual-mode Argon2id/JWT auth, Cloudflare R2 presigned uploads, and atomic trip-closure transactions while leading delivery across all three client apps.',
    problemSolved:
      'Eliminated manual coordination gaps across phone-booked B2B transport orders, driver KYC checks, opaque trip expense settlement, and error-prone month-end invoicing.',
    businessImpact:
      'Enforced an auditable workflow where OTP-verified trip completion atomically settles payroll and driver wallets while corporate statements require two distinct admins before invoicing.',
    testingNotes: [
      'Backend Jest suite: 41/41 suites (558/558 tests) passing for RBAC guards, atomic FOR UPDATE rollback, dual-admin verification, and magic-byte file checks',
      'Frontend checks: 57/57 driver-app tests, 6/6 b2b-portal test scripts, and 150/155 admin-portal tests (5 fixture-date failures in orders.test.ts); all builds and oxlint checks pass with 0 errors',
    ],
    architectureFlow: [
      { title: '3 Client Apps', detail: 'Admin · B2B · Expo', toneClass: 'text-cyan-300' },
      { title: 'NestJS API', detail: '15 Modules · 174 Routes', toneClass: 'text-indigo-300' },
      { title: 'Postgres + R2', detail: '37 Migrations · KYC', toneClass: 'text-emerald-300' },
    ],
    features: [
      'Proximity dispatch, OTP-gated trip closure & atomic FOR UPDATE wallet/payroll settlement',
      'Dual-admin statement sign-off, GST invoicing & magic-byte R2 presigned KYC uploads',
      'Argon2id hashing, SHA-256 rotating refresh tokens (HttpOnly cookies + Expo SecureStore) & 3-role RBAC',
    ],
    allHighlights: [
      'Authored 347 of 432 non-merge commits across the 5-member team, leading API contracts and delivery for the Admin Portal (15 pages), B2B Portal, and Expo Driver App.',
      'Engineered an atomic PostgreSQL transaction with row-level FOR UPDATE locking so OTP-verified trip closure, payroll creation, and driver wallet credits commit or roll back together.',
      'Implemented financial payload sanitization (sanitizeTripForUser) hiding gross margins and closing OTPs from driver responses and driver PII from corporate partners.',
      'Built dual-admin monthly statement approval (blocking self-verification) with offline UTR receipt uploads, plus magic-byte validated R2 presigned KYC document flows.',
    ],
    bulletColor: 'text-indigo-400',
    techStack: ['TypeScript', 'NestJS', 'PostgreSQL', 'React 19', 'Expo', 'Tailwind CSS', 'Cloudflare R2'],
    githubUrl: 'https://github.com/Buildathon-HireD-Brototype-2026/BuildMatrix',
    githubLabel: 'GitHub Repo',
    delay: 60,
  },
  {
    id: 'speak-and-shine',
    title: 'Speak & Shine',
    badge: 'AI Speaking Platform',
    badgeClasses: 'bg-purple-500/10 border-purple-500/25 text-purple-300',
    accentClass: 'card-accent-purple',
    statusLabel: 'LIVE',
    statusColor: 'text-emerald-400',
    isLivePulse: true,
    tagline: 'Baileys WhatsApp & Groq AI Fluency Lab',
    taglineColor: 'text-purple-400',
    plainSummary:
      'A daily English speaking platform with automated Baileys WhatsApp group prompts, browser frame extraction, LiveKit trainer sessions, and Groq AI speech feedback.',
    description:
      'Lead-architected AI fluency lab (1,299 of 1,503 commits) combining Express 5 async video queues, Groq Whisper/Llama Vision analysis, LiveKit video rooms, Baileys WhatsApp automation, Razorpay billing, and MCP/OpenAPI 3.1 tooling.',
    roleSummary:
      'As Lead Full-Stack Architect (1,299 of 1,503 commits across 6 contributors), I built the Express 5 API, async videoQueue pipeline, 12-frame Canvas extractor, 60s JWT refresh-grace & reuse revocation, Cloudflare R2 presigned/Range verification, Razorpay webhooks, Baileys WhatsApp scheduler, and Docker/Nginx deployment.',
    problemSolved:
      'Replaced manual trainer review of daily student speaking clips with an automated AI scoring pipeline, browser-side frame extraction, and WhatsApp group reminders.',
    businessImpact:
      'Automates daily IST prompt publishing, multi-category rubric scoring, streak freeze shields, Razorpay wallet billing, and WhatsApp group posters across cohorts.',
    testingNotes: [
      'Vitest suite: 23/23 files (189/189 tests passing) covering speech scoring rubrics, atomic streak milestones, payment HMAC logic, and 60s JWT refresh-grace/reuse revocation (mocked Mongoose/APIs)',
      'Daily-reset standalone tests: 12/12 passing; React/Vite production build compiles 979 modules cleanly',
    ],
    architectureFlow: [
      { title: 'Browser + WA', detail: '12-Frame + Baileys', toneClass: 'text-cyan-300' },
      { title: 'Express 5 API', detail: 'R2 Range + JWT Grace', toneClass: 'text-purple-300' },
      { title: 'Groq + LiveKit', detail: 'Queue · AI · Redis', toneClass: 'text-emerald-300' },
    ],
    features: [
      '12-frame Canvas extraction, MediaPipe/RNNoise capture, R2 Range magic-byte checks & confirm SSRF guard',
      'Baileys WhatsApp IST cron prompts, Socket.io chat, LiveKit rooms & Groq Whisper/Llama scoring',
      'Argon2 + JWT 60s refresh grace with reuse revocation, 5-role RBAC & Razorpay HMAC webhooks',
    ],
    allHighlights: [
      'Built Baileys WhatsApp group automation and IST cron scheduling for daily prompts, streak catch-up resets, and automated 18h/24h R2 media cleanup.',
      'Engineered client-side 12-frame extraction with SHA-256 perceptual hashing, R2 confirm SSRF hostname/path enforcement, and file-type magic-byte validation on R2 Range reads and Multer uploads.',
      'Orchestrated concurrent videoQueue processing (15 workers), single-pass ffmpeg volumedetect audio extraction, Redis securityCache hits bypassing full video downloads, Groq Whisper/Llama Vision scoring, and LiveKit sessions.',
      'Secured endpoints with Argon2id (timing-attack dummy hash), 60s refresh-token rotation grace preventing concurrent false-positive logouts while revoking post-60s reuse, plus Razorpay constant-time HMAC webhooks.',
    ],
    bulletColor: 'text-purple-400',
    techStack: ['Node.js 22', 'Express 5', 'React 18', 'MongoDB', 'Redis', 'Groq AI', 'Cloudflare R2', 'LiveKit'],
    screenshot: {
      src: '/projects/speak-shine.webp',
      alt: 'Speak & Shine AI Fluency Lab dashboard showing daily mission status and streak tracking',
      width: 640,
      height: 324,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Speak-Shine-',
    githubLabel: 'GitHub Repo',
    demoUrl: 'https://speak-shine.sidhartht.online',
    demoLabel: 'Live Demo',
    demoClasses: 'text-purple-300 bg-purple-600/15 border-purple-500/25 hover:bg-purple-600/30',
    delay: 120,
  },
  {
    id: 'electro',
    title: 'Electro',
    badge: 'Full-Stack E-Commerce',
    badgeClasses: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300',
    accentClass: 'card-accent-emerald',
    statusLabel: 'LIVE',
    statusColor: 'text-emerald-400',
    isLivePulse: true,
    tagline: 'Atomic Stock Locks & Proportional Refunds',
    taglineColor: 'text-emerald-400',
    plainSummary:
      'A solo-built electronics e-commerce storefront and admin operations platform (360 commits) handling multi-variant stock locks, Razorpay verification, item returns, and PDF/Excel reports.',
    description:
      'Express 5 / MongoDB / Redis / EJS storefront featuring atomic MongoDB 15-minute stock reservations with 1-minute node-cron expiry, Razorpay HMAC verification, proportional coupon/delivery refunds, and Socket.io stock sync.',
    roleSummary:
      'Solely built all 360 commits across the Express 5 MVC service architecture, two-phase MongoDB inventory lock + node-cron expiry job, Redis session/catalog cache, Razorpay payment/refund math, and Admin returns/analytics dashboard.',
    problemSolved:
      'Prevents overselling during async online payments and eliminates compounding coupon or delivery-fee drift across sequential partial order cancellations and returns.',
    businessImpact:
      'Enforces a 15-minute payment/retry lock with automatic release, item-level restock vs. damaged inspection routing, and proportional Wallet/WalletTransaction credits with PDFKit/ExcelJS exports.',
    testingNotes: [
      'ESLint checks (eslint ., excluding EJS views) pass with 0 errors and Tailwind user/admin CSS builds compile cleanly',
      'Automated unit tests are not yet added; stock reservation atomicity, expiry cron, Razorpay HMAC, and proportional refund logic are verified in service source code',
    ],
    architectureFlow: [
      { title: 'Checkout + Redis', detail: 'Buy-Now TTL Cart', toneClass: 'text-cyan-300' },
      { title: 'MongoDB + Cron', detail: '15m Reserved Lock', toneClass: 'text-indigo-300' },
      { title: 'Razorpay + Wallet', detail: 'HMAC + Refund Math', toneClass: 'text-emerald-300' },
    ],
    features: [
      'Atomic MongoDB variants.$.reserved 15-min lock, 1-min node-cron release & Socket.io stockUpdated sync',
      'Razorpay HMAC-SHA256 verification (auto-refund if expired) & proportional item coupon/delivery refunds',
      'Redis Buy-Now session & pattern cache, Argon2/Google OAuth, Magic-Byte Cloudinary & PDFKit/ExcelJS reports',
    ],
    allHighlights: [
      'Implemented atomic MongoDB inventory reservation (variants.$.reserved <= stock - qty) with a 15-minute payment/retry window, a 1-minute node-cron expiry release job, and Socket.io stockUpdated broadcasts.',
      'Integrated Razorpay HMAC-SHA256 signature verification, late/out-of-stock auto-refunds, proportional item refund calculations using immutable originalCouponDiscount and deliveryCharge, and referral wallet credits.',
      'Added Redis caching (buynow:{userId} sessions, OTP rate limits, pattern-invalidated listings), Argon2/JWT + Google OAuth 2.0, magic-byte Cloudinary uploads, and an Admin returns/inspection workflow with PDFKit & ExcelJS reporting.',
    ],
    bulletColor: 'text-emerald-400',
    techStack: ['Node.js', 'Express 5', 'MongoDB', 'Redis', 'EJS', 'Razorpay', 'Socket.io', 'Tailwind CSS'],
    screenshot: {
      src: '/projects/electro.webp',
      alt: 'Electro live e-commerce storefront showing hero banner, navigation, and featured deals',
      width: 640,
      height: 328,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Electro.V2',
    githubLabel: 'GitHub Repo',
    demoUrl: 'https://electro.sidhartht.online',
    demoLabel: 'Live Demo',
    demoClasses: 'text-emerald-300 bg-emerald-600/15 border-emerald-500/25 hover:bg-emerald-600/30',
    delay: 180,
  },
];

export const ADDITIONAL_PROJECTS: ProjectItem[] = [
  {
    id: 'doga',
    title: 'Doga',
    badge: 'Music Streaming · API & Mobile',
    badgeClasses: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300',
    accentClass: 'card-accent-cyan',
    statusLabel: 'LIVE',
    statusColor: 'text-emerald-400',
    isLivePulse: true,
    tagline: 'GridFS HTTP 206 Streaming & Expo Player',
    taglineColor: 'text-cyan-400',
    plainSummary:
      'A cross-platform web and Android music player (110/110 solo commits) uniting YouTube/Spotify playlist imports, personal GridFS audio/video uploads, and offline FileSystem caching.',
    description:
      'Solo-built cross-platform audio player (repo: Doka-) pairing a NestJS 10 REST/HTTP-206 streaming backend, MongoDB GridFSBucket, optional Redis cache, and an Expo 52 React Native Web & Android client.',
    roleSummary:
      'Solely authored all 110 commits across the NestJS 10 streaming backend, MongoDB GridFS upload/range endpoints, Redis/IP-throttling security pipeline, Nginx/Vercel configs, and Expo React Native client.',
    problemSolved:
      'Unifies scattered YouTube mixes, imported Spotify playlists, and personal audio/video files into one library with seekable HTTP 206 streaming, offline downloads, and long-mix IFrame failover.',
    businessImpact:
      'Supports seekable self-hosted uploads via GridFS byte-ranges, offline FileSystem caching with corrupt-file purge, and desktop/mobile playback handoffs.',
    testingNotes: [
      'NestJS backend TypeScript check (tsc --noEmit) and production build (nest build) pass with exit code 0',
      'Automated unit/E2E suites are not yet added; mobile TypeScript check currently flags 3 pre-existing prop/theme errors',
    ],
    complianceNote:
      'Personal technical study exploring HTTP 206 byte-range GridFS streaming and hybrid playback failovers; third-party extractors/scrapers operate outside commercial media licensing and are not intended for commercial redistribution.',
    features: [
      'MongoDB GridFSBucket uploads (50 MB, ffprobe/ffmpeg AAC) & HTTP 206 / HEAD / 416 byte-range streaming',
      'Hybrid player engine (TrackPlayer, expo-av, Web IFrame, Native WebView bridge) + 64-byte Range probe',
      'Helmet, explicit CORS, ThrottlerGuard, NoSQL/XSS sanitizer, SSRF validation & Expo offline cache',
    ],
    allHighlights: [
      'Built self-hosted media ingestion and HTTP 206/416 streaming in NestJS: 50 MB Multer allowlist, ffprobe metadata, ffmpeg AAC (.m4a) extraction, and inclusive GridFSBucket slice streaming.',
      'Engineered dual-tier playback resolution skipping short-track matching above 900s, probing upstream ranges with 64-byte reads before Redis caching, and failing over to official YouTube IFrame/WebView players for long mixes.',
      'Implemented Spotify public embed & YouTube playlist import, optional Redis caching, global ThrottlerGuard + NoSQL/XSS sanitizer, and Swagger API documentation.',
      'Built responsive Expo 52 Web/Android UI with Zustand persistence, LIFO/FIFO/custom drag-and-drop queue ordering, plain lyrics, sleep timer, and offline FileSystem downloads with corrupt-file cleanup.',
    ],
    bulletColor: 'text-cyan-400',
    techStack: ['TypeScript', 'NestJS 10', 'MongoDB', 'GridFS', 'Redis', 'Expo 52', 'Zustand', 'Docker'],
    screenshot: {
      src: '/projects/doka.webp',
      alt: 'Doga music streaming web player showing playlists, mixes, and playback controls',
      width: 640,
      height: 400,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Doka-',
    githubLabel: 'GitHub Repo',
    demoUrl: 'https://doga.sidhartht.online',
    demoLabel: 'Live Demo',
    demoClasses: 'text-cyan-300 bg-cyan-600/15 border-cyan-500/25 hover:bg-cyan-600/30',
    delay: 80,
  },
  {
    id: 'attendance-tracker',
    title: 'Attendance Tracker',
    badge: 'Team Project · v1 Creator',
    badgeClasses: 'bg-amber-500/10 border-amber-500/25 text-amber-300',
    accentClass: 'card-accent-amber',
    statusLabel: 'TEAM PROJECT',
    statusColor: 'text-amber-300',
    isLivePulse: false,
    tagline: 'Session Reporting & Admin Student Roster',
    taglineColor: 'text-amber-400',
    plainSummary:
      'A collaborative 5-contributor attendance app where trainers log session attendance from a managed roster to generate printable reports while admins maintain the student directory.',
    description:
      'Originally built in v1 on Vite and Firebase, and later rewritten on main (v2) by teammate Midhlaj vk as an Express 5 + MongoDB MVC app with connect-mongo sessions, Multer/Cloudinary CSV uploads, and printable session reports.',
    roleSummary:
      'Sidharth T created the original v1 Vite/Firebase application (admin, report, and batch views shown in preview) and maintains the GitHub repo; teammate Midhlaj vk authored the current v2 Express 5 + MongoDB rewrite on main via PR #17.',
    problemSolved:
      'Replaces ad-hoc attendance notes by tying a centrally managed student directory to standardized, shareable HTML session reports.',
    businessImpact:
      'Lets trainers submit session attendance without accounts while protecting roster administration behind server-side session checks.',
    testingNotes: [
      'Node v24 syntax checks (node --check) pass across all 13 JavaScript files in src/ and public/app.js on main',
      'No automated test suite or .env is present on main; legacy live Vercel URL still serves deleted v1 with blocked Firestore 403 reads',
    ],
    features: [
      'v1 Creator (Vite + Firebase): Admin, batch, and printable session output workflows',
      'v2 Main (Express 5 + MongoDB): Multer memoryStorage CSV uploads to Cloudinary + SSR reports',
      'connect-mongo 4-hour admin sessions with no-store cache headers preventing back-button access',
    ],
    allHighlights: [
      'Created the original v1 Vite/Firebase Attendance Tracker (index, admin-manager, report-manager, and batch views) and maintained PR merges across the 5-contributor repo.',
      'Current main branch (v2 rewrite by Midhlaj vk, merged by Sidharth T) pairs Express 5 + Mongoose + connect-mongo 4h admin sessions with strict no-store cache protection.',
      'Accepts optional Google Meet CSV files via Multer memoryStorage streamed directly to Cloudinary without local disk writes, and serves shareable HTML reports at /sessions/:id.',
    ],
    bulletColor: 'text-amber-400',
    techStack: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'Cloudinary', 'Firebase (v1)', 'JavaScript'],
    screenshot: {
      src: '/projects/attendance.webp',
      alt: 'Attendance Tracker v1 web interface showing batch management and session report output',
      width: 640,
      height: 400,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/attendance-trackers',
    githubLabel: 'GitHub Repo',
    delay: 140,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend & Mobile',
    icon: 'atom',
    accentClass: 'card-accent-cyan',
    iconBoxClass: 'icon-box-cyan',
    pillClasses: 'bg-sky-500/[0.08] border border-sky-500/20 text-sky-300 hover:bg-sky-500/20 hover:border-sky-400/40',
    skills: ['React', 'React Native (Expo)', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand'],
  },
  {
    title: 'Backend & APIs',
    icon: 'server',
    accentClass: 'card-accent-emerald',
    iconBoxClass: 'icon-box-emerald',
    pillClasses: 'bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400/40',
    skills: ['Node.js', 'NestJS', 'Express.js', 'REST APIs', 'Socket.io', 'WebSockets', 'Swagger'],
  },
  {
    title: 'Databases & ORM',
    icon: 'database',
    accentClass: 'card-accent-purple',
    iconBoxClass: 'icon-box-purple',
    pillClasses: 'bg-purple-500/[0.08] border border-purple-500/20 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400/40',
    skills: ['MongoDB', 'PostgreSQL', 'Redis', 'MySQL', 'Firebase', 'Prisma ORM'],
  },
  {
    title: 'Security & Authentication',
    icon: 'shield',
    accentClass: 'card-accent-indigo',
    iconBoxClass: 'icon-box-indigo',
    pillClasses: 'bg-indigo-500/[0.08] border border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/20 hover:border-indigo-400/40',
    skills: ['JWT Rotation', 'Argon2id', 'RBAC', 'Helmet CSP / HSTS', 'SSRF Protections', 'Google OAuth'],
  },
  {
    title: 'Integrations & Payments',
    icon: 'credit-card',
    accentClass: 'card-accent-blue',
    iconBoxClass: 'icon-box-blue',
    pillClasses: 'bg-blue-500/[0.08] border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 hover:border-blue-400/40',
    skills: ['Razorpay', 'Twilio', 'WhatsApp API', 'Nodemailer', 'Groq AI'],
  },
  {
    title: 'Cloud & Tooling',
    icon: 'rocket',
    accentClass: 'card-accent-amber',
    iconBoxClass: 'icon-box-amber',
    pillClasses: 'bg-amber-500/[0.08] border border-amber-500/20 text-amber-300 hover:bg-amber-500/20 hover:border-amber-400/40',
    skills: ['GCP', 'AWS', 'Cloudflare R2', 'Railway', 'Vercel', 'Docker', 'Nginx', 'Git', 'Postman', 'Jest', 'Infisical'],
  },
];

export const ENGINEERING_CASE_STUDIES: EngineeringCaseStudy[] = [
  {
    id: 'payments',
    badge: 'PAYMENT ENGINEERING',
    projectRef: 'Electro',
    projectAnchor: 'projects',
    title: 'Razorpay Verification, Refunds & Stock Locks',
    subtitle: 'Preventing Overselling & Refund Drift',
    problem:
      'Concurrent shoppers checking out limited-stock product variants risk overselling, and partial returns on coupon-discounted orders easily cause incorrect refunds.',
    approach:
      'Atomically incremented MongoDB variants.$.reserved with a 15-minute payment expiry cleared every minute by node-cron, enforced Razorpay HMAC-SHA256 verification with late-capture auto-refunds, and calculated proportional refunds using immutable originalCouponDiscount values.',
    outcome:
      'Prevents concurrent over-reservation across payment attempts, auto-releases unpaid holds via cron + Socket.io, and keeps partial-return WalletTransaction credits mathematically consistent.',
    points: [
      'Atomic MongoDB reserved counter + 1-min node-cron expiry & Socket.io sync',
      'Razorpay HMAC-SHA256 verify + automatic refund on expired/out-of-stock capture',
      'Proportional refund math using immutable originalCouponDiscount & deliveryCharge',
    ],
    flow: [
      { title: 'Checkout + Cron', detail: '15m Reserved Lock', toneClass: 'text-indigo-300' },
      { title: 'Razorpay', detail: 'HMAC Verify', toneClass: 'text-purple-300' },
      { title: 'MongoDB', detail: 'Stock & Refunds', toneClass: 'text-emerald-300' },
    ],
    accentClass: 'card-accent-blue',
    iconBoxClass: 'icon-box-indigo',
    badgeStyle: {
      background: 'rgba(99,102,241,0.1)',
      borderColor: 'rgba(99,102,241,0.25)',
      color: '#a5b4fc',
    },
  },
  {
    id: 'media',
    badge: 'MEDIA PROCESSING',
    projectRef: 'Speak & Shine',
    projectAnchor: 'projects',
    title: 'Client Frame Extraction & Hardened R2 Uploads',
    subtitle: 'Memory Safety & SSRF Defense',
    problem:
      'Uploading full videos through the Node.js server for frame extraction caused memory pressure, while unvalidated media fetches exposed SSRF and spoofed-file risks.',
    approach:
      'Extracted 12 frames client-side via Canvas with perceptual SHA-256 hashing, enforced R2 Range (8 KiB) magic-byte validation and confirm-URL SSRF allowlisting, and uploaded directly via presigned R2 URLs.',
    outcome:
      'Skips full server video downloads on cached safe hits via direct R2 audio streaming while deleting spoofed files and non-R2 confirm targets.',
    points: [
      'Client-side 12-frame Canvas extraction avoids full server frame decoding',
      'file-type magic-byte inspection on R2 Range reads + confirm URL SSRF allowlist',
      'Direct Cloudflare R2 presigned PUT + streaming proxy keep API lean',
    ],
    flow: [
      { title: 'Browser', detail: '12-Frame Sample', toneClass: 'text-cyan-300' },
      { title: 'API Guard', detail: 'Range + SSRF', toneClass: 'text-indigo-300' },
      { title: 'Cloudflare R2', detail: 'Presigned Put', toneClass: 'text-emerald-300' },
    ],
    accentClass: 'card-accent-cyan',
    iconBoxClass: 'icon-box-cyan',
    badgeStyle: {
      background: 'rgba(56,189,248,0.1)',
      borderColor: 'rgba(56,189,248,0.25)',
      color: '#7dd3fc',
    },
  },
  {
    id: 'architecture',
    badge: 'BACKEND ARCHITECTURE',
    projectRef: 'QuickBite & HireD TMS',
    projectAnchor: 'projects',
    title: 'NestJS Modular Monolith, RBAC & ACID Workflows',
    subtitle: 'Tenant Isolation & Token Security',
    problem:
      'Multi-role platforms (restaurant outlets in QuickBite; B2B, Admin, and Driver portals in HireD) fail if one tenant can mutate another’s records or stale tokens stay valid.',
    approach:
      'Enforced default-deny NestJS guards with tenant-scoped RBAC and Redis jti revocation, advisory-locked Prisma slot bookings, PostgreSQL FOR UPDATE settlements, and Argon2id + rotating JWT refresh tokens.',
    outcome:
      'Isolates tenant permissions across portals, prevents oversold booking slots or double-payout races under concurrent requests, and revokes compromised token families.',
    points: [
      'NestJS TenantScopeGuard & Redis jti revocation (36-model Prisma schema)',
      'PostgreSQL pg_advisory_xact_lock bookings & FOR UPDATE trip-settlement transactions',
      'Dual-mode JWT refresh rotation (HttpOnly cookies + Expo SecureStore)',
    ],
    flow: [
      { title: 'Guard Stack', detail: 'TenantScope + JTI', toneClass: 'text-indigo-300' },
      { title: 'NestJS Domain', detail: 'Locks & ACID Txn', toneClass: 'text-purple-300' },
      { title: 'PostgreSQL', detail: '+ Redis Cache', toneClass: 'text-emerald-300' },
    ],
    accentClass: 'card-accent-emerald',
    iconBoxClass: 'icon-box-emerald',
    badgeStyle: {
      background: 'rgba(16,185,129,0.1)',
      borderColor: 'rgba(16,185,129,0.25)',
      color: '#6ee7b7',
    },
  },
  {
    id: 'automation',
    badge: 'COMMUNICATION AUTOMATION',
    projectRef: 'Speak & Shine & Portfolio',
    projectAnchor: 'contact',
    title: 'Baileys WhatsApp Prompts & Serverless SMTP',
    subtitle: 'Automated Messaging Pipelines',
    problem:
      'Daily speaking learners drop off without timely reminders, and static portfolios still need reliable email delivery without running an always-on backend server.',
    approach:
      'Built scheduled Baileys WhatsApp prompt/poster crons with MongoDB auth flush in Speak & Shine, plus a rate-limited Vercel serverless /api/contact endpoint using Nodemailer Gmail SMTP.',
    outcome:
      'Learners receive automated daily prompts and submission reminders, and portfolio inquiries validate, rate-limit, and deliver directly with confirmation replies.',
    points: [
      'Scheduled WhatsApp daily prompts, reminders & automated follow-ups',
      'Vercel serverless /api/contact handler with validation & IP rate limits',
      'Nodemailer Gmail SMTP delivery with automatic sender confirmation email',
    ],
    flow: [
      { title: 'Trigger', detail: 'Schedule / Form', toneClass: 'text-purple-300' },
      { title: 'Serverless', detail: 'Validate & Rate', toneClass: 'text-indigo-300' },
      { title: 'Delivered', detail: 'WhatsApp / SMTP', toneClass: 'text-emerald-300' },
    ],
    accentClass: 'card-accent-purple',
    iconBoxClass: 'icon-box-purple',
    badgeStyle: {
      background: 'rgba(168,85,247,0.1)',
      borderColor: 'rgba(168,85,247,0.25)',
      color: '#c084fc',
    },
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    num: '01',
    title: 'Understand',
    projectExample: 'QuickBite & HireD TMS',
    desc: 'Clarify domain workflows, role boundaries, and edge cases first, such as outlet isolation in QuickBite and 3-portal dispatch handoffs in HireD.',
    icon: 'compass',
  },
  {
    num: '02',
    title: 'Architect',
    projectExample: 'Electro & QuickBite',
    desc: 'Design normalized schemas, ACID transactions, and concurrency guards, including Electro’s atomic MongoDB stock reservation and QuickBite’s pg_advisory_xact_lock bookings.',
    icon: 'layers',
  },
  {
    num: '03',
    title: 'Build',
    projectExample: 'Speak & Shine & Doga',
    desc: 'Develop React/Expo interfaces alongside hardened NestJS/Express APIs, from client-side frame sampling in Speak & Shine to HTTP 206 proxies in Doga.',
    icon: 'cog',
  },
  {
    num: '04',
    title: 'Deploy',
    projectExample: 'GCP, Railway & Vercel',
    desc: 'Deploy with reverse-proxy security headers, environment isolation, and storage separation across GCP, Railway, Vercel, Docker/Nginx, and Cloudflare R2.',
    icon: 'rocket',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', username: 'SidharthT-TechExpert', url: 'https://github.com/SidharthT-TechExpert' },
  { name: 'LinkedIn', username: 'imsidharth-t', url: 'https://www.linkedin.com/in/imsidharth-t/' },
  { name: 'Portfolio', username: 'sidhartht.online', url: 'https://sidhartht.online/' },
  { name: 'YouTube', username: '@ImSidhartht', url: 'https://youtube.com/@ImSidhartht' },
  { name: 'Telegram', username: 'Sidharth_T', url: 'https://t.me/Sidharth_T' },
  { name: 'Instagram', username: 'im_sidhar_th', url: 'https://www.instagram.com/im_sidhar_th/' },
];
