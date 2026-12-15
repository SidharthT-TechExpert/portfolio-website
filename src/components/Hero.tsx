import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { PROFILE } from '../data/portfolio';
import { HERO_GLOW_STYLES, scrollToSection } from '../hooks/usePortfolioEffects';
import { MagneticButton, ScrollReveal, SpotlightCard } from './ui/Effects';

type TerminalTab = 'profile' | 'stack' | 'quickbite';

export function Hero() {
  const [activeTab, setActiveTab] = useState<TerminalTab>('profile');
  const [displayedRole, setDisplayedRole] = useState('');
  const projectCountRef = useRef<HTMLDivElement | null>(null);
  const apiCountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let currentRoleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const fullRole = PROFILE.headlineRoles[currentRoleIndex];

      if (isDeleting) {
        charIndex = Math.max(0, charIndex - 1);
      } else {
        charIndex = Math.min(fullRole.length, charIndex + 1);
      }

      const nextText = fullRole.slice(0, charIndex);
      setDisplayedRole(nextText);

      let delay = isDeleting ? 45 : 95;
      if (!isDeleting && charIndex === fullRole.length) {
        isDeleting = true;
        delay = 1800;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        currentRoleIndex = (currentRoleIndex + 1) % PROFILE.headlineRoles.length;
        delay = 380;
      }

      timeoutId = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const counterObj = { projects: 0, apis: 0 };
    const anim = animate(counterObj, {
      projects: 6,
      apis: 20,
      duration: 2200,
      delay: 450,
      ease: 'outExpo',
      onUpdate: () => {
        if (projectCountRef.current) {
          projectCountRef.current.innerText = `${Math.round(counterObj.projects)}+`;
        }
        if (apiCountRef.current) {
          apiCountRef.current.innerText = `${Math.round(counterObj.apis)}+`;
        }
      },
    });

    return () => {
      if (anim && typeof anim.pause === 'function') {
        anim.pause();
      }
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 overflow-hidden bg-grid-pattern"
      aria-label="Hero section"
    >
      {/* Ambient Glows */}
      <div
        className="absolute top-1/4 -left-48 w-[24rem] sm:w-[30rem] h-[24rem] sm:h-[30rem] rounded-full blur-3xl pointer-events-none animate-float-slow"
        style={HERO_GLOW_STYLES[0]}
      />
      <div
        className="absolute bottom-1/4 -right-48 w-[24rem] sm:w-[30rem] h-[24rem] sm:h-[30rem] rounded-full blur-3xl pointer-events-none animate-float-delayed"
        style={HERO_GLOW_STYLES[1]}
      />
      <div
        className="absolute top-2/3 left-1/3 w-48 sm:w-64 h-48 sm:h-64 rounded-full blur-3xl pointer-events-none animate-float-fast"
        style={HERO_GLOW_STYLES[2]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          {/* LEFT: Headline & CTA */}
          <div className="flex flex-col items-start w-full">
            <ScrollReveal delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 sm:mb-8 relative overflow-hidden bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 max-w-full">
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="truncate">Open to Remote Opportunities &middot; Building QuickBite</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] sm:leading-[1.08] mb-4 sm:mb-5 glow-text">
                Hi, I&apos;m <span className="gradient-heading block sm:inline">{PROFILE.name}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="h-9 sm:h-12 flex items-center gap-2 text-lg sm:text-2xl font-mono text-slate-300 font-medium mb-5 sm:mb-6">
                <span className="text-indigo-400 font-bold">&gt;</span>
                <span className="text-indigo-300 font-semibold">{displayedRole}</span>
                <span className="w-2 sm:w-2.5 h-5 sm:h-7 bg-indigo-400 inline-block animate-pulse rounded-sm" />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="text-sm sm:text-lg text-slate-400 leading-relaxed max-w-xl mb-8 sm:mb-10">
                Software Engineer (<span className="text-slate-100 font-semibold">Node.js</span>,{' '}
                <span className="text-slate-100 font-semibold">NestJS</span>,{' '}
                <span className="text-slate-100 font-semibold">PostgreSQL</span>,{' '}
                <span className="text-slate-100 font-semibold">React</span>) focused on backend &amp; API architecture,
                workflow automation, and secure payment systems.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400} className="w-full sm:w-auto">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-14">
                <MagneticButton
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  strength={18}
                  className="btn-primary group w-full sm:w-auto text-center justify-center"
                >
                  <span>View Featured Projects</span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform inline"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </MagneticButton>
                <MagneticButton
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  strength={18}
                  className="btn-secondary w-full sm:w-auto text-center justify-center"
                >
                  Let&apos;s Connect
                </MagneticButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={500} className="w-full">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full pt-6 sm:pt-8 border-t border-white/[0.07]">
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-indigo-400 font-semibold uppercase tracking-widest mb-0.5 sm:mb-1">
                    Focus
                  </div>
                  <div className="text-slate-200 font-bold text-xs sm:text-sm font-heading">Backend &amp; API</div>
                </SpotlightCard>
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-amber-400 font-semibold uppercase tracking-widest mb-0.5 sm:mb-1">
                    Building
                  </div>
                  <div className="text-slate-200 font-bold text-xs sm:text-sm font-heading truncate">QuickBite 🚀</div>
                </SpotlightCard>
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-purple-400 font-semibold uppercase tracking-widest mb-0.5 sm:mb-1">
                    Core Stack
                  </div>
                  <div className="text-slate-200 font-bold text-xs sm:text-sm font-heading">React &middot; NestJS</div>
                </SpotlightCard>
                <SpotlightCard className="stat-card p-3 sm:p-4">
                  <div className="font-mono text-[10px] text-emerald-400 font-semibold uppercase tracking-widest mb-0.5 sm:mb-1">
                    Status
                  </div>
                  <div className="font-bold text-xs sm:text-sm gradient-heading-amber font-heading">Available ✦</div>
                </SpotlightCard>
              </div>
            </ScrollReveal>
          </div>

          {/* RIGHT: Interactive Multi-Tab Terminal & Metrics */}
          <ScrollReveal delay={200} className="flex flex-col gap-4 w-full">
            <SpotlightCard
              className="glass-card overflow-hidden relative shadow-2xl"
              style={{
                border: '1px solid rgba(99,102,241,0.28)',
                boxShadow: '0 0 60px rgba(99,102,241,0.14), 0 12px 36px rgba(0,0,0,0.65)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between px-3 sm:px-4 py-2.5 border-b border-white/[0.07] bg-black/30 gap-2">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-emerald-500/80" />
                </div>

                <div className="flex items-center gap-1">
                  {(['profile', 'stack', 'quickbite'] as TerminalTab[]).map((tab) => {
                    const labels: Record<TerminalTab, string> = {
                      profile: 'profile.ts',
                      stack: 'stack.json',
                      quickbite: 'quickbite.ts',
                    };
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-mono transition-all ${
                          activeTab === tab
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
                  &#9679; live
                </span>
              </div>

              {activeTab === 'profile' && (
                <pre className="p-4 sm:p-6 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-slate-300">
                  <code>
                    <span className="code-keyword">const</span> <span className="code-var">developer</span> = {'{\n'}
                    {'  '}<span className="code-prop">name</span>:        <span className="code-string">&quot;Sidharth T&quot;</span>,{'\n'}
                    {'  '}<span className="code-prop">role</span>:        <span className="code-string">&quot;Full Stack Developer&quot;</span>,{'\n'}
                    {'  '}<span className="code-prop">focus</span>:       <span className="code-string">&quot;Backend &amp; API Architecture&quot;</span>,{'\n'}
                    {'  '}<span className="code-prop">current</span>:     <span className="code-string">&quot;QuickBite · Multi-Role SaaS&quot;</span>,{'\n'}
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
                    {'  '}<span className="code-prop">&quot;database&quot;</span>:  [<span className="code-string">&quot;PostgreSQL&quot;</span>, <span className="code-string">&quot;Prisma&quot;</span>, <span className="code-string">&quot;MongoDB&quot;</span>, <span className="code-string">&quot;Redis&quot;</span>],{'\n'}
                    {'  '}<span className="code-prop">&quot;security&quot;</span>:  [<span className="code-string">&quot;JWT Rotation&quot;</span>, <span className="code-string">&quot;Argon2id&quot;</span>, <span className="code-string">&quot;Multi-Tier RBAC&quot;</span>],{'\n'}
                    {'  '}<span className="code-prop">&quot;cloud&quot;</span>:     [<span className="code-string">&quot;GCP&quot;</span>, <span className="code-string">&quot;AWS&quot;</span>, <span className="code-string">&quot;Cloudflare R2&quot;</span>, <span className="code-string">&quot;Vercel&quot;</span>]{'\n'}
                    {'}'}
                  </code>
                </pre>
              )}

              {activeTab === 'quickbite' && (
                <pre className="p-4 sm:p-6 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto text-slate-300">
                  <code>
                    <span className="code-keyword">interface</span> <span className="code-var">QuickBitePlatform</span> {'{\n'}
                    {'  '}<span className="code-prop">roles</span>:        [<span className="code-string">&quot;Admin&quot;</span>, <span className="code-string">&quot;Owner&quot;</span>, <span className="code-string">&quot;Manager&quot;</span>, <span className="code-string">&quot;Staff&quot;</span>];{'\n'}
                    {'  '}<span className="code-prop">security</span>:     <span className="code-string">&quot;Default-Deny NestJS Guards + Tenant RBAC&quot;</span>;{'\n'}
                    {'  '}<span className="code-prop">persistence</span>:  <span className="code-string">&quot;PostgreSQL + Prisma ACID + Redis TTL&quot;</span>;{'\n'}
                    {'  '}<span className="code-prop">realtime</span>:     <span className="code-string">&quot;React + WebSockets&quot;</span>;{'\n'}
                    {'}'}
                  </code>
                </pre>
              )}

              <div className="px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border-t border-white/[0.06] bg-indigo-500/[0.07]">
                <span className="font-mono text-[11px] sm:text-xs text-indigo-300">&gt; Ready for collaboration_</span>
                <span className="font-mono text-[11px] sm:text-xs text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 6px #34d399' }} />
                  online
                </span>
              </div>
            </SpotlightCard>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <SpotlightCard className="glass-card p-3 sm:p-4 text-center border-indigo-500/20">
                <div ref={projectCountRef} className="font-heading text-xl sm:text-2xl font-black text-white mb-0.5">
                  6+
                </div>
                <div className="font-mono text-[9px] sm:text-[10px] text-indigo-400 uppercase tracking-wider">
                  Flagship Systems
                </div>
              </SpotlightCard>
              <SpotlightCard className="glass-card p-3 sm:p-4 text-center border-purple-500/20">
                <div ref={apiCountRef} className="font-heading text-xl sm:text-2xl font-black text-white mb-0.5">
                  20+
                </div>
                <div className="font-mono text-[9px] sm:text-[10px] text-purple-400 uppercase tracking-wider">
                  Modules &amp; APIs
                </div>
              </SpotlightCard>
              <SpotlightCard className="glass-card p-3 sm:p-4 text-center border-amber-500/20">
                <div className="font-heading text-xl sm:text-2xl font-black gradient-heading-amber mb-0.5">
                  &#8734;
                </div>
                <div className="font-mono text-[9px] sm:text-[10px] text-amber-400 uppercase tracking-wider">
                  Ambition
                </div>
              </SpotlightCard>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to about section"
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity cursor-pointer group"
      >
        <span className="font-mono text-[9px] sm:text-[10px] text-slate-400 tracking-widest">SCROLL</span>
        <div className="w-4 sm:w-5 h-7 sm:h-8 rounded-full border border-slate-500/50 flex items-start justify-center pt-1.5 group-hover:border-indigo-500/60 transition-colors">
          <div className="w-1 h-2 rounded-full bg-indigo-400 animate-bounce" />
        </div>
      </button>
    </section>
  );
}
