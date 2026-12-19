import { useState, type MouseEvent } from 'react';
import { PROFILE, SHOWCASE_PROJECTS } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { DownloadIcon, ExternalArrowIcon, GitHubIcon } from './ui/Effects';

interface HeroProps {
  onInspectProject: (id: string) => void;
}

export function Hero({ onInspectProject }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProject = SHOWCASE_PROJECTS[activeIndex] ?? SHOWCASE_PROJECTS[0];

  const handleScrollLink = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <section id="hero" className="pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-[#E1E4EA]" aria-label="Introduction">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Clear Positioning & Direct Recruiter Actions */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#059669]" aria-hidden="true" />
              <span>{PROFILE.availability} · {PROFILE.location}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#11141B] tracking-tight leading-[1.08]">
                Full-Stack Developer building backends and web apps.
              </h1>
              <p className="text-base sm:text-lg text-[#475063] leading-relaxed max-w-[54ch]">
                {PROFILE.heroSummary} Focus: <span className="text-[#11141B] font-medium">{PROFILE.stackSummary}</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => handleScrollLink(e, 'projects')}
                className="btn-primary justify-center"
              >
                <span>View Projects</span>
              </a>

              <div className="grid grid-cols-2 sm:contents gap-2.5">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="btn-secondary justify-center px-4"
                >
                  <DownloadIcon className="w-4 h-4 text-[#1D4ED8]" />
                  <span>Resume PDF</span>
                </a>

                <a
                  href="#contact"
                  onClick={(e) => handleScrollLink(e, 'contact')}
                  className="btn-secondary justify-center px-4"
                >
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm font-medium text-[#475063]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8] transition-colors py-1"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-[#D1D5DF]" aria-hidden="true">/</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8] transition-colors py-1"
              >
                <span>LinkedIn</span>
                <ExternalArrowIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Matte Graphite Frame Cycling Real Application Captures */}
          <div className="lg:col-span-6">
            <div className="bg-[#12151C] rounded-2xl border border-[#232834] overflow-hidden shadow-lg">
              <div
                className="px-3.5 py-2.5 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto"
                role="tablist"
                aria-label="Live application screenshots"
              >
                {SHOWCASE_PROJECTS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      id={`preview-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="hero-preview-panel"
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors min-h-[34px] ${
                        isActive
                          ? 'bg-white text-[#11141B] font-semibold'
                          : 'text-[#C4CBD8] hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.id === 'attendance-tracker' ? 'Attendance' : item.title}
                    </button>
                  );
                })}
              </div>

              <div
                id="hero-preview-panel"
                role="tabpanel"
                aria-labelledby={`preview-tab-${currentProject.id}`}
                className="p-3 sm:p-4"
              >
                {currentProject.screenshot && (
                  <div className="rounded-lg overflow-hidden border border-white/10 bg-black aspect-[16/10]">
                    <img
                      src={currentProject.screenshot.src}
                      alt={currentProject.screenshot.alt}
                      width={currentProject.screenshot.width}
                      height={currentProject.screenshot.height}
                      fetchPriority="high"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D5DBE6]">
                  <span>
                    <strong className="text-white font-semibold">{currentProject.title}</strong> · {currentProject.tagline}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectProject(currentProject.id)}
                      className="text-[#93C5FD] hover:text-white font-medium underline underline-offset-4"
                    >
                      Inspect specs
                    </button>
                    {currentProject.demoUrl && (
                      <a
                        href={currentProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white font-semibold hover:text-[#93C5FD]"
                      >
                        <span>Visit</span>
                        <ExternalArrowIcon className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
