import { useEffect, useState, type MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { HERO_GLOW_STYLES, scrollToSection } from '../hooks/usePortfolioEffects';
import { GitHubIcon, MagneticLink, ScrollReveal, SpotlightCard } from './ui/Effects';

type TerminalTab = 'profile' | 'stack' | 'quickbite';

export function Hero() {
  const [activeTab, setActiveTab] = useState<TerminalTab>('profile');
  const [displayedRole, setDisplayedRole] = useState(PROFILE.role);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayedRole(PROFILE.role);
      return;
    }

    let currentRoleIndex = 0;
    let charIndex = PROFILE.headlineRoles[0].length;
    let isDeleting = true;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const fullRole = PROFILE.headlineRoles[currentRoleIndex];

      if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1);
      } else {
        charIndex = Math.min(fullRole.length, charIndex + 1);
      }

      setDisplayedRole(fullRole.slice(0, charIndex));

      let delay = isDeleting ? 45 : 90;
      if (!isDeleting && charIndex === fullRole.length) {
        isDeleting = true;
        delay = 1900;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        currentRoleIndex = (currentRoleIndex + 1) % PROFILE.headlineRoles.length;
        delay = 360;
      }

      timeoutId = setTimeout(tick, delay);
    };

    timeoutId = setTimeout(tick, 1800);
    return () => clearTimeout(timeoutId);
  }, []);

  const handleScrollLink = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    scrollToSection(targetId);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 overflow-hidden bg-grid-pattern"
      aria-label="Hero section"
    >
      {/* Subtle Ambient Glows */}
      <div
        className="hidden sm:block absolute top-1/4 -left-48 w-[26rem] h-[26rem] rounded-full blur-3xl pointer-events-none"
        style={HERO_GLOW_STYLES[0]}
        aria-hidden="true"
      />
      <div
        className="hidden sm:block absolute bottom-1/4 -right-48 w-[26rem] h-[26rem] rounded-full blur-3xl pointer-events-none"
        style={HERO_GLOW_STYLES[1]}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          {/* LEFT: Identity, Plain-English Value & Recruiter CTAs */}
          <div className="flex flex-col items-start w-full">
            <ScrollReveal delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-5 sm:mb-7 relative overflow-hidden bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 max-w-full">
                <span className="relative flex h-2 w-2 flex-shrink-0" aria-hidden="true">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="truncate">{PROFILE.availability} &middot; Building QuickBite</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={40}>
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.25rem] font-black text-white tracking-tight leading-[1.08] mb-3 sm:mb-4 glow-text">
                Hi, I&apos;m <span className="gradient-heading block sm:inline">{PROFILE.name}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="mb-4 sm:mb-5 space-y-1.5">
                <div className="min-h-[2rem] sm:min-h-[2.5rem] flex items-center gap-2 text-lg sm:text-2xl font-mono text-slate-200 font-semibold">
                  <span className="text-indigo-400 font-bold" aria-hidden="true">
                    &gt;
                  </span>
                  <span className="text-indigo-300">{displayedRole}</span>
                  <span
                    className="w-2 sm:w-2.5 h-5 sm:h-6 bg-indigo-400 inline-block motion-safe:animate-pulse rounded-sm"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-mono text-xs sm:text-sm text-slate-400 tracking-wide">
                  {PROFILE.subRole} &middot; {PROFILE.focusLine}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="space-y-2 max-w-xl mb-7 sm:mb-8">
                <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
                  {PROFILE.heroPlainSummary}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{PROFILE.heroBio}</p>
              </div>
            </ScrollReveal>

            {/* Primary Recruiter CTAs (Semantic Anchors) */}
            <ScrollReveal delay={160} className="w-full">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full mb-5">
                <MagneticLink
                  href="#projects"
                  onClick={(e) => handleScrollLink(e, 'projects')}
                  strength={12}
                  className="btn-primary group justify-center"
                >
                  <span className="relative z-10">View Featured Projects</span>
                  <svg
                    className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </MagneticLink>

                <MagneticLink
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  strength={12}
                  className="btn-secondary justify-center border-indigo-400/35 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-100"
                >
                  <svg
                    className="w-4 h-4 text-indigo-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download Resume</span>
                </MagneticLink>

                <MagneticLink
                  href="#contact"
                  onClick={(e) => handleScrollLink(e, 'contact')}
                  strength={12}
                  className="btn-secondary justify-center"
                >
                  Let&apos;s Connect
                </MagneticLink>
              </div>

              {/* Direct Recruiter Profile Links */}
              <div className="flex flex-wrap items-center gap-3 mb-9 text-xs font-mono">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-indigo-400/40 transition-colors"
                >
                  <span className="text-sky-400 font-bold" aria-hidden="true">
                    in
                  </span>
                  <span>LinkedIn Profile</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:border-indigo-400/40 transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5 text-slate-300" />
                  <span>GitHub</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Snapshot Cards */}
            <ScrollReveal delay={200} className="w-full">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full pt-6 border-t border-white/[0.07]">
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-indigo-400 font-semibold uppercase tracking-widest mb-1">
                    Primary Role
                  </div>
                  <div className="text-slate-100 font-bold text-xs sm:text-sm font-heading">Full-Stack Dev</div>
                </SpotlightCard>
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-cyan-400 font-semibold uppercase tracking-widest mb-1">
                    Focus Area
                  </div>
                  <div className="text-slate-100 font-bold text-xs sm:text-sm font-heading">Backend &amp; APIs</div>
                </SpotlightCard>
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-purple-400 font-semibold uppercase tracking-widest mb-1">
                    Core Stack
                  </div>
                  <div className="text-slate-100 font-bold text-xs sm:text-sm font-heading">MERN · NestJS</div>
                </SpotlightCard>
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-emerald-400 font-semibold uppercase tracking-widest mb-1">
                    Availability
                  </div>
                  <div className="font-bold text-xs sm:text-sm text-emerald-300 font-heading">Remote Ready</div>
                </SpotlightCard>
              </div>
            </ScrollReveal>
          </div>

          {/* RIGHT: Interactive Multi-Tab Terminal & Verifiable Metrics */}
          <ScrollReveal delay={120} className="flex flex-col gap-4 w-full">
            <SpotlightCard
              className="glass-card overflow-hidden relative shadow-2xl"
              style={{
                border: '1px solid rgba(99,102,241,0.28)',
                boxShadow: '0 0 50px rgba(99,102,241,0.12), 0 12px 36px rgba(0,0,0,0.65)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-2.5 border-b border-white/[0.07] bg-black/30 gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2" aria-hidden="true">
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-emerald-500/80" />
                </div>

                <div className="flex items-center gap-1" role="tablist" aria-label="Developer profile tabs">
                  {(['profile', 'stack', 'quickbite'] as TerminalTab[]).map((tab) => {
                    const labels: Record<TerminalTab, string> = {
                      profile: 'profile.ts',
                      stack: 'stack.json',
                      quickbite: 'quickbite.ts',
                    };
                    const isActive = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        id={`hero-tab-${tab}`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`hero-panel-${tab}`}
                        onClick={() => setActiveTab(tab)}
                        className={`px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-mono transition-all ${
                          isActive
                            ? 'bg-indigo-500/20 text-indigo-200 font-semibold border border-indigo-500/40'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {labels[tab]}
                      </button>
                    );
                  })}
                </div>

                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 hidden sm:inline">
                  &#9679; ready
                </span>
              </div>

              <div id={`hero-panel-${activeTab}`} role="tabpanel" aria-labelledby={`hero-tab-${activeTab}`}>
                {activeTab === 'profile' && (
                  <pre className="p-4 sm:p-6 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-slate-300">
                    <code>
                      <span className="code-keyword">const</span> <span className="code-var">developer</span> = {'{\n'}
                      {'  '}<span className="code-prop">name</span>:        <span className="code-string">&quot;{PROFILE.name}&quot;</span>,{'\n'}
                      {'  '}<span className="code-prop">role</span>:        <span className="code-string">&quot;{PROFILE.role}&quot;</span>,{'\n'}
                      {'  '}<span className="code-prop">focus</span>:       <span className="code-string">&quot;MERN, NestJS &amp; API Architecture&quot;</span>,{'\n'}
                      {'  '}<span className="code-prop">building</span>:    <span className="code-string">&quot;QuickBite (In Development)&quot;</span>,{'\n'}
                      {'  '}<span className="code-prop">location</span>:    <span className="code-string">&quot;Kannur, India · Remote Ready&quot;</span>,{'\n'}
                      {'  '}<span className="code-prop">email</span>:       <span className="code-string">&quot;{PROFILE.email}&quot;</span>{'\n'}
                      {'}'};
                    </code>
                  </pre>
                )}

                {activeTab === 'stack' && (
                  <pre className="p-4 sm:p-6 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-slate-300">
                    <code>
                      {'{\n'}
                      {'  '}<span className="code-prop">&quot;frontend&quot;</span>:  [<span className="code-string">&quot;React&quot;</span>, <span className="code-string">&quot;Expo&quot;</span>, <span className="code-string">&quot;TypeScript&quot;</span>, <span className="code-string">&quot;Tailwind&quot;</span>],{'\n'}
                      {'  '}<span className="code-prop">&quot;backend&quot;</span>:   [<span className="code-string">&quot;Node.js&quot;</span>, <span className="code-string">&quot;NestJS&quot;</span>, <span className="code-string">&quot;Express.js&quot;</span>],{'\n'}
                      {'  '}<span className="code-prop">&quot;database&quot;</span>:  [<span className="code-string">&quot;PostgreSQL&quot;</span>, <span className="code-string">&quot;MongoDB&quot;</span>, <span className="code-string">&quot;Redis&quot;</span>, <span className="code-string">&quot;Prisma&quot;</span>],{'\n'}
                      {'  '}<span className="code-prop">&quot;security&quot;</span>:  [<span className="code-string">&quot;JWT Rotation&quot;</span>, <span className="code-string">&quot;Argon2id&quot;</span>, <span className="code-string">&quot;RBAC&quot;</span>],{'\n'}
                      {'  '}<span className="code-prop">&quot;cloud&quot;</span>:     [<span className="code-string">&quot;GCP&quot;</span>, <span className="code-string">&quot;AWS&quot;</span>, <span className="code-string">&quot;Cloudflare R2&quot;</span>, <span className="code-string">&quot;Vercel&quot;</span>]{'\n'}
                      {'}'}
                    </code>
                  </pre>
                )}

                {activeTab === 'quickbite' && (
                  <pre className="p-4 sm:p-6 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-slate-300">
                    <code>
                      <span className="code-keyword">interface</span> <span className="code-var">QuickBitePlatform</span> {'{\n'}
                      {'  '}<span className="code-prop">roles</span>:       [<span className="code-string">&quot;Admin&quot;</span>, <span className="code-string">&quot;Owner&quot;</span>, <span className="code-string">&quot;Manager&quot;</span>, <span className="code-string">&quot;Staff&quot;</span>];{'\n'}
                      {'  '}<span className="code-prop">security</span>:    <span className="code-string">&quot;Default-Deny NestJS Guards + Tenant RBAC&quot;</span>;{'\n'}
                      {'  '}<span className="code-prop">database</span>:    <span className="code-string">&quot;PostgreSQL + Prisma ACID + Redis TTL&quot;</span>;{'\n'}
                      {'  '}<span className="code-prop">status</span>:      <span className="code-string">&quot;In Development (Private Repo)&quot;</span>;{'\n'}
                      {'}'}
                    </code>
                  </pre>
                )}
              </div>

              <div className="px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border-t border-white/[0.06] bg-indigo-500/[0.07]">
                <span className="font-mono text-[11px] sm:text-xs text-indigo-300">&gt; Open to Full-Stack &amp; Backend roles_</span>
                <span className="font-mono text-[11px] sm:text-xs text-emerald-400 flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                    style={{ boxShadow: '0 0 6px #34d399' }}
                    aria-hidden="true"
                  />
                  available
                </span>
              </div>
            </SpotlightCard>

            {/* Substantiated Metrics Row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <SpotlightCard className="glass-card p-3 sm:p-4 text-center border-indigo-500/20">
                <div className="font-heading text-lg sm:text-2xl font-black text-white mb-0.5">6</div>
                <div className="font-mono text-[9px] sm:text-[10px] text-indigo-300 uppercase tracking-wider">
                  Featured Projects
                </div>
              </SpotlightCard>
              <SpotlightCard className="glass-card p-3 sm:p-4 text-center border-purple-500/20">
                <div className="font-heading text-lg sm:text-2xl font-black text-white mb-0.5">5-Dev</div>
                <div className="font-mono text-[9px] sm:text-[10px] text-purple-300 uppercase tracking-wider">
                  Team Lead (HireD)
                </div>
              </SpotlightCard>
              <SpotlightCard className="glass-card p-3 sm:p-4 text-center border-emerald-500/20">
                <div className="font-heading text-lg sm:text-2xl font-black text-emerald-300 mb-0.5">Remote</div>
                <div className="font-mono text-[9px] sm:text-[10px] text-emerald-400 uppercase tracking-wider">
                  Available Now
                </div>
              </SpotlightCard>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Semantic Anchor Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => handleScrollLink(e, 'about')}
        aria-label="Scroll to about section"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity group"
      >
        <span className="font-mono text-[10px] text-slate-400 tracking-widest">SCROLL</span>
        <div className="w-5 h-8 rounded-full border border-slate-500/50 flex items-start justify-center pt-1.5 group-hover:border-indigo-500/60 transition-colors">
          <div className="w-1 h-2 rounded-full bg-indigo-400 motion-safe:animate-bounce" />
        </div>
      </a>
    </section>
  );
}
