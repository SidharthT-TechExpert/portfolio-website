import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { ScrollReveal, SpotlightCard } from './ui/Effects';

export function About() {
  return (
    <section id="about" className="py-28 relative" aria-label="About Me">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <span className="badge-tag mb-4">01. ABOUT ME</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            Engineering Reliable <span className="gradient-heading">Backend &amp; Full-Stack Systems</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative Column */}
          <ScrollReveal delay={100} className="lg:col-span-7 space-y-6">
            <blockquote className="relative pl-5 border-l-2 py-1" style={{ borderColor: 'rgba(56,189,248,0.5)' }}>
              <p className="text-lg sm:text-xl text-slate-200 font-heading font-semibold leading-relaxed">
                Software Engineer (<span className="gradient-heading-blue font-bold">Node.js, TypeScript, PostgreSQL</span>) focused on workflow automation, API architecture, and high-integrity payment systems.
              </p>
            </blockquote>

            <div className="space-y-4 text-slate-300 text-base leading-relaxed">
              <p>
                I architect and ship production software across both{' '}
                <strong className="text-slate-100 font-semibold">React / Expo frontends</strong> and{' '}
                <strong className="text-slate-100 font-semibold">
                  NestJS / Express backend services, PostgreSQL &amp; Redis persistence, multi-tier RBAC security, and cloud infrastructure
                </strong>
                .
              </p>
              <p>
                From leading a 5-member engineering team on <strong className="text-slate-100 font-semibold">HireD TMS</strong> to reducing server media RAM by{' '}
                <strong className="text-slate-100 font-semibold">93%</strong> in <strong className="text-slate-100 font-semibold">Speak &amp; Shine</strong> and engineering Razorpay proportional coupon refunds in <strong className="text-slate-100 font-semibold">Electro</strong>, I focus on solving real operational bottlenecks.
              </p>
              <p>
                Currently, I&apos;m designing and building{' '}
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="text-sky-400 font-semibold underline underline-offset-4 decoration-sky-500/40 hover:text-sky-300 transition-colors"
                >
                  QuickBite
                </button>{' '}
                &mdash; a multi-role restaurant management platform powered by NestJS default-deny guards, tenant-scoped RBAC, PostgreSQL/Prisma ACID transactions, and React.
              </p>
            </div>

            {/* Core Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <SpotlightCard className="flex items-center gap-3.5 p-4 rounded-2xl transition-all glass-card">
                <div className="icon-box icon-box-blue">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-slate-200 font-heading">NestJS &amp; REST / WS APIs</span>
              </SpotlightCard>
              <SpotlightCard className="flex items-center gap-3.5 p-4 rounded-2xl transition-all glass-card">
                <div className="icon-box icon-box-indigo">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-slate-200 font-heading">JWT Rotation, Argon2id &amp; RBAC</span>
              </SpotlightCard>
              <SpotlightCard className="flex items-center gap-3.5 p-4 rounded-2xl transition-all glass-card">
                <div className="icon-box icon-box-emerald">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <path d="M2 10h20M6 15h4" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-slate-200 font-heading">Razorpay &amp; Refund Math</span>
              </SpotlightCard>
              <SpotlightCard className="flex items-center gap-3.5 p-4 rounded-2xl transition-all glass-card">
                <div className="icon-box icon-box-purple">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-slate-200 font-heading">GCP, AWS, R2 &amp; Vercel</span>
              </SpotlightCard>
            </div>
          </ScrollReveal>

          {/* Code Card + Education */}
          <ScrollReveal delay={200} className="lg:col-span-5 space-y-4">
            <SpotlightCard
              className="glass-card overflow-hidden shadow-2xl"
              style={{
                border: '1px solid rgba(56,189,248,0.25)',
                boxShadow: '0 0 60px rgba(56,189,248,0.1), 0 8px 32px rgba(0,0,0,0.55)',
              }}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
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
                  {'  '}<span className="code-prop">&quot;frontend&quot;</span>: [{'\n'}
                  {'    '}<span className="code-string">&quot;React&quot;</span>, <span className="code-string">&quot;Expo&quot;</span>, <span className="code-string">&quot;TypeScript&quot;</span>, <span className="code-string">&quot;Tailwind&quot;</span>{'\n'}
                  {'  '}],{'\n'}
                  {'  '}<span className="code-prop">&quot;backend&quot;</span>: [{'\n'}
                  {'    '}<span className="code-string">&quot;Node.js&quot;</span>, <span className="code-string">&quot;NestJS&quot;</span>, <span className="code-string">&quot;Express.js&quot;</span>{'\n'}
                  {'  '}],{'\n'}
                  {'  '}<span className="code-prop">&quot;databases&quot;</span>: [<span className="code-string">&quot;PostgreSQL&quot;</span>, <span className="code-string">&quot;MongoDB&quot;</span>, <span className="code-string">&quot;Redis&quot;</span>],{'\n'}
                  {'  '}<span className="code-prop">&quot;cloud&quot;</span>: [<span className="code-string">&quot;GCP&quot;</span>, <span className="code-string">&quot;AWS&quot;</span>, <span className="code-string">&quot;Cloudflare R2&quot;</span>, <span className="code-string">&quot;Vercel&quot;</span>],{'\n'}
                  {'  '}<span className="code-comment">// 🚀 Primary Active Project</span>{'\n'}
                  {'  '}<span className="code-prop">&quot;currentProject&quot;</span>: <span className="code-string">&quot;QuickBite&quot;</span>{'\n'}
                  {'}'}
                </code>
              </pre>
              <div className="px-5 py-3 flex items-center justify-between border-t border-white/[0.06] bg-sky-500/[0.06]">
                <span className="font-mono text-xs text-sky-300">&gt; Ready for collaboration_</span>
                <span className="font-mono text-xs text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 6px #34d399' }} />
                  online
                </span>
              </div>
            </SpotlightCard>

            <SpotlightCard className="glass-card p-5 border-amber-500/20">
              <div className="flex items-start gap-3.5">
                <div className="icon-box icon-box-amber">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-amber-400 font-semibold">
                    Education &middot; 2023
                  </div>
                  <div className="font-heading text-sm font-bold text-white mt-0.5">
                    Higher Secondary Certificate (Plus Two) &ndash; Computer Science
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    E.K. Nayanar Smaraka Govt. HSS, Vengad, Kannur, Kerala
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
