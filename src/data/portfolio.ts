import type { EngineeringNote, ProjectItem, SocialLink, StackGroup } from '../types/portfolio';

export const PROFILE = {
  name: 'Sidharth T',
  role: 'Full-Stack Developer',
  stackSummary: 'Node.js, NestJS, React, PostgreSQL & MongoDB',
  heroSummary:
    'I build backend APIs, payment flows, and multi-role web apps across six full-stack projects.',
  email: 'sidhartht900@gmail.com',
  location: 'Kannur, Kerala, India',
  availability: 'Open to remote roles',
  portfolioUrl: 'https://sidhartht.online/',
  githubUrl: 'https://github.com/SidharthT-TechExpert',
  linkedinUrl: 'https://www.linkedin.com/in/imsidharth-t/',
  resumeUrl: '/Sidharth-T-Resume.pdf',
  resumeFileName: 'Sidharth_T_Resume.pdf',
};

export const PRIMARY_PROJECTS: ProjectItem[] = [
  {
    id: 'quickbite',
    title: 'QuickBite',
    statusLabel: 'In development',
    statusTone: 'wip',
    tagline: 'Destination dining pre-booking platform',
    summary:
      'Multi-portal restaurant pre-booking app locking table slots and limited dish quotas before arrival.',
    roleSummary:
      'Authored all 235 post-reset commits covering the 36-model Prisma schema, NestJS tenant guards, booking locks, SVG floor plan, and Next.js 15 portals.',
    problemSolved:
      'Stops sold-out signature dishes and long walk-in queues at destination restaurants by reserving seating and portion quotas upfront.',
    businessImpact:
      'Keeps outlet availability calendars, dual-admin floor plans, and pre-paid bookings consistent in one PostgreSQL database.',
    highlights: [
      'PostgreSQL pg_advisory_xact_lock slot bookings + HMAC QR passes',
      'TenantScopeGuard + Redis jti revocation across 36 Prisma models',
    ],
    allHighlights: [
      'Implemented: Host-based subdomain portals (Next.js 15) with global Throttler, JWT, Roles, and TenantScope guards plus Redis jti token revocation.',
      'Implemented: Atomic reservations using pg_advisory_xact_lock per slot, calendar/holiday precedence rules, and HMAC-SHA256 Digital VIP Pass QR generation.',
      'Implemented: Interactive SVG Floor Plan with dual-admin review, portion Menu Studio, SSRF-protected geo search, and in-portal Kitchen Queue status updates.',
      'Remaining WIP: Completing empty Billing/Kitchen/Orders/Users module stubs, standalone portal routes, external payment widget, and domain launch.',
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
    techStack: ['Next.js 15', 'React 19', 'NestJS 11', 'PostgreSQL', 'Prisma 6', 'Redis'],
    privateRepoNote: 'Private repo',
  },
  {
    id: 'hired-tms',
    title: 'HireD TMS',
    statusLabel: 'Team lead · 5 devs',
    statusTone: 'team',
    tagline: 'B2B fleet dispatch and billing monorepo',
    summary:
      'Connects corporate shippers, admins, and drivers across two React portals, an Expo app, and 15 NestJS modules.',
    roleSummary:
      'Served as Team Lead (347 of 432 non-merge commits): designed the 15-module NestJS API, 37 SQL migrations, R2 KYC storage, atomic trip closure, and client delivery.',
    problemSolved:
      'Replaces phone-booked dispatch coordination, manual KYC checks, and disputed month-end payouts.',
    businessImpact:
      'OTP-verified trip completion settles payroll and driver wallets atomically while monthly billing requires dual-admin sign-off.',
    highlights: [
      'Atomic FOR UPDATE SQL transaction settling trip, payroll & wallet',
      'Dual-admin statement sign-off & magic-byte R2 KYC uploads',
    ],
    allHighlights: [
      'Led 5-developer Buildathon delivery (347 of 432 non-merge commits) across Admin Portal (15 pages), B2B Portal, Expo Driver App, and 174 backend routes.',
      'Wrapped OTP trip closure, payroll creation, and wallet credits in BEGIN + SELECT ... FOR UPDATE transactions with full rollback on error.',
      'Added sanitizeTripForUser response stripping so drivers never see margins or closing OTPs and partners never receive driver PII.',
      'Built proximity dispatch, dual-admin statement verification with UTR uploads, Argon2id/rotating refresh JWTs, and R2 presigned KYC checks.',
    ],
    testingNotes: [
      'Backend Jest suite: 41/41 suites (558/558 tests) passing on RBAC, rollback, dual-admin billing, and file validation',
      '57/57 driver-app tests and 6/6 b2b-portal scripts pass; 150/155 admin-portal tests pass (5 stale fixture dates in orders.test.ts)',
    ],
    architectureFlow: [
      { title: '3 Client Apps', detail: 'Admin · B2B · Expo' },
      { title: 'NestJS Monolith', detail: '15 modules · 174 routes' },
      { title: 'Postgres + R2', detail: '37 migrations · KYC' },
    ],
    techStack: ['NestJS 10', 'PostgreSQL', 'React 19', 'Expo', 'TypeScript', 'Cloudflare R2'],
    githubUrl: 'https://github.com/Buildathon-HireD-Brototype-2026/BuildMatrix',
  },
];

export const SHOWCASE_PROJECTS: ProjectItem[] = [
  {
    id: 'speak-and-shine',
    title: 'Speak & Shine',
    statusLabel: 'Live',
    statusTone: 'live',
    tagline: 'AI English fluency lab',
    summary:
      'Daily speaking challenges with Groq Whisper/Llama feedback, LiveKit video rooms, and Baileys WhatsApp prompts.',
    roleSummary:
      'Lead Architect across 1,299 of 1,503 commits: Express 5 video queue, 12-frame browser extractor, R2 Range magic-byte + SSRF guards, JWT grace revocation, and Docker/Nginx deployment.',
    problemSolved:
      'Replaces manual trainer clip review with automated rubric scoring, browser frame extraction, and scheduled cohort reminders.',
    businessImpact:
      'Automates daily IST prompt publishing, cohort posters, streak freeze shields, and Razorpay billing.',
    highlights: [
      '12-frame browser extraction + R2 Range magic-byte & SSRF checks',
      '60s JWT refresh grace with post-grace reuse session revocation',
    ],
    allHighlights: [
      'Extracted 12 frames via Canvas in browser with SHA-256 hashing and direct presigned R2 uploads checked with 8 KiB Range magic-byte reads.',
      'Processed audio via 15-worker videoQueue, single-pass ffmpeg volumedetect, Redis securityCache hits, and Groq Whisper + Llama Vision.',
      'Scheduled daily Baileys WhatsApp cohort prompts, LiveKit live sessions, Socket.io chat, and 18h/24h R2 cleanup crons.',
      'Added Argon2id auth with 60s concurrent refresh grace, post-60s reuse revocation, 5-role RBAC, and Razorpay HMAC webhooks.',
    ],
    testingNotes: [
      'Vitest suite: 23/23 files (189/189 tests passing, mocked DB/APIs) plus 12/12 daily-reset tests',
      'Vite frontend build compiles 979 modules cleanly; unauthenticated /api/video/proxy SSRF hardening remains on backlog',
    ],
    architectureFlow: [
      { title: 'Browser Capture', detail: '12-frame + RNNoise' },
      { title: 'Express 5 API', detail: 'Range verify + JWT grace' },
      { title: 'Queue + AI', detail: 'Groq · LiveKit · Baileys' },
    ],
    techStack: ['Node.js 22', 'Express 5', 'React 18', 'MongoDB', 'Redis', 'Groq AI', 'Cloudflare R2'],
    screenshot: {
      src: '/projects/speak-shine.webp',
      alt: 'Speak & Shine student dashboard showing daily mission status and streaks',
      width: 640,
      height: 324,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Speak-Shine-',
    demoUrl: 'https://speak-shine.sidhartht.online',
    demoLabel: 'Live site',
  },
  {
    id: 'electro',
    title: 'Electro',
    statusLabel: 'Live',
    statusTone: 'live',
    tagline: 'Electronics store & refund engine',
    summary:
      'Multi-variant storefront handling 15-minute stock reservations, Razorpay verification, returns, and PDF reports.',
    roleSummary:
      'Solo engineer across all 360 commits: Express 5 MVC storefront, atomic MongoDB inventory locks, Redis sessions/caches, Razorpay verification, and proportional refunds.',
    problemSolved:
      'Stops concurrent checkout overselling during Razorpay delays and prevents coupon-discount math drift on partial returns.',
    businessImpact:
      'Auto-releases unpaid stock every minute via cron and credits exact proportional wallet refunds with PDF/Excel accounting.',
    highlights: [
      'Atomic MongoDB reserved lock + 1-min cron expiry & Socket.io sync',
      'Razorpay HMAC verify + proportional item coupon/delivery refunds',
    ],
    allHighlights: [
      'Incremented variants.$.reserved atomically during checkout for 15 minutes, released every minute by node-cron with Socket.io stockUpdated broadcasts.',
      'Verified Razorpay HMAC-SHA256 signatures before decrementing stock/reserved (auto-refunding expired or stockout captures via Razorpay API).',
      'Computed partial refunds proportionally from immutable originalCouponDiscount and deliveryCharge into WalletTransaction records.',
      'Used Redis for 15-minute Buy Now sessions, OTP limits, and catalog caches alongside Admin PDFKit/ExcelJS financial reports.',
    ],
    testingNotes: [
      'ESLint passes with 0 errors and Tailwind user/admin CSS builds compile cleanly',
      'No automated unit test suite in repo; concurrency, expiry, and refund math verified in service source',
    ],
    architectureFlow: [
      { title: 'Checkout UI', detail: 'Redis Buy-Now TTL' },
      { title: 'MongoDB + Cron', detail: '15m reserved stock lock' },
      { title: 'Razorpay + Wallet', detail: 'HMAC + refund math' },
    ],
    techStack: ['Node.js', 'Express 5', 'MongoDB', 'Redis', 'EJS', 'Razorpay', 'Socket.io'],
    screenshot: {
      src: '/projects/electro.webp',
      alt: 'Electro e-commerce storefront banner and featured electronics deals',
      width: 640,
      height: 328,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Electro.V2',
    demoUrl: 'https://electro.sidhartht.online',
    demoLabel: 'Live site',
  },
  {
    id: 'doga',
    title: 'Doga',
    statusLabel: 'Live',
    statusTone: 'live',
    tagline: 'Cross-platform GridFS audio player',
    summary:
      'Web and Android player combining GridFS HTTP 206 uploads, YouTube/Spotify imports, and offline caching.',
    roleSummary:
      'Solo builder across all 110 commits: NestJS 10 REST and byte-range streaming backend, MongoDB GridFS pipeline, Nginx/Vercel configs, and Expo React Native app.',
    problemSolved:
      'Combines personal uploads and scattered playlists into one seekable player with offline caching and long-mix failover.',
    businessImpact:
      'Streams self-hosted audio/video cleanly via HTTP 206 ranges and purges corrupted offline downloads automatically.',
    highlights: [
      'MongoDB GridFS uploads (50 MB, ffmpeg AAC) + HTTP 206/416 ranges',
      'Hybrid TrackPlayer, expo-av, Web IFrame & Android WebView engine',
    ],
    allHighlights: [
      'Ingested 50 MB user uploads with MIME allowlists, ffprobe duration extraction, optional ffmpeg AAC transcoding, and GridFSBucket 206/HEAD streaming.',
      'Probed catalog streams with 64-byte Range checks and failed over tracks over 900s to official YouTube IFrame / Android WebView bridges.',
      'Added Helmet, explicit CORS allowlist, ThrottlerGuard, NoSQL/XSS sanitization, playlist imports, plain lyrics, and sleep timer.',
    ],
    testingNotes: [
      'NestJS backend TypeScript check and nest build pass; no automated tests yet and mobile tsc has 3 pre-existing prop errors',
    ],
    complianceNote:
      'Personal technical study exploring HTTP 206 GridFS streaming and hybrid playback failovers; third-party extractors are not intended for commercial redistribution.',
    techStack: ['TypeScript', 'NestJS 10', 'MongoDB', 'GridFS', 'Redis', 'Expo 52', 'Zustand'],
    screenshot: {
      src: '/projects/doka.webp',
      alt: 'Doga web music player showing playlists, tracks, and playback bar',
      width: 640,
      height: 400,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/Doka-',
    demoUrl: 'https://doga.sidhartht.online',
    demoLabel: 'Live site',
  },
  {
    id: 'attendance-tracker',
    title: 'Attendance Tracker',
    statusLabel: 'Team project',
    statusTone: 'team',
    tagline: 'Session roster & printable reports',
    summary:
      'Trainer attendance form and admin student directory producing shareable HTML session reports.',
    roleSummary:
      'Created the original v1 Vite/Firebase build shown here and maintain the repository; teammate Midhlaj vk authored the current v2 Express 5 + MongoDB rewrite via PR #17.',
    problemSolved:
      'Replaces scattered attendance sheets with one managed student directory feeding uniform session reports.',
    businessImpact:
      'Lets trainers log sessions quickly while keeping student directory updates behind authenticated admin sessions.',
    highlights: [
      'v1 creator (Vite + Firebase) and 5-member GitHub repo maintainer',
      'v2 main (Express 5 + MongoDB): connect-mongo sessions + Cloudinary CSV',
    ],
    allHighlights: [
      'Created v1 Vite/Firebase app covering admin, batch management, and session output reports.',
      'Current main branch (by Midhlaj vk) runs Express 5 + Mongoose + connect-mongo 4h sessions with no-store cache headers.',
      'Streams optional Google Meet CSV files via Multer memoryStorage to Cloudinary and renders printable reports at /sessions/:id.',
    ],
    testingNotes: [
      '13/13 JS files on main pass Node v24 syntax checks; no automated test suite and live demo is currently offline',
    ],
    techStack: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'Cloudinary', 'Firebase (v1)'],
    screenshot: {
      src: '/projects/attendance.webp',
      alt: 'Attendance Tracker v1 web view with batch list and report output',
      width: 640,
      height: 400,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/attendance-trackers',
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'payments',
    area: 'Concurrency & Payments',
    projectRef: 'Electro',
    title: 'Two-phase stock locks and proportional coupon refunds',
    summary: 'Prevents overselling and discount drift during partial returns.',
    mechanism:
      'MongoDB atomic variants.$.reserved locks with 1-minute cron expiry, Razorpay HMAC-SHA256 verification, and immutable originalCouponDiscount allocation.',
  },
  {
    id: 'media',
    area: 'Media Security',
    projectRef: 'Speak & Shine',
    title: 'Client frame sampling and magic-byte R2 verification',
    summary: 'Keeps heavy video decoding off Node while rejecting spoofed files.',
    mechanism:
      '12-frame Canvas extraction with SHA-256 hashes, R2 host allowlisting, 8 KiB Range magic-byte inspection via file-type, and 60s JWT refresh grace.',
  },
  {
    id: 'architecture',
    area: 'Multi-Role & Transactions',
    projectRef: 'QuickBite · HireD TMS',
    title: 'Tenant isolation and row-locked settlements',
    summary: 'Stops cross-outlet leaks and concurrent booking or payout races.',
    mechanism:
      'NestJS TenantScopeGuard with Redis jti revocation, pg_advisory_xact_lock slot bookings, and FOR UPDATE SQL trip-closure rollbacks.',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    label: 'Frontend & Mobile',
    items: ['React', 'Next.js 15', 'React Native (Expo)', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Zustand'],
  },
  {
    label: 'Backend & APIs',
    items: ['Node.js', 'NestJS', 'Express 5', 'REST APIs', 'Socket.io', 'WebSockets', 'Swagger'],
  },
  {
    label: 'Data & Auth',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma ORM', 'Argon2id', 'JWT Rotation', 'RBAC', 'Google OAuth'],
  },
  {
    label: 'Payments & Infra',
    items: ['Razorpay', 'Cloudflare R2', 'Groq AI', 'Nodemailer', 'Docker', 'Nginx', 'Vercel', 'Jest / Vitest'],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', username: 'SidharthT-TechExpert', url: 'https://github.com/SidharthT-TechExpert' },
  { name: 'LinkedIn', username: 'imsidharth-t', url: 'https://www.linkedin.com/in/imsidharth-t/' },
  { name: 'YouTube', username: '@ImSidhartht', url: 'https://youtube.com/@ImSidhartht' },
  { name: 'Telegram', username: 'Sidharth_T', url: 'https://t.me/Sidharth_T' },
  { name: 'Instagram', username: 'im_sidhar_th', url: 'https://www.instagram.com/im_sidhar_th/' },
];
