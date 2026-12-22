# Sidharth T — Full-Stack Developer Portfolio

Modern developer portfolio built with **React + TypeScript + Vite + Tailwind CSS + Three.js**, featuring a **Vercel Serverless Contact API** powered by **Nodemailer (Gmail SMTP)** with zero separate backend server.

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` (already configured locally) and set your Gmail App Password:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-sender-email@gmail.com
SMTP_PASS=your-16-char-app-password
CONTACT_TO_EMAIL=your-destination-email@gmail.com
```
> When deploying to **Vercel**, add `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `CONTACT_TO_EMAIL` in **Project Settings → Environment Variables**.

### 3. Run Development Server (Frontend + `/api/contact`)
```bash
npm run dev
```
> Starts Vite on **http://localhost:5173** with built-in `/api/contact` middleware so the contact form sends real emails locally too.

### 4. Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
portfolio/
├── api/
│   └── contact.js                 # Vercel Serverless Function (Nodemailer Gmail SMTP + auto-reply)
├── public/
│   └── favicon.ico                # App icon
├── src/
│   ├── components/
│   │   ├── ui/Effects.tsx         # ScrollReveal, SpotlightCard, MagneticButton/Link, SVG icons
│   │   ├── CustomCursor.tsx       # Interactive dual-layer cursor
│   │   ├── ThreeBackground.tsx    # Three.js constellation & wireframe backdrop
│   │   ├── Navbar.tsx             # Floating glass pill navbar with scroll spy
│   │   ├── Hero.tsx               # Typewriter headline, interactive terminal & counters
│   │   ├── About.tsx              # Summary, developer-profile.json & education card
│   │   ├── Projects.tsx           # QuickBite, HireD TMS, Speak & Shine, Electro
│   │   ├── Integrations.tsx       # Razorpay & Nodemailer/WhatsApp architecture cards
│   │   ├── Skills.tsx             # 6 technical skill categories
│   │   ├── Workflow.tsx           # 4-step workflow & tooling ecosystem cloud
│   │   ├── Contact.tsx            # Validated contact form, copy email & social links
│   │   └── Footer.tsx             # Dynamic year & social links
│   ├── data/
│   │   └── portfolio.ts           # Resume-synced portfolio content
│   ├── hooks/
│   │   └── usePortfolioEffects.ts # Anime.js scroll reveal, spotlight, magnetic & smooth scroll
│   ├── services/
│   │   └── contactService.ts      # Fetch client for POST /api/contact
│   ├── types/
│   │   └── portfolio.ts           # TypeScript interfaces
│   ├── App.tsx                    # Root shell + Back to Top button
│   ├── main.tsx                   # React 19 entry point
│   └── index.css                  # Tailwind CSS + obsidian glass & spotlight styles
├── .env.example                   # SMTP environment variable template
├── index.html                     # Root HTML with Inter, Plus Jakarta Sans & JetBrains Mono
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                    # Vercel SPA + /api/* routing
└── vite.config.ts                 # Vite config with /api/contact dev middleware
```

---

Built by **Sidharth T** &middot; [sidhartht.online](https://sidhartht.online)
