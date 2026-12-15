import { useEffect, useRef, useState } from 'react';
import {
  ADDITIONAL_PROJECTS,
  FLAGSHIP_PROJECT,
  PROJECTS,
  QUICKBITE_IMPLEMENTED,
  QUICKBITE_IN_PROGRESS,
  QUICKBITE_TIERS,
} from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ExternalArrowIcon, GitHubIcon, MagneticLink, ScrollReveal, SpotlightCard } from './ui/Effects';

function ProjectDetailModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div>
            <span className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${project.badgeClasses}`}>
              {project.badge}
            </span>
            <h3 id={`modal-title-${project.id}`} className="font-heading text-2xl sm:text-3xl font-black text-white mt-3">
              {project.title}
            </h3>
            <p className={`text-xs font-mono mt-1 ${project.taglineColor}`}>{project.tagline}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center flex-shrink-0"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 my-6">
          {project.screenshot && (
            <div className="rounded-xl overflow-hidden border border-white/10 bg-black/40">
              <img
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                width={project.screenshot.width}
                height={project.screenshot.height}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {project.architectureFlow && (
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h4 className="font-mono text-[10px] uppercase tracking-widest text-indigo-300 font-semibold">
                  System Architecture Overview
                </h4>
                <span className="font-mono text-[10px] text-slate-500">Illustrative flow</span>
              </div>
              <div className="font-mono text-xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                {project.architectureFlow.map((node, idx) => (
                  <div key={node.title} className="contents">
                    <div className="text-center flex-1 min-w-[85px] p-2 rounded-lg bg-black/30 border border-white/[0.06]">
                      <div className={`${node.toneClass} font-bold text-xs`}>{node.title}</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">{node.detail}</div>
                    </div>
                    {idx < project.architectureFlow!.length - 1 && (
                      <span className="text-slate-500 text-sm" aria-hidden="true">
                        &rarr;
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-indigo-300 font-semibold mb-1.5">
              What It Solves
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed mb-2">{project.plainSummary}</p>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{project.businessImpact}</p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-indigo-300 font-semibold mb-1.5">
              My Engineering Ownership
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">{project.roleSummary}</p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-indigo-300 font-semibold mb-2">
              Technical Implementation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {project.allHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className={`${project.bulletColor} font-bold mt-0.5 flex-shrink-0`} aria-hidden="true">
                    ✦
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.testingNotes.length > 0 && (
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-emerald-300 font-semibold mb-2">
                Verification &amp; Edge-Case Testing
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {project.testingNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                      ✓
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.complianceNote && (
            <p className="text-xs text-slate-400 bg-white/[0.03] border border-white/[0.07] rounded-lg p-3 leading-relaxed">
              {project.complianceNote}
            </p>
          )}

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.05] border border-white/10 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
          {project.githubUrl ? (
            <MagneticLink
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={8}
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-slate-200 hover:text-white bg-white/[0.05] border border-white/10"
            >
              <GitHubIcon />
              <span>{project.githubLabel ?? 'GitHub Repo'}</span>
            </MagneticLink>
          ) : (
            <span className="flex-1 min-w-[140px] inline-flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-mono text-slate-400 bg-white/[0.03] border border-white/[0.08]">
              {project.privateRepoNote ?? 'Private Repository'} &middot; Source available on request
            </span>
          )}
          {project.demoUrl && (
            <MagneticLink
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={8}
              className={`flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold border ${
                project.demoClasses ?? 'text-indigo-200 bg-indigo-600/20 border-indigo-500/30 hover:bg-indigo-600/30'
              }`}
            >
              <span>{project.demoLabel ?? 'Live Demo'}</span>
              <ExternalArrowIcon />
            </MagneticLink>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  compact = false,
  onSelect,
}: {
  project: ProjectItem;
  compact?: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <ScrollReveal delay={project.delay} className="flex w-full">
      <SpotlightCard className={`glass-card ${project.accentClass} flex flex-col justify-between overflow-hidden w-full`}>
        <div className={compact ? 'p-5' : 'p-5 sm:p-6'}>
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <span
              className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border truncate max-w-[66%] ${project.badgeClasses}`}
            >
              {project.badge}
            </span>
            <span className={`flex items-center gap-1.5 text-[10px] font-mono font-semibold flex-shrink-0 ${project.statusColor}`}>
              {project.isLivePulse && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse"
                  style={{ boxShadow: '0 0 6px #34d399' }}
                  aria-hidden="true"
                />
              )}
              {project.statusLabel}
            </span>
          </div>

          {project.screenshot ? (
            <div className="mb-4 rounded-xl overflow-hidden border border-white/[0.08] bg-black/40 aspect-[16/10]">
              <img
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                width={project.screenshot.width}
                height={project.screenshot.height}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          ) : (
            project.architectureFlow && (
              <div className="mb-4 p-3 rounded-xl bg-white/[0.025] border border-white/[0.07]">
                <div className="font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-2">
                  Illustrative Architecture
                </div>
                <div className="font-mono text-[10px] flex items-center justify-between gap-1.5">
                  {project.architectureFlow.map((node, idx) => (
                    <div key={node.title} className="contents">
                      <div className="text-center flex-1 p-1.5 rounded-lg bg-black/30 border border-white/[0.06] min-w-0">
                        <div className={`${node.toneClass} font-bold truncate`}>{node.title}</div>
                        <div className="text-slate-500 text-[9px] truncate">{node.detail}</div>
                      </div>
                      {idx < project.architectureFlow!.length - 1 && (
                        <span className="text-slate-600 flex-shrink-0" aria-hidden="true">
                          &rarr;
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          )}

          <h3 className={`font-heading font-black text-white mb-1 ${compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}>
            {project.title}
          </h3>
          <p className={`text-xs font-mono mb-2.5 ${project.taglineColor}`}>{project.tagline}</p>
          <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-3.5">{project.plainSummary}</p>

          <ul className="space-y-1.5 text-xs text-slate-300 mb-4">
            {project.features.slice(0, compact ? 2 : 3).map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <span className={`${project.bulletColor} font-bold mt-0.5 flex-shrink-0`} aria-hidden="true">
                  &#10022;
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, compact ? 5 : 6).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-medium bg-white/[0.04] border border-white/[0.08] text-slate-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center gap-2">
          {project.githubUrl ? (
            <MagneticLink
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={6}
              className="flex-1 min-w-[100px] min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-all bg-white/[0.04] border border-white/[0.08]"
            >
              <GitHubIcon />
              <span>{project.githubLabel ?? 'GitHub'}</span>
            </MagneticLink>
          ) : (
            <span className="flex-1 min-w-[140px] min-h-[44px] inline-flex items-center justify-center py-2.5 px-3 rounded-xl text-[11px] font-mono text-slate-400 bg-white/[0.03] border border-white/[0.08] text-center">
              {project.privateRepoNote ?? 'Private Repository'}
            </span>
          )}
          {project.demoUrl && (
            <MagneticLink
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={6}
              className={`flex-1 min-w-[100px] min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold hover:text-white transition-all border ${
                project.demoClasses ?? 'text-indigo-300 bg-indigo-600/15 border-indigo-500/25 hover:bg-indigo-600/30'
              }`}
            >
              <span>{project.demoLabel ?? 'Live Demo'}</span>
              <ExternalArrowIcon />
            </MagneticLink>
          )}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`View ${project.title} details`}
            className="min-h-[44px] inline-flex items-center justify-center py-2.5 px-3.5 rounded-xl text-xs font-mono font-semibold text-indigo-300 hover:text-white bg-indigo-500/10 border border-indigo-500/25 hover:bg-indigo-500/20 transition-all"
          >
            Details
          </button>
        </div>
      </SpotlightCard>
    </ScrollReveal>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 sm:py-28 relative scroll-mt-24" aria-label="Featured Projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12 sm:mb-16">
          <span className="badge-tag mb-4">02. FEATURED PROJECTS</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            Featured <span className="gradient-heading">Projects &amp; Systems</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Explore selected projects with source repositories and live previews where available.
          </p>
        </ScrollReveal>

        {/* 1. FLAGSHIP PROJECT: QuickBite */}
        <ScrollReveal delay={0} className="mb-8 sm:mb-10">
          <SpotlightCard className="glass-card card-accent-blue p-5 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden group">
            <div
              className="hidden sm:block absolute -top-24 -right-24 w-72 h-72 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-white/[0.07]">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <span className="px-3 sm:px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                    {FLAGSHIP_PROJECT.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {FLAGSHIP_PROJECT.privateRepoNote} &middot; Source available on request
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="flex items-center gap-1.5 font-semibold text-amber-300">
                    <span
                      className="w-2 h-2 rounded-full bg-amber-400"
                      style={{ boxShadow: '0 0 8px #f59e0b' }}
                      aria-hidden="true"
                    />
                    {FLAGSHIP_PROJECT.statusLabel}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 my-6 sm:my-8 items-start">
                <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                  <h3 className="font-heading text-2xl sm:text-4xl font-black text-white">
                    {FLAGSHIP_PROJECT.title}:{' '}
                    <span className="gradient-heading-blue">{FLAGSHIP_PROJECT.tagline}</span>
                  </h3>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                    {FLAGSHIP_PROJECT.plainSummary}
                  </p>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {FLAGSHIP_PROJECT.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-2">
                    {QUICKBITE_TIERS.map((tier) => (
                      <div
                        key={tier.title}
                        className={`p-2 sm:p-2.5 rounded-xl text-center ${
                          tier.highlight
                            ? 'bg-indigo-500/10 border border-indigo-500/30'
                            : 'bg-white/[0.03] border border-white/10'
                        }`}
                      >
                        <div className="text-base sm:text-lg mb-0.5" aria-hidden="true">
                          {tier.icon}
                        </div>
                        <div
                          className={`text-[10px] sm:text-[11px] font-bold font-heading ${
                            tier.highlight ? 'text-indigo-300' : 'text-slate-200'
                          }`}
                        >
                          {tier.title}
                        </div>
                        <div
                          className={`text-[9px] sm:text-[10px] font-mono ${
                            tier.highlight ? 'text-indigo-300/70' : 'text-slate-400'
                          }`}
                        >
                          {tier.subtitle}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Implemented vs In-Progress Separation */}
                <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] space-y-4">
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-semibold mb-2">
                      Implemented Core
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {QUICKBITE_IMPLEMENTED.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <span className="text-emerald-400 font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                            ✓
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06]">
                    <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      In Active Development
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-400">
                      {QUICKBITE_IN_PROGRESS.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <span className="text-amber-400 font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                            &bull;
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-5 sm:pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {FLAGSHIP_PROJECT.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold border bg-indigo-500/10 border-indigo-500/20 text-indigo-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  <span className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-semibold text-slate-400 bg-white/[0.03] border border-white/[0.08]">
                    {FLAGSHIP_PROJECT.privateRepoNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(FLAGSHIP_PROJECT)}
                    aria-label="View QuickBite details"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-mono font-semibold text-indigo-300 hover:text-white bg-indigo-500/10 border border-indigo-500/25 hover:bg-indigo-500/20 transition-all"
                  >
                    Details
                  </button>
                  {FLAGSHIP_PROJECT.demoUrl && (
                    <MagneticLink
                      href={FLAGSHIP_PROJECT.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      strength={10}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white transition-all shadow-md"
                      style={{
                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                        border: '1px solid rgba(255,255,255,0.18)',
                        boxShadow: '0 0 20px rgba(99,102,241,0.4)',
                      }}
                    >
                      <span>{FLAGSHIP_PROJECT.demoLabel}</span>
                      <ExternalArrowIcon />
                    </MagneticLink>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>

        {/* 2. FEATURED ENGINEERING PROJECTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
          ))}
        </div>

        {/* 3. ADDITIONAL PROJECTS */}
        <ScrollReveal delay={60} className="mt-12 sm:mt-14 mb-6 text-center">
          <span className="badge-tag">ADDITIONAL PROJECTS</span>
          <p className="text-xs text-slate-400 mt-2">Supporting full-stack builds with source code and live demos</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {ADDITIONAL_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} compact onSelect={setSelectedProject} />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
