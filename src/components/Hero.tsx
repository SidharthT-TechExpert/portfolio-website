import { useEffect, useState, type MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { DownloadIcon, GitHubIcon, HeroTechBadges } from './ui/Effects';

export function Hero() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleScrollLink = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-[#05080F]" aria-label="Introduction">
      {/* Main Split Hero with Atmospheric Obsidian Cobalt Horizon */}
      <div className="relative overflow-hidden">
        {isDesktop && (
          <div className="pointer-events-none select-none absolute inset-y-0 right-0 w-[68%]" aria-hidden="true">
            <img
              src="/hero-horizon.webp"
              alt=""
              width={960}
              height={540}
              fetchPriority="high"
              className="w-full h-full object-cover object-center brightness-110 saturate-110"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #05080F 0%, rgba(5,8,15,0.42) 22%, transparent 48%), linear-gradient(180deg, rgba(5,8,15,0.45) 0%, transparent 15%, transparent 78%, #05080F 100%)',
              }}
            />
          </div>
        )}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-10 lg:pb-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Identity Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" aria-hidden="true" />
                <span>{PROFILE.role}</span>
              </div>

              <div className="space-y-2.5">
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.04] text-white">
                  <span className="block">Hi, I&apos;m</span>
                  <span className="block text-[#3B82F6]">{PROFILE.name}</span>
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[38ch]">
                  {PROFILE.heroSummary}
                </p>
              </div>

              <HeroTechBadges />

              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <a
                  href="#projects"
                  onClick={(e) => handleScrollLink(e, 'projects')}
                  className="btn-cobalt !rounded-full !px-5 !py-2.5"
                >
                  <span>View Projects</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>

                <a
                  href="#contact"
                  onClick={(e) => handleScrollLink(e, 'contact')}
                  className="btn-outline-dark !rounded-full !px-5 !py-2.5"
                >
                  <svg className="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <polyline points="3 7 12 13 21 7" />
                  </svg>
                  <span>Get in Touch</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 text-xs text-slate-300 pt-0.5">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-1.5 text-[#93C5FD] hover:text-white font-medium transition-colors py-0.5"
                >
                  <DownloadIcon className="w-3.5 h-3.5" />
                  <span>Resume PDF</span>
                </a>
                <span className="text-slate-600" aria-hidden="true">/</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-0.5"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <span className="text-slate-600" aria-hidden="true">/</span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors py-0.5"
                >
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right Framed 3D Perspective Laptop Code Display */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto max-w-[560px] lg:ml-auto lg:[transform:perspective(1100px)_rotateY(-9deg)_rotateX(3deg)]">
                <div className="rounded-t-2xl border border-[#3B82F6]/45 bg-[#070B13]/95 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.92),0_0_45px_-18px_rgba(59,130,246,0.4)] overflow-hidden">
                  {/* Editor Top Bar */}
                  <div className="px-4 py-2.5 border-b border-white/[0.08] bg-[#0B1220] flex items-center gap-4">
                    <div className="flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                    </div>
                    <div className="font-mono text-xs text-slate-200 bg-white/[0.06] border border-white/[0.08] px-3 py-1 rounded-md inline-flex items-center gap-2">
                      <span>developer.ts</span>
                      <span className="text-slate-400" aria-hidden="true">&times;</span>
                    </div>
                  </div>

                  {/* Line-Numbered Code Surface */}
                  <div className="px-4 py-4 sm:px-6 sm:py-5 font-mono text-xs sm:text-[13px] leading-7 overflow-x-auto bg-[#060A12]/95">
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

                {/* MacBook Deck Lip */}
                <div
                  className="mx-auto h-3 w-[106%] -ml-[3%] rounded-b-xl bg-[#111827] border-x border-b border-white/[0.14] flex justify-center items-start shadow-lg"
                  aria-hidden="true"
                >
                  <div className="w-20 h-1 rounded-b bg-white/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact 3-Column Fact Bar Matching Reference Above-the-Fold Rhythm */}
      <div className="border-y border-white/[0.08] bg-[#070B13]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
          <div className="py-3.5 sm:py-4 md:pr-6 flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#3B82F6] flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <polygon points="12 3 3 8 12 13 21 8 12 3" />
                <polyline points="3 13 12 18 21 13" />
                <polyline points="3 17.5 12 22 21 17.5" />
              </svg>
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white tabular-nums">6 Featured</div>
              <div className="text-xs text-slate-300">Projects Built</div>
            </div>
          </div>

          <div className="py-3.5 sm:py-4 md:px-6 flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#3B82F6] flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
              </svg>
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white tabular-nums">5-Dev Team</div>
              <div className="text-xs text-slate-300">Lead &amp; Collaborations</div>
            </div>
          </div>

          <div className="py-3.5 sm:py-4 md:pl-6 flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/30 text-[#3B82F6] flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" />
              </svg>
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white">{PROFILE.availability}</div>
              <div className="text-xs text-slate-300">Full Stack · API · Deployment</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
