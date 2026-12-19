import { useState, type MouseEvent } from 'react';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { DownloadIcon, ExternalArrowIcon, GitHubIcon, LinkedInIcon } from './ui/Effects';

interface HeroProps {
  onInspectProject: (id: string) => void;
}

const HERO_PREVIEW_IDS = ['speak-and-shine', 'electro', 'doga'] as const;

export function Hero({ onInspectProject }: HeroProps) {
  const previewProjects = HERO_PREVIEW_IDS.map((id) =>
    FEATURED_PROJECTS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p && p.screenshot));

  const [activeId, setActiveId] = useState<string>(previewProjects[0]?.id ?? 'speak-and-shine');
  const activeProject = previewProjects.find((p) => p.id === activeId) ?? previewProjects[0];

  const handleScrollLink = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/[0.09] bg-[#080B11]"
      aria-label="Introduction"
    >
      {/* Subtle Ambient Corner Depth, Fine Texture & Architectural Arcs */}
      <svg
        className="pointer-events-none select-none absolute inset-0 w-full h-full hidden md:block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="heroMicroTexture" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="14" cy="14" r="0.7" fill="#94A3B8" fillOpacity="0.16" />
          </pattern>
          <radialGradient id="heroGlowTL" cx="8%" cy="16%" r="44%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
            <stop offset="55%" stopColor="#1E3A8A" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#080B11" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="heroGlowBR" cx="84%" cy="84%" r="46%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.17" />
            <stop offset="55%" stopColor="#1E3A8A" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#080B11" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heroNavyWash" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0B111D" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#080B11" stopOpacity="0" />
            <stop offset="100%" stopColor="#0B1220" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#heroNavyWash)" />
        <rect width="100%" height="100%" fill="url(#heroMicroTexture)" />
        <rect width="100%" height="100%" fill="url(#heroGlowTL)" />
        <rect width="100%" height="100%" fill="url(#heroGlowBR)" />
        <path
          d="M -60 190 Q 95 90 120 -30"
          fill="none"
          stroke="#3B82F6"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
        <path
          d="M 1080 650 Q 1240 470 1480 430"
          fill="none"
          stroke="#3B82F6"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      </svg>

      {/* Subtle Dotted Grid Accents (Desktop Only) */}
      <div
        className="pointer-events-none select-none hidden lg:grid grid-cols-5 gap-2.5 absolute top-8 right-10 opacity-45"
        aria-hidden="true"
      >
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className="w-[3px] h-[3px] rounded-full bg-[#3B82F6]/65" />
        ))}
      </div>
      <div
        className="pointer-events-none select-none hidden lg:grid grid-cols-5 gap-2.5 absolute bottom-8 left-10 opacity-35"
        aria-hidden="true"
      >
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className="w-[3px] h-[3px] rounded-full bg-[#3B82F6]/55" />
        ))}
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-9 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[40fr_60fr] gap-10 lg:gap-12 items-center">
          {/* Left Column: Introduction */}
          <div className="hero-enter space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E131B]/95 border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#B4BCC8]">
                {PROFILE.heroEyebrow}
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.06] text-[#F2F4F7] pb-1">
                <span className="block">Hi, I&apos;m</span>
                <span className="relative inline-block">
                  <span>Sidharth </span>
                  <span className="text-[#3B82F6]">T.</span>
                  <svg
                    className="absolute -bottom-2 left-[69%] w-[28%] h-2.5 text-[#3B82F6]/90 pointer-events-none"
                    viewBox="0 0 120 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10.5C34 4.5 74 3.2 116 6.5"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <div className="pl-3.5 border-l-2 border-[#2563EB]">
                <p className="text-lg sm:text-[1.3rem] font-semibold tracking-[-0.015em] text-[#F2F4F7] leading-snug">
                  {PROFILE.heroHeadline}
                </p>
              </div>

              <p className="text-[15.5px] sm:text-base text-[#B4BCC8] leading-[1.6] max-w-[44ch]">
                {PROFILE.heroDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => handleScrollLink(e, 'projects')}
                className="btn-primary group"
              >
                <span>View Projects</span>
                <span className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">
                  &rarr;
                </span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn-secondary"
              >
                <DownloadIcon className="w-4 h-4 text-[#B4BCC8]" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm text-[#A1AAB7]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F2F4F7] transition-colors py-1"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="h-3.5 w-px bg-white/[0.14]" aria-hidden="true" />
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/li inline-flex items-center gap-1.5 hover:text-[#F2F4F7] transition-colors py-1"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ExternalArrowIcon className="w-3 h-3 text-[#7B8698] group-hover/li:text-[#F2F4F7] group-hover/li:translate-x-0.5 group-hover/li:-translate-y-0.5 transition-all duration-150" />
              </a>
              <span className="h-3.5 w-px bg-white/[0.14]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Remote Ready</span>
              </span>
            </div>
          </div>

          {/* Right Column: Featured Project Showcase */}
          {activeProject?.screenshot && (
            <div className="hero-enter-delay">
              <div className="relative max-w-[700px] w-full lg:ml-auto rounded-xl bg-[#0D1118] border border-white/[0.11] hover:border-white/[0.18] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200 overflow-hidden">
                {/* Showcase Navigation Bar */}
                <div className="px-3.5 sm:px-4 py-2.5 bg-[#111722] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1.5 overflow-x-auto max-w-full flex-nowrap"
                    role="tablist"
                    aria-label="Featured live screenshots"
                  >
                    {previewProjects.map((proj) => {
                      const selected = proj.id === activeProject.id;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveId(proj.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors duration-150 ${
                            selected
                              ? 'bg-[#1A2232] text-[#F2F4F7] border border-[#3B82F6]/60'
                              : 'text-[#94A3B8] hover:text-[#F2F4F7] border border-transparent hover:bg-white/[0.04]'
                          }`}
                        >
                          {proj.title}
                        </button>
                      );
                    })}
                  </div>

                  {activeProject.demoUrl && (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#60A5FA] hover:text-[#F2F4F7] inline-flex items-center gap-1 transition-colors px-1 py-0.5 whitespace-nowrap"
                    >
                      <span>{activeProject.demoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                      <ExternalArrowIcon className="w-3 h-3" />
                    </a>
                  )}
                </div>

                {/* Project Screenshot Viewport */}
                <button
                  type="button"
                  onClick={() => onInspectProject(activeProject.id)}
                  aria-label={`Open ${activeProject.title} engineering case study`}
                  className="group w-full block p-2.5 sm:p-3.5 bg-[#0A0E15] text-left cursor-pointer focus-visible:outline-none"
                >
                  <div
                    key={activeProject.id}
                    className="hero-tab-fade rounded-lg overflow-hidden border border-white/[0.09] bg-[#080B11]"
                  >
                    <img
                      src={activeProject.screenshot.src}
                      alt={activeProject.screenshot.alt}
                      width={activeProject.screenshot.width}
                      height={activeProject.screenshot.height}
                      fetchPriority="high"
                      className="w-full aspect-[16/9] block object-contain bg-[#080B11] transition-transform duration-300 group-hover:scale-[1.012]"
                    />
                  </div>
                </button>

                {/* Showcase Footer */}
                <div className="px-4 py-3 bg-[#111722]/90 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    key={`${activeProject.id}-stack`}
                    className="hero-tab-fade inline-flex items-center gap-2 text-[#B4BCC8] truncate font-mono"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-[#3B82F6] flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      aria-hidden="true"
                    >
                      <polygon points="12 3 3 8 12 13 21 8 12 3" />
                      <polyline points="3 13 12 18 21 13" />
                      <polyline points="3 17.5 12 22 21 17.5" />
                    </svg>
                    <span className="truncate">{activeProject.techStack.slice(0, 4).join(' · ')}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectProject(activeProject.id)}
                    className="group/btn font-medium text-[#F2F4F7] hover:text-[#60A5FA] transition-colors inline-flex items-center gap-1 py-0.5"
                  >
                    <span>Inspect project</span>
                    <span
                      className="transition-transform duration-150 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
