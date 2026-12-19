import type { MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { DownloadIcon, GitHubIcon, HeroTechBadges } from './ui/Effects';

export function Hero() {
  const handleScrollLink = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-[#05080F]" aria-label="Introduction">
      {/* Main Split Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-16 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Identity Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" aria-hidden="true" />
              <span>{PROFILE.role} · {PROFILE.availability}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.06] text-white">
                <span className="block">Hi, I&apos;m</span>
                <span className="block text-[#3B82F6]">{PROFILE.name}</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[44ch]">
                {PROFILE.heroSummary}
              </p>
            </div>

            <HeroTechBadges />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => handleScrollLink(e, 'projects')}
                className="btn-cobalt"
              >
                <span>View Projects</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollLink(e, 'contact')}
                className="btn-outline-dark"
              >
                <svg className="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
                <span>Get in Touch</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn-outline-dark"
              >
                <DownloadIcon className="w-4 h-4 text-[#3B82F6]" />
                <span>Resume PDF</span>
              </a>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-300 pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#3B82F6] transition-colors py-1"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-600" aria-hidden="true">/</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#3B82F6] transition-colors py-1"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Framed Laptop Code Display (Matching Reference Composition) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="rounded-t-2xl border border-[#3B82F6]/35 bg-[#080D17] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.9)] overflow-hidden">
                {/* Editor Top Chrome */}
                <div className="px-4 py-3 border-b border-white/[0.08] bg-[#0B1220] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  </div>
                  <div className="font-mono text-xs text-slate-200 bg-white/[0.05] border border-white/[0.08] px-3 py-1 rounded-md">
                    developer.ts
                  </div>
                  <span className="w-10" aria-hidden="true" />
                </div>

                {/* Line-Numbered Code Surface */}
                <div className="p-4 sm:p-6 font-mono text-xs sm:text-[13px] leading-7 overflow-x-auto bg-[#070B13]">
                  <div className="flex gap-4">
                    <div className="select-none text-slate-500 text-right tabular-nums" aria-hidden="true">
                      <div>1</div>
                      <div>2</div>
                      <div>3</div>
                      <div>4</div>
                      <div>5</div>
                      <div>6</div>
                    </div>
                    <pre className="text-slate-200 m-0">
                      <code>
                        <span className="text-[#60A5FA]">const</span> <span className="text-white">developer</span> = {'{\n'}
                        {'  '}<span className="text-slate-400">name</span>: <span className="text-[#93C5FD]">&quot;{PROFILE.name}&quot;</span>,{'\n'}
                        {'  '}<span className="text-slate-400">role</span>: <span className="text-[#93C5FD]">&quot;{PROFILE.role}&quot;</span>,{'\n'}
                        {'  '}<span className="text-slate-400">stack</span>: [<span className="text-emerald-300">&quot;Node.js&quot;</span>, <span className="text-emerald-300">&quot;NestJS&quot;</span>, <span className="text-emerald-300">&quot;MongoDB&quot;</span>],{'\n'}
                        {'  '}<span className="text-slate-400">focus</span>: <span className="text-[#93C5FD]">&quot;Build · Ship · Scale&quot;</span>{'\n'}
                        {'}'};
                      </code>
                    </pre>
                  </div>
                </div>
              </div>

              {/* Minimal Metallic Laptop Deck Rim */}
              <div
                className="mx-auto h-3.5 w-[104%] -ml-[2%] rounded-b-xl bg-[#111827] border-x border-b border-white/[0.12] flex justify-center items-start"
                aria-hidden="true"
              >
                <div className="w-20 h-1 rounded-b bg-white/15" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Fact Bar (Directly Matches Mockup) */}
      <div className="border-y border-white/[0.08] bg-[#070B13]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
          <div className="py-5 md:pr-6 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#3B82F6] flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <polygon points="12 3 3 8 12 13 21 8 12 3" />
                <polyline points="3 13 12 18 21 13" />
                <polyline points="3 17.5 12 22 21 17.5" />
              </svg>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold text-white tabular-nums">6 Featured</div>
              <div className="text-xs sm:text-sm text-slate-300">Full-Stack &amp; API Builds</div>
            </div>
          </div>

          <div className="py-5 md:px-6 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#3B82F6] flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
              </svg>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold text-white tabular-nums">5-Dev Lead</div>
              <div className="text-xs sm:text-sm text-slate-300">Multi-Portal Collaborations</div>
            </div>
          </div>

          <div className="py-5 md:pl-6 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#3B82F6] flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" />
              </svg>
            </div>
            <div>
              <div className="text-lg sm:text-xl font-bold text-white">Remote Ready</div>
              <div className="text-xs sm:text-sm text-slate-300">Full Stack · API · Deployment</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
