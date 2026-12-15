import type {
  EngineeringCaseStudy,
  ProjectItem,
  SkillCategory,
  SocialLink,
  WorkflowStep,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Sidharth T',
  role: 'Full-Stack Developer',
  subRole: 'MERN Stack · Node.js · NestJS · TypeScript',
  headlineRoles: [
    'Full-Stack Developer',
    'MERN Stack & NestJS Developer',
    'Backend & API Architect',
    'React & TypeScript Developer',
  ],
  heroBio:
    'Full-Stack Developer focused on building practical web applications, reliable backend systems, REST APIs, and scalable application architectures.',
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

export const FLAGSHIP_PROJECT = {
  id: 'quickbite',
  title: 'QuickBite',
  subtitle: 'Multi-Role Restaurant Management Platform',
  badge: 'FLAGSHIP · IN DEVELOPMENT',
  status: 'IN DEVELOPMENT · PREVIEW AVAILABLE',
  tagline: 'Multi-Role RBAC, PostgreSQL ACID Transactions & Real-Time Kitchen Operations',
  description:
    'Designing and building a multi-role restaurant management platform supporting Admin, Owner, Outlet Manager, and Kitchen/Billing staff with default-deny NestJS guards, tenant-scoped RBAC, and normalized PostgreSQL/Prisma workflows.',
  tiers: [
    { icon: '🛡️', title: '1. Admin & RBAC', subtitle: 'Default-deny guards', highlight: false },
    { icon: '⚡', title: '2. QuickBite Core', subtitle: 'NestJS & Prisma', highlight: true },
    { icon: '🏨', title: '3. Owner & Outlet', subtitle: 'Menus & Calendars', highlight: false },
    { icon: '👨‍🍳', title: '4. Kitchen/Billing', subtitle: 'KDS & Settlements', highlight: false },
  ],
  implementedFeatures: [
    'Default-deny NestJS authorization guards & tenant-scoped multi-role RBAC',
    'Normalized PostgreSQL/Prisma schemas for menus, availability calendars, and bookings',
    'ACID-compliant billing & settlement flows paired with Redis cache invalidation',
  ],
  inProgressFeatures: [
    'Real-time Kitchen Display System (KDS) and table-slot sync via WebSockets',
    'Expanded Jest security regression test coverage across tenant boundaries',
  ],
  techStack: [
    { label: 'React', classes: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-300' },
    { label: 'TypeScript', classes: 'bg-sky-500/10 border-sky-500/20 text-sky-400' },
    { label: 'NestJS', classes: 'bg-rose-500/10 border-rose-500/20 text-rose-300' },
    { label: 'PostgreSQL', classes: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
    { label: 'Prisma', classes: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' },
    { label: 'Redis', classes: 'bg-red-500/10 border-red-500/20 text-red-300' },
    { label: 'WebSockets', classes: 'bg-purple-500/10 border-purple-500/20 text-purple-300' },
  ],
  repoNote: 'Private Repository',
  repoSubNote: 'Source available on request',
  demoUrl: 'https://qickbite.com',
  demoLabel: 'Preview Site',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hired-tms',
    title: 'HireD TMS (BuildMatrix)',
    badge: 'Team Project · Team Lead',
    badgeClasses: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300',
    accentClass: 'card-accent-indigo',
    statusLabel: 'TEAM PROJECT',
    statusColor: 'text-indigo-300',
    isLivePulse: false,
    tagline: 'NestJS Modular Monolith & 3 Client Apps',
    taglineColor: 'text-indigo-400',
    description:
      'Collaborative 5-member engineering project where I served as Team Lead and built core backend modules for an enterprise Transportation Management System.',
    roleSummary:
      'Served as Team Lead for a 5-member team: coordinated API contracts across 3 client apps (Admin Portal, B2B Company Portal, Expo Driver App) and engineered core NestJS modules, wallets, payroll, and security.',
    problemSolved:
      'Unified multi-party B2B freight intake, driver KYC verification, trip closure, and automated revenue splits under a single modular monolith with strict tenant isolation.',
    features: [
      'B2B order intake, dispatch APIs, 5-step R2 KYC onboarding & OTP trip closure',
      'Automated revenue-split wallets, driver payroll & immutable JSONB audit snapshots',
      'Argon2id hashing, dual-mode JWT rotation (HttpOnly + SecureStore) & 3-tier RBAC',
    ],
    allHighlights: [
      'Led a 5-member engineering team across a NestJS modular monolith, PostgreSQL (Neon), and 3 client apps (Admin Portal, B2B Company Portal, Expo Driver Mobile App).',
      'Implemented B2B order intake and driver dispatch APIs, 5-step driver KYC onboarding with Cloudflare R2 presigned uploads, and OTP-verified trip closure flows.',
      'Engineered automated revenue-split wallets, driver payroll calculation, dual-admin invoice verification, and immutable JSONB company/driver audit snapshots.',
      'Implemented Argon2id password hashing, dual-mode JWT rotation (HttpOnly cookies for web + SecureStore for mobile), and strict 3-tier RBAC across tenant portals.',
    ],
    bulletColor: 'text-indigo-400',
    techStack: ['TypeScript', 'NestJS', 'PostgreSQL (Neon)', 'React', 'Expo', 'Tailwind CSS', 'Cloudflare R2'],
    githubUrl: 'https://github.com/SidharthT-TechExpert/BuildMatrix',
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
    tagline: 'WhatsApp Automation & Groq AI Practice',
    taglineColor: 'text-purple-400',
    description:
      'AI-powered spoken English coaching platform combining WhatsApp/Twilio daily prompts, hardened media uploads, Socket.io rooms, and Groq AI feedback.',
    roleSummary:
      'Designed and built the full-stack platform, focusing on memory-safe client-side frame extraction, upload security, WhatsApp automation, and JWT reuse detection.',
    problemSolved:
      'Eliminated server-side video decoding memory spikes and unsafe media ingestion while automating daily practice streaks and AI coaching feedback.',
    features: [
      'Client-side 16-frame extraction, magic-byte validation & SSRF-protected R2 uploads',
      'WhatsApp/Twilio daily prompt workflows, Socket.io rooms & Groq AI moderation',
      'JWT access/refresh rotation with reuse detection, 4-role RBAC & Helmet CSP/HSTS',
    ],
    allHighlights: [
      'Integrated WhatsApp/Twilio automation workflows for daily speaking prompts, video submission reminders, and automated user follow-ups.',
      'Engineered client-side 16-frame video extraction to avoid heavy server-side decoding, paired with magic-byte video validation, SSRF-protected media fetches, and Cloudflare R2 presigned uploads.',
      'Integrated real-time Socket.io rooms, Redis-backed rate limiting and 7-day scan caching, and Groq Vision/Whisper/Llama AI moderation and fluency feedback.',
      'Secured all endpoints with JWT access/refresh rotation with reuse detection, 4-role RBAC, and strict Helmet CSP/HSTS headers behind reverse-proxy trust on Railway.',
    ],
    bulletColor: 'text-purple-400',
    techStack: ['Node.js', 'React', 'MongoDB', 'Redis', 'Socket.io', 'WhatsApp / Twilio', 'Groq AI', 'Cloudflare R2'],
    screenshot: {
      src: '/projects/speak-shine.png',
      alt: 'Speak & Shine AI Fluency Lab dashboard showing daily mission status and streak tracking',
      width: 1919,
      height: 971,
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
    statusLabel: 'DEPLOYED · GCP',
    statusColor: 'text-emerald-400',
    isLivePulse: true,
    tagline: 'Redis Stock Locks & Razorpay Refund Math',
    taglineColor: 'text-emerald-400',
    description:
      'Production e-commerce platform with implemented concurrent stock protection, Razorpay signature verification, proportional coupon refunds, and sales reporting.',
    roleSummary:
      'Built the full-stack e-commerce engine, implementing concurrent checkout reservation locks, payment webhook/signature checks, and proportional refund logic.',
    problemSolved:
      'Prevented overselling during concurrent checkouts and eliminated manual refund calculation errors on partially returned coupon-discounted orders.',
    features: [
      '15-minute Redis stock reservation lock across a multi-variant product catalog',
      'Razorpay signature verification, proportional coupon refunds & referral wallet',
      'Implemented return lifecycle & admin PDF/Excel sales reporting on GCP',
    ],
    allHighlights: [
      'Prevented checkout overselling under concurrent traffic by implementing a 15-minute Redis-backed stock reservation lock across a multi-variant product catalog.',
      'Integrated Razorpay payments with cryptographic signature verification, proportional coupon-refund calculations on partial returns, a referral wallet system, and full return lifecycle management.',
      'Built an admin operations dashboard with dynamic PDF and Excel sales report generation, deployed on Google Cloud Platform (GCP).',
    ],
    bulletColor: 'text-emerald-400',
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'Tailwind CSS', 'Razorpay', 'GCP'],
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
    id: 'doka',
    title: 'Doka (Spotify Clone)',
    badge: 'Music Streaming · API & Mobile',
    badgeClasses: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300',
    accentClass: 'card-accent-cyan',
    statusLabel: 'LIVE',
    statusColor: 'text-emerald-400',
    isLivePulse: true,
    tagline: 'NestJS Byte-Range Audio Proxy & Expo Player',
    taglineColor: 'text-cyan-400',
    description:
      'Ad-free music streaming platform featuring a NestJS InnerTube deciphering proxy with HTTP 206 byte-range seeking and an Expo mobile player.',
    roleSummary:
      'Built the NestJS streaming API, sandboxed VM deciphering layer, Docker/Nginx proxy, and React Native Expo client.',
    problemSolved:
      'Enabled instant audio seeking and ad-free playback across web and mobile with MongoDB playlist caching and synced lyrics.',
    features: [
      'NestJS InnerTube backend with sandboxed Node VM & HTTP 206 byte-range audio proxy',
      'MongoDB track/playlist caching, Swagger OpenAPI docs & Docker/Nginx reverse proxy',
      'React Native (expo-av) player with Zustand state management & synced lyrics',
    ],
    allHighlights: [
      'Built a NestJS streaming backend using the YouTube InnerTube API with a sandboxed Node VM deciphering engine and an HTTP 206 Partial Content byte-range audio proxy for instant seeking.',
      'Implemented MongoDB track/playlist caching, listening history sessions, Swagger OpenAPI docs, Docker/Nginx reverse-proxy deployment, and a React Native (expo-av) player with Zustand and synced lyrics.',
    ],
    bulletColor: 'text-cyan-400',
    techStack: ['TypeScript', 'NestJS', 'MongoDB', 'React Native (Expo)', 'Zustand', 'Swagger', 'Docker', 'Nginx'],
    screenshot: {
      src: '/projects/doka.png',
      alt: 'Doka ad-free music streaming web player showing playlists, mixes, and audio controls',
      width: 1280,
      height: 800,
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
    badge: 'Student Attendance & RBAC',
    badgeClasses: 'bg-amber-500/10 border-amber-500/25 text-amber-300',
    accentClass: 'card-accent-amber',
    statusLabel: 'LIVE · VERCEL',
    statusColor: 'text-emerald-400',
    isLivePulse: true,
    tagline: 'Real-Time Role-Based Attendance Web App',
    taglineColor: 'text-amber-400',
    description:
      'Full-stack Node.js/Express and Firebase web application enabling real-time student attendance tracking with role-based access control.',
    roleSummary:
      'Built the Express/Firebase backend, role-based views, and Vercel production deployment.',
    problemSolved:
      'Streamlined batch-wise student attendance recording and session reporting with real-time database updates.',
    features: [
      'Real-time student attendance tracking with role-based access control',
      'Real-time Firebase synchronization and responsive Bootstrap views',
      'Production deployment hosted on Vercel',
    ],
    allHighlights: [
      'Built a full-stack Node.js/Express and Firebase web application enabling real-time student attendance tracking with role-based access control.',
      'Implemented real-time database synchronization, responsive Bootstrap views, and production deployment on Vercel.',
    ],
    bulletColor: 'text-amber-400',
    techStack: ['Node.js', 'Express.js', 'Firebase', 'Bootstrap'],
    screenshot: {
      src: '/projects/attendance.png',
      alt: 'Attendance Tracker web application interface with batch management and output generator',
      width: 1280,
      height: 800,
    },
    githubUrl: 'https://github.com/SidharthT-TechExpert/attendance-trackers',
    githubLabel: 'GitHub Repo',
    demoUrl: 'https://attendance-trackers.vercel.app',
    demoLabel: 'Live Demo',
    demoClasses: 'text-amber-300 bg-amber-600/15 border-amber-500/25 hover:bg-amber-600/30',
    delay: 140,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend & Mobile',
    icon: '⚛️',
    accentClass: 'card-accent-cyan',
    iconBoxClass: 'icon-box-cyan',
    pillClasses: 'bg-sky-500/[0.08] border border-sky-500/20 text-sky-300 hover:bg-sky-500/20 hover:border-sky-400/40',
    skills: ['React', 'React Native (Expo)', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zustand'],
  },
  {
    title: 'Backend & APIs',
    icon: '🟢',
    accentClass: 'card-accent-emerald',
    iconBoxClass: 'icon-box-emerald',
    pillClasses: 'bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-300 hover:bg-emerald-500/20 hover:border-emerald-400/40',
    skills: ['Node.js', 'NestJS', 'Express.js', 'REST APIs', 'Socket.io', 'WebSockets', 'Swagger'],
  },
  {
    title: 'Databases & ORM',
    icon: '🗄️',
    accentClass: 'card-accent-purple',
    iconBoxClass: 'icon-box-purple',
    pillClasses: 'bg-purple-500/[0.08] border border-purple-500/20 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400/40',
    skills: ['MongoDB', 'PostgreSQL', 'Redis', 'MySQL', 'Firebase', 'Prisma ORM'],
  },
  {
    title: 'Security & Authentication',
    icon: '🛡️',
    accentClass: 'card-accent-indigo',
    iconBoxClass: 'icon-box-indigo',
    pillClasses: 'bg-indigo-500/[0.08] border border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/20 hover:border-indigo-400/40',
    skills: ['JWT Rotation', 'Argon2id', 'RBAC', 'Helmet CSP / HSTS', 'SSRF Protections', 'Google OAuth'],
  },
  {
    title: 'Integrations & Payments',
    icon: '💳',
    accentClass: 'card-accent-blue',
    iconBoxClass: 'icon-box-blue',
    pillClasses: 'bg-blue-500/[0.08] border border-blue-500/20 text-blue-300 hover:bg-blue-500/20 hover:border-blue-400/40',
    skills: ['Razorpay', 'Twilio', 'WhatsApp API', 'Nodemailer', 'Groq AI'],
  },
  {
    title: 'Cloud & Tooling',
    icon: '🚀',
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
    subtitle: 'Concurrency & Financial Accuracy',
    summary:
      'Engineered concurrent checkout protection and automated financial reconciliation in Electro so coupon-discounted partial returns never miscalculate refunds or oversell stock.',
    points: [
      '15-minute Redis-backed inventory reservation lock per checkout session',
      'HMAC signature verification before confirming order and wallet state',
      'Proportional coupon-refund calculations across multi-item return flows',
    ],
    flow: [
      { title: 'Redis Lock', detail: '15m TTL Hold', toneClass: 'text-indigo-300' },
      { title: 'Razorpay', detail: 'HMAC Verify', toneClass: 'text-purple-300' },
      { title: 'Order / Refund', detail: 'Proportional Math', toneClass: 'text-emerald-300' },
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
    summary:
      'Moved video frame sampling to the browser and gated every media upload behind magic-byte validation, SSRF protection, and direct Cloudflare R2 presigned URLs.',
    points: [
      'Client-side 16-frame extraction avoids heavy server-side video decoding',
      'Magic-byte inspection + SSRF-aware fetches block spoofed or internal URLs',
      'Direct Cloudflare R2 presigned uploads offload binary traffic from Node.js',
    ],
    flow: [
      { title: 'Browser', detail: '16-Frame Sample', toneClass: 'text-cyan-300' },
      { title: 'API Guard', detail: 'Magic-Byte + SSRF', toneClass: 'text-indigo-300' },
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
    summary:
      'Structured multi-role enterprise and SaaS backends using NestJS default-deny guards, PostgreSQL/Prisma transactions, Redis invalidation, and Argon2id + rotating JWTs.',
    points: [
      'Default-deny NestJS guards enforcing tenant-scoped and 3/4-tier RBAC',
      'ACID PostgreSQL/Prisma workflows with Redis cache invalidation & audit snapshots',
      'Dual-mode JWT access/refresh rotation (HttpOnly cookies + SecureStore)',
    ],
    flow: [
      { title: 'RBAC Guard', detail: 'Default-Deny', toneClass: 'text-indigo-300' },
      { title: 'NestJS Domain', detail: 'ACID Txn', toneClass: 'text-purple-300' },
      { title: 'PostgreSQL', detail: '+ Redis Sync', toneClass: 'text-emerald-300' },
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
    title: 'WhatsApp / Twilio Prompts & Serverless SMTP',
    subtitle: 'Reliable Messaging Pipelines',
    summary:
      'Automated recurring user engagement with WhatsApp/Twilio workflows in Speak & Shine and built this portfolio’s rate-limited Vercel Serverless Gmail SMTP flow.',
    points: [
      'Scheduled WhatsApp daily prompts, video reminders & automated follow-ups',
      'Vercel serverless /api/contact handler with input sanitization & rate limits',
      'Nodemailer Gmail SMTP delivery with automatic sender confirmation email',
    ],
    flow: [
      { title: 'Trigger', detail: 'Cron / Form', toneClass: 'text-purple-300' },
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
    desc: 'Map domain rules, role boundaries, and failure modes first — such as tenant isolation in QuickBite and 3-portal dispatch handoffs in HireD.',
    icon: '🎯',
  },
  {
    num: '02',
    title: 'Architect',
    projectExample: 'Electro & QuickBite',
    desc: 'Design normalized schemas, ACID transactions, and concurrency guards — like Electro’s 15-minute Redis stock lock and QuickBite’s default-deny RBAC.',
    icon: '📐',
  },
  {
    num: '03',
    title: 'Build',
    projectExample: 'Speak & Shine & Doka',
    desc: 'Implement React/Expo clients alongside hardened NestJS/Express APIs — from client-side frame extraction in Speak & Shine to HTTP 206 proxies in Doka.',
    icon: '⚙️',
  },
  {
    num: '04',
    title: 'Deploy',
    projectExample: 'GCP, Railway & Vercel',
    desc: 'Ship with reverse-proxy security headers, environment isolation, and storage separation across GCP, Railway, Vercel, Docker/Nginx, and Cloudflare R2.',
    icon: '🚀',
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
