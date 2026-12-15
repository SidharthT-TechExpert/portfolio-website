import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { ScrollReveal, SpotlightCard } from './ui/Effects';

const PROJECT_CONTRIBUTIONS = [
  {
    project: 'HireD TMS (BuildMatrix)',
    role: 'Team Lead · 5-Member Team',
    detail: 'Authored 347 of 432 non-merge commits across 15 NestJS modules, 37 SQL migrations, 3 apps, atomic trip closure, and dual-admin billing.',
    accent: 'text-indigo-300',
  },
  {
    project: 'Speak & Shine',
    role: 'Lead Architect · 1,299 Commits',
    detail: 'Built the Express 5 async video queue, 12-frame Canvas extractor, R2 Range magic-byte + SSRF guards, Baileys WhatsApp crons, and 60s JWT refresh-grace revocation.',
    accent: 'text-purple-300',
  },
  {
    project: 'Electro',
    role: 'Solo Full-Stack · 360 Commits',
    detail: 'Implemented atomic MongoDB 15-minute stock reservations + cron expiry, Razorpay HMAC verification, proportional item refunds, Redis caching, and PDF/Excel reports.',
    accent: 'text-emerald-300',
  },
  {
    project: 'QuickBite (In Development)',
    role: 'Monorepo Architecture & Backend',
    detail: 'Authored 235 post-reset commits across the 36-model Prisma schema, NestJS tenant guards, pg_advisory_xact_lock bookings, SVG floor plan, and Next.js 15 portals.',
    accent: 'text-cyan-300',
  },
];

export function About() {
  return (
    <section id="about" className="py-14 sm:py-28 relative scroll-mt-20 sm:scroll-mt-24" aria-label="About Me">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-10 sm:mb-16">
          <span className="badge-tag mb-4">01. ABOUT ME</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            Project-Driven <span className="gradient-heading">Full-Stack Engineering</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative & Individual Contributions */}
          <ScrollReveal delay={80} className="lg:col-span-7 space-y-6">
            <blockquote className="relative pl-5 border-l-2 py-1" style={{ borderColor: 'rgba(56,189,248,0.5)' }}>
              <p className="text-lg sm:text-xl text-slate-200 font-heading font-semibold leading-relaxed">
                I&apos;m a <span className="gradient-heading-blue font-bold">Full-Stack Developer</span> focused on Node.js, NestJS, React, PostgreSQL, and MongoDB systems built and deployed end to end.
              </p>
            </blockquote>

            <div className="space-y-4 text-slate-300 text-base leading-relaxed">
              <p>
                My experience comes from independently building, leading, and deploying full-stack applications that solve real operational problems, spanning{' '}
                <strong className="text-slate-100 font-semibold">
                  API architecture, PostgreSQL &amp; Redis data modeling, multi-tier RBAC security, payment verification, and cloud deployment
                </strong>
                .
              </p>
              <p>
                Whether coordinating a 5-member student engineering team on{' '}
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="text-indigo-300 font-semibold underline underline-offset-4 decoration-indigo-400/40 hover:text-indigo-200 transition-colors"
                >
                  HireD TMS
                </button>{' '}
                or engineering transactional workflows in{' '}
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="text-sky-400 font-semibold underline underline-offset-4 decoration-sky-500/40 hover:text-sky-300 transition-colors"
                >
                  QuickBite
                </button>
                , I prioritize clean boundaries, data integrity, and predictable failure handling.
              </p>
            </div>

            {/* Individual Project Contributions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {PROJECT_CONTRIBUTIONS.map((item) => (
                <SpotlightCard key={item.project} className="glass-card p-4 space-y-1.5">
                  <div className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${item.accent}`}>
                    {item.role}
                  </div>
                  <div className="font-heading text-sm font-bold text-white">{item.project}</div>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
                </SpotlightCard>
              ))}
            </div>
          </ScrollReveal>

          {/* Code Card + Education */}
          <ScrollReveal delay={140} className="lg:col-span-5 space-y-4">
            <SpotlightCard
              className="glass-card overflow-hidden shadow-2xl"
              style={{
                border: '1px solid rgba(56,189,248,0.25)',
                boxShadow: '0 0 60px rgba(56,189,248,0.1), 0 8px 32px rgba(0,0,0,0.55)',
              }}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">developer-profile.json</span>
                <span className="w-4" />
              </div>
              <pre className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-300">
                <code>
                  {'{\n'}
                  {'  '}<span className="code-prop">&quot;name&quot;</span>: <span className="code-string">&quot;{PROFILE.name}&quot;</span>,{'\n'}
                  {'  '}<span className="code-prop">&quot;role&quot;</span>: <span className="code-string">&quot;{PROFILE.role}&quot;</span>,{'\n'}
                  {'  '}<span className="code-prop">&quot;frontend&quot;</span>: [<span className="code-string">&quot;React&quot;</span>, <span className="code-string">&quot;Expo&quot;</span>, <span className="code-string">&quot;TypeScript&quot;</span>],{'\n'}
                  {'  '}<span className="code-prop">&quot;backend&quot;</span>: [<span className="code-string">&quot;Node.js&quot;</span>, <span className="code-string">&quot;NestJS&quot;</span>, <span className="code-string">&quot;Express.js&quot;</span>],{'\n'}
                  {'  '}<span className="code-prop">&quot;databases&quot;</span>: [<span className="code-string">&quot;PostgreSQL&quot;</span>, <span className="code-string">&quot;MongoDB&quot;</span>, <span className="code-string">&quot;Redis&quot;</span>],{'\n'}
                  {'  '}<span className="code-prop">&quot;cloud&quot;</span>: [<span className="code-string">&quot;GCP&quot;</span>, <span className="code-string">&quot;AWS&quot;</span>, <span className="code-string">&quot;Cloudflare R2&quot;</span>, <span className="code-string">&quot;Vercel&quot;</span>],{'\n'}
                  {'  '}<span className="code-prop">&quot;currentProject&quot;</span>: <span className="code-string">&quot;QuickBite&quot;</span>{'\n'}
                  {'}'}
                </code>
              </pre>
              <div className="px-5 py-3 flex items-center justify-between border-t border-white/[0.06] bg-sky-500/[0.06]">
                <span className="font-mono text-xs text-sky-300">&gt; {PROFILE.location}</span>
                <span className="font-mono text-xs text-emerald-400 flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                    style={{ boxShadow: '0 0 6px #34d399' }}
                    aria-hidden="true"
                  />
                  remote ready
                </span>
              </div>
            </SpotlightCard>

            <SpotlightCard className="glass-card p-5 border-indigo-500/20">
              <div className="flex items-start gap-3.5">
                <div className="icon-box icon-box-indigo" aria-hidden="true">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-indigo-300 font-semibold">
                    Education &middot; 2023
                  </div>
                  <div className="font-heading text-sm font-bold text-white mt-0.5">
                    Higher Secondary Certificate (Plus Two) &ndash; Computer Science
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    E.K. Nayanar Smaraka Government Higher Secondary School, Vengad, Kannur, Kerala
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
