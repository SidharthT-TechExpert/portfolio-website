import { useState, type MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';

export function About() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleContactJump = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('contact');
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 lg:py-24 xl:py-28 border-t border-outline-variant scroll-mt-16"
      aria-label="About and Profile"
    >
      {/* Subtle Midnight Sunset Left-Side Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 45% 65% at 12% 45%, rgba(182, 109, 82, 0.10), rgba(215, 160, 119, 0.025) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:items-start">
        {/* Left Column: Sticky Compact Identity Panel */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md lg:sticky lg:top-24">
          <span data-reveal className="font-label text-label-md uppercase tracking-widest text-primary">
            03 / PROFILE
          </span>

          <div
            data-reveal
            data-reveal-delay="1"
            className="bg-surface-container border border-outline-variant p-gutter-md sm:p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg"
          >
            <div className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
                  ST / IDENTITY
                </span>
                <h2 className="font-display text-[clamp(2.1rem,4vw,3.5rem)] leading-none text-on-surface pt-gutter-xs whitespace-nowrap">
                  {PROFILE.name}
                </h2>
                <span className="font-body text-body-md text-primary pt-gutter-xs">
                  Backend-first. Product-minded.
                </span>
              </div>

              <svg
                viewBox="0 0 80 80"
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 shrink-0"
                role="img"
                aria-label="Orbital profile mark"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  fill="none"
                  stroke="rgba(241,236,227,0.10)"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                <ellipse
                  cx="40"
                  cy="40"
                  rx="32"
                  ry="12"
                  transform="rotate(-14 40 40)"
                  fill="none"
                  stroke="rgba(233,193,122,0.34)"
                  strokeWidth="1"
                />
                <ellipse
                  cx="40"
                  cy="40"
                  rx="22"
                  ry="8.5"
                  transform="rotate(16 40 40)"
                  fill="none"
                  stroke="rgba(241,236,227,0.18)"
                  strokeWidth="1"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="8"
                  fill="#0C0C0E"
                  stroke="rgba(241,236,227,0.28)"
                  strokeWidth="1"
                />
                <circle cx="40" cy="40" r="2" fill="#D7A077" fillOpacity="0.85" />
                <circle
                  cx="67"
                  cy="29"
                  r="6.5"
                  fill="none"
                  stroke="#D7A077"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />
                <circle cx="67" cy="29" r="2.75" fill="#E9C17A" />
              </svg>
            </div>

            <dl className="divide-y divide-outline-variant border-y border-outline-variant">
              <div className="py-gutter-sm sm:py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-gutter-md">
                <dt className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant">
                  LOCATION
                </dt>
                <dd className="font-body text-body-md text-on-surface sm:text-right">
                  {PROFILE.location}
                </dd>
              </div>
              <div className="py-gutter-sm sm:py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-gutter-md">
                <dt className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant">
                  AVAILABILITY
                </dt>
                <dd className="inline-flex items-center gap-gutter-xs font-body text-body-md text-primary sm:text-right">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.availability}</span>
                </dd>
              </div>
              <div className="py-gutter-sm sm:py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-gutter-md">
                <dt className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant">
                  BUILDING
                </dt>
                <dd className="font-body text-body-md text-on-surface sm:text-right">
                  {PROFILE.building}
                </dd>
              </div>
              <div className="py-gutter-sm sm:py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-gutter-md">
                <dt className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant">
                  APPROACH
                </dt>
                <dd className="font-body text-body-md text-on-surface sm:text-right">
                  {PROFILE.approach}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                aria-live="polite"
                onClick={handleCopyEmail}
                className={`font-label text-label-sm tracking-wide transition-colors duration-state-change cursor-pointer ${
                  copied ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {copied ? 'COPIED ✓' : PROFILE.email}
              </button>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="font-label text-label-sm uppercase tracking-widest text-primary hover:text-on-surface transition-colors duration-state-change"
              >
                RESUME PDF &#8599;
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Intro, Leadership, Focus, Stack, Education & Links */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg lg:pt-8">
          <div data-reveal className="flex flex-col gap-gutter-sm">
            <p className="font-body text-body-lg text-on-surface max-w-prose leading-relaxed text-pretty">
              I build backend systems, APIs, and practical web applications with a focus on
              reliability, performance, and clean architecture.
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose leading-relaxed text-pretty">
              From transaction-safe inventory to real-time fleet sync and AI messaging workflows.
            </p>
          </div>

          {/* Team Leadership & Ownership Highlight */}
          <div
            data-reveal
            data-reveal-delay="1"
            className="bg-surface-container border border-outline-variant border-l-2 border-l-primary p-gutter-md sm:p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                LEADERSHIP &amp; OWNERSHIP &middot; TEAM LEAD &mdash; HIRED TMS
              </span>
              <h3 className="font-display text-[clamp(1.75rem,3.2vw,3rem)] text-on-surface leading-tight">
                5 developers &middot; 15 NestJS modules
              </h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-xs font-body text-body-sm text-on-surface-variant">
              <li>&middot; Admin and B2B React portals</li>
              <li>&middot; Expo mobile application</li>
              <li>&middot; 37 PostgreSQL migrations &amp; R2 KYC</li>
              <li>&middot; Atomic trip &amp; wallet transactions</li>
            </ul>
          </div>

          {/* Engineering Focus & Technical Foundation */}
          <div
            data-reveal
            data-reveal-delay="2"
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg border-t border-outline-variant pt-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                ENGINEERING FOCUS
              </span>
              <ul className="flex flex-col gap-1 font-body text-body-sm text-on-surface-variant">
                <li>&middot; Backend &amp; API architecture</li>
                <li>&middot; Database tuning &amp; caching</li>
                <li>&middot; Transaction &amp; payment integrity</li>
                <li>&middot; Real-time sync &amp; full-stack apps</li>
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase tracking-widest text-primary">
                TECHNICAL FOUNDATION
              </span>
              <dl className="flex flex-col gap-gutter-md font-body text-body-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-label-sm uppercase tracking-widest text-on-surface">
                    BACKEND
                  </dt>
                  <dd className="text-on-surface-variant">
                    Node.js, NestJS, Express.js, TypeScript
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-label-sm uppercase tracking-widest text-on-surface">
                    DATA &amp; FRONTEND
                  </dt>
                  <dd className="text-on-surface-variant">
                    PostgreSQL, MongoDB, Redis, Prisma, React, Next.js, Tailwind CSS
                  </dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-label-sm uppercase tracking-widest text-on-surface">
                    INFRASTRUCTURE
                  </dt>
                  <dd className="text-on-surface-variant">
                    Docker, Nginx, Cloudflare, GitHub Actions
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Education & Direct Actions */}
          <div
            data-reveal
            data-reveal-delay="3"
            className="divide-y divide-outline-variant border-y border-outline-variant"
          >
            <div className="py-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
                EDUCATION
              </span>
              <span className="font-body text-body-md text-on-surface">
                Higher Secondary Certificate &mdash; Computer Science &middot; Kerala Board | 2023
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                E.K. Nayanar Smaraka Government HSS, Vengad, Kannur.
              </span>
            </div>

            <div className="py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs border-b border-on-surface/40 pb-gutter-xs font-label text-label-sm uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change"
                >
                  <span>GITHUB &#8599;</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs border-b border-on-surface/40 pb-gutter-xs font-label text-label-sm uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change"
                >
                  <span>LINKEDIN &#8599;</span>
                </a>
              </div>
              <a
                href="#contact"
                onClick={handleContactJump}
                className="inline-flex items-center gap-gutter-xs border-b border-primary/60 pb-gutter-xs font-label text-label-sm uppercase tracking-widest text-primary hover:border-on-surface hover:text-on-surface transition-colors duration-state-change ease-state-change"
              >
                <span>GET IN TOUCH &#8599;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
