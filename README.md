# Sidharth T — Full-Stack Developer Portfolio (Angular + Node.js)

A modern, high-performance developer portfolio built with **Angular (v18 Standalone Components + SCSS)** on the frontend and **Node.js + Express + Nodemailer** on the backend.

---

## ⚡ Quick Start (Run from Root Directory)

No need to `cd` into subfolders — all scripts run directly from the root project folder:

### 1. Run Angular Frontend
```bash
npm run dev:web
```
> Starts Angular live-reload dev server on **http://localhost:4200** with `/api` proxy.

### 2. Run Backend API
```bash
npm run dev:api
```
> Starts Express server on **http://localhost:3000**.

### 3. Run Both Frontend & Backend Concurrently
```bash
npm run dev
```
> Starts both the API and Angular Web server together in a single terminal with colored logs!

### 4. Build Frontend for Production
```bash
npm run build:web
```
> Compiles optimized production bundle into `frontend/dist/frontend/browser`.

### 5. Start Production Server (Backend + Compiled Angular)
```bash
npm run start:prod
```
> Starts Node.js on **http://localhost:3000** serving the compiled Angular application.

---

## 📁 Project Structure

```
portfolio/
├── package.json                  # Root npm scripts (dev:web, dev:api, dev, build:web)
├── frontend/                     # Angular 18 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── navbar/       # Fixed glass navbar, scroll spy & mobile drawer
│   │   │   │   ├── hero/         # Intro badge, animated headline, stats counter
│   │   │   │   ├── about/        # Professional summary + profile.json card
│   │   │   │   ├── skills/       # 9 technology cards with brand-colored SVGs
│   │   │   │   ├── projects/     # Featured QuickBite card with browser mockup
│   │   │   │   ├── experience/   # What I Build (REST APIs, Auth, DB, Payments, etc.)
│   │   │   │   ├── contact/      # Reactive form with validation & signals
│   │   │   │   └── footer/       # Dynamic year & branding
│   │   │   ├── directives/       # [scrollAnimate] IntersectionObserver directive
│   │   │   ├── models/           # Typed ContactPayload & ContactResponse
│   │   │   ├── services/         # ContactService with HttpClient
│   │   │   ├── app.component.ts  # Root shell + Back to Top button
│   │   │   └── app.config.ts     # Standalone app config with provideHttpClient()
│   │   ├── styles.scss           # Design token system & global dark styles
│   │   └── index.html            # Google Fonts (Inter & JetBrains Mono)
│   ├── proxy.conf.json           # Proxy configuration for dev server
│   └── angular.json
├── backend/                      # Node.js + Express + Nodemailer API
│   ├── server.js                 # API with rate limiting & Angular static serving
│   ├── package.json
│   └── .env.example
└── README.md
```

---

Built with ❤️ by **Sidharth T** &middot; Full-Stack Developer