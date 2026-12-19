import { useEffect, useRef, useState } from 'react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ExternalArrowIcon, GitHubIcon } from './ui/Effects';

type ProjectFilter = 'all' | 'live' | 'systems';

function StatusLabel({ label, tone }: { label: string; tone: NonNullable<ProjectItem['statusTone']> }) {
  const styles: Record<NonNullable<ProjectItem['statusTone']>, string> = {
    live: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
    wip: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
    team: 'text-[#93C5FD] bg-[#3478F6]/10 border-[#3478F6]/30',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded font-mono text-[11px] font-medium border ${styles[tone]}`}>
      {label}
    </span>
  );
}

function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
}: {
  project: ProjectItem;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const currentIndex = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    FEATURED_PROJECTS[(currentIndex - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length];
  const nextProject = FEATURED_PROJECTS[(currentIndex + 1) % FEATURED_PROJECTS.length];

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project.id]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="hero-tab-fade w-full max-w-3xl max-h-[90vh] rounded-2xl bg-[#0D1118] border border-white/[0.12] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="px-5 py-4 sm:px-7 sm:py-5 bg-[#111722] border-b border-white/[0.09] flex items-start justify-between gap-4 flex-shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <span className="font-mono text-xs font-semibold text-[#3B82F6] bg-[#2563EB]/10 border border-[#3B82F6]/30 px-2 py-0.5 rounded">
                {project.number}
              </span>
              {project.statusLabel && project.statusTone && (
                <StatusLabel label={project.statusLabel} tone={project.statusTone} />
              )}
              <span className="text-xs font-mono text-[#7B8698] hidden sm:inline">{project.tagline}</span>
            </div>
            <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-[#F2F4F7] tracking-tight">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#B4BCC8] mt-1">{project.summary}</p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="w-10 h-10 rounded-lg bg-[#0B0E14] border border-white/[0.12] text-[#A1AAB7] hover:text-[#F2F4F7] hover:border-white/[0.26] flex items-center justify-center flex-shrink-0 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Structured Case Study Content */}
        <div ref={bodyRef} className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-6">
          {project.screenshot && (
            <div className="p-2 rounded-xl bg-[#111722] border border-white/[0.09]">
              <div className="rounded-lg overflow-hidden bg-[#080B11] border border-white/[0.07]">
                <img
                  src={project.screenshot.src}
                  alt={project.screenshot.alt}
                  width={project.screenshot.width}
                  height={project.screenshot.height}
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          )}

          {/* Visual Pipeline Flow */}
          {project.architectureFlow && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3B82F6]">
                  System Architecture
                </h4>
                <span className="font-mono text-[11px] text-[#7B8698]">Request &amp; data path</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.architectureFlow.map((node, idx) => (
                  <div
                    key={node.title}
                    className="relative p-3.5 rounded-xl bg-[#111722] border border-white/[0.09] flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-md bg-[#2563EB]/15 border border-[#3B82F6]/35 text-[#60A5FA] font-mono text-xs font-semibold flex items-center justify-center flex-shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F2F4F7]">{node.title}</div>
                      <div className="text-xs text-[#94A3B8] mt-0.5">{node.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Two-Column Context Grid: Problem + Ownership */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-[#111722] border border-white/[0.09] space-y-1.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3B82F6]">
                Problem &amp; Outcome
              </div>
              <p className="text-sm text-[#F2F4F7] leading-relaxed">{project.problemSolved}</p>
              <p className="text-xs text-[#94A3B8] leading-relaxed pt-0.5">{project.businessImpact}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#111722] border border-white/[0.09] space-y-1.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3B82F6]">
                Engineering Ownership
              </div>
              <p className="text-sm text-[#B4BCC8] leading-relaxed">{project.roleSummary}</p>
            </div>
          </div>

          {/* 2-Column Highlight Cards */}
          <div className="space-y-2.5">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3B82F6]">
              Key Implementation
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.allHighlights.map((item, idx) => (
                <div
                  key={item}
                  className="p-3.5 rounded-xl bg-[#0A0E15] border border-white/[0.08] flex items-start gap-3"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#60A5FA] mt-0.5 flex-shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Callout Strip */}
          <div className="p-4 rounded-xl bg-emerald-500/[0.05] border border-emerald-500/20 space-y-2">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
              Checks &amp; Test Notes
            </h4>
            <ul className="space-y-1.5">
              {project.testingNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed">
                  <svg
                    className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.complianceNote && (
            <p className="text-xs text-[#7B8698] pt-1">{project.complianceNote}</p>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-5 py-4 sm:px-7 bg-[#111722] border-t border-white/[0.09] space-y-3 flex-shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#0B0E14] text-[#B4BCC8] border border-white/[0.09]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub Repo</span>
                </a>
              ) : (
                <span className="px-3 py-2 rounded-lg text-xs font-mono bg-[#0B0E14] text-[#7B8698] border border-white/[0.09]">
                  {project.privateRepoNote ?? 'Private repository'}
                </span>
              )}
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                  <span>{project.demoLabel ?? 'Live Demo'}</span>
                  <ExternalArrowIcon />
                </a>
              )}
            </div>
          </div>

          <div className="pt-2.5 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="font-mono text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors py-1"
            >
              &larr; {prevProject.number} {prevProject.title}
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="font-mono text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors py-1"
            >
              {nextProject.number} {nextProject.title} &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectsProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export function Projects({ selectedProject, onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const leadProject = FEATURED_PROJECTS[0];
  const supportingProjects = FEATURED_PROJECTS.slice(1, 3);
  const indexProjects = FEATURED_PROJECTS.slice(3);

  const filteredList = FEATURED_PROJECTS.filter((p) => {
    if (filter === 'live') return Boolean(p.demoUrl);
    if (filter === 'systems') return p.id === 'quickbite' || p.id === 'hired-tms' || p.id === 'attendance-tracker';
    return true;
  });

  const filters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All (06)' },
    { id: 'live', label: 'Live Apps (03)' },
    { id: 'systems', label: 'Backend & Team (03)' },
  ];

  return (
    <section
      id="projects"
      className="pt-8 pb-14 sm:pt-10 sm:pb-20 border-b border-white/[0.09] bg-[#080B11] scroll-mt-16"
      aria-label="Featured Projects"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Editorial Section Heading + Interactive Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-white/[0.09]">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#7B8698]">
              SELECTED WORK · 01 TO 06
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F2F4F7] tracking-tight">
              Featured Projects
            </h2>
            <p className="text-sm text-[#A1AAB7] max-w-lg">
              Full-stack builds, API architectures, and client applications with repositories and live previews where available.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-1.5 flex-shrink-0" role="group" aria-label="Filter projects">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                    active
                      ? 'bg-[#151A21] border-[#3478F6]/60 text-[#F2F4F7]'
                      : 'bg-[#101318] border-white/[0.09] text-[#A1AAB7] hover:text-[#F2F4F7] hover:border-white/[0.18]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {filter === 'all' ? (
          <>
            {/* Tier 1: Visually Dominant Featured Project (01 QuickBite) */}
            {leadProject && (
              <article className="editorial-panel p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-medium text-[#3478F6]">{leadProject.number}</span>
                    {leadProject.statusLabel && leadProject.statusTone && (
                      <StatusLabel label={leadProject.statusLabel} tone={leadProject.statusTone} />
                    )}
                    {leadProject.privateRepoNote && (
                      <span className="font-mono text-xs text-[#707B8B]">{leadProject.privateRepoNote}</span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#F2F4F7]">{leadProject.title}</h3>
                    <p className="text-base text-[#A1AAB7] mt-2 leading-relaxed">{leadProject.summary}</p>
                  </div>

                  {leadProject.cardHighlights && (
                    <ul className="space-y-2 text-sm text-[#A1AAB7]">
                      {leadProject.cardHighlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="text-[#3478F6] font-mono mt-0.5" aria-hidden="true">/</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {leadProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-[#151A21] text-[#F2F4F7] border border-white/[0.09]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3 text-sm">
                    {leadProject.demoUrl && (
                      <a
                        href={leadProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary text-sm"
                      >
                        <span>{leadProject.demoLabel ?? 'Live Demo'}</span>
                        <ExternalArrowIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {leadProject.githubUrl && (
                      <a
                        href={leadProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-sm"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(leadProject)}
                      aria-label={`View ${leadProject.title} details`}
                      className="btn-secondary text-sm group"
                    >
                      <span>Architecture &amp; Specs</span>
                      <span className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true">
                        &rarr;
                      </span>
                    </button>
                  </div>
                </div>

                {/* Structured Module Preview Container */}
                <div className="lg:col-span-6">
                  {leadProject.screenshot ? (
                    <div className="p-2.5 rounded-lg border border-white/[0.09] bg-[#151A21]">
                      <div className="rounded overflow-hidden bg-[#0B0D10]">
                        <img
                          src={leadProject.screenshot.src}
                          alt={leadProject.screenshot.alt}
                          width={leadProject.screenshot.width}
                          height={leadProject.screenshot.height}
                          loading="lazy"
                          className="w-full h-auto block object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-white/[0.09] bg-[#151A21] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-white/[0.09] flex items-center justify-between text-xs font-mono text-[#707B8B]">
                        <span>01 · QUICKBITE MONOREPO</span>
                        <span>ACTIVE BUILD</span>
                      </div>
                      <div className="divide-y divide-white/[0.08]">
                        <div className="px-4 py-3.5 flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-xs text-[#3478F6]">Portals</span>
                          <span className="text-sm text-[#F2F4F7] font-medium">Admin, Owner &amp; Outlet (Next.js 15)</span>
                        </div>
                        <div className="px-4 py-3.5 flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-xs text-[#3478F6]">Concurrency</span>
                          <span className="font-mono text-xs sm:text-sm text-[#F2F4F7] break-all">pg_advisory_xact_lock</span>
                        </div>
                        <div className="px-4 py-3.5 flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-xs text-[#3478F6]">Verification</span>
                          <span className="text-sm text-[#A1AAB7]">9/9 NestJS Jest suites (57 tests)</span>
                        </div>
                      </div>
                      <p className="px-4 py-3 font-mono text-xs text-[#707B8B] bg-[#101318] border-t border-white/[0.09]">
                        Application screenshot slot reserved for public domain launch.
                      </p>
                    </div>
                  )}
                </div>
              </article>
            )}

            {/* Tier 2: Two Visually Prominent Supporting Projects (02 Electro, 03 Speak & Shine) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {supportingProjects.map((project) => (
                <article
                  key={project.id}
                  className="editorial-panel editorial-panel-hover overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    {project.screenshot ? (
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect ${project.title} screenshot and specs`}
                        className="w-full block p-2.5 sm:p-3 bg-[#151A21] border-b border-white/[0.09] text-left cursor-pointer"
                      >
                        <div className="rounded-md overflow-hidden bg-[#0B0D10] border border-white/[0.08]">
                          <img
                            src={project.screenshot.src}
                            alt={project.screenshot.alt}
                            width={project.screenshot.width}
                            height={project.screenshot.height}
                            loading="lazy"
                            className="w-full aspect-[16/9] object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      </button>
                    ) : (
                      <div className="p-2.5 sm:p-3 bg-[#151A21] border-b border-white/[0.09]">
                        <div className="aspect-[16/9] rounded-md border border-white/[0.08] bg-[#0B0D10] overflow-hidden flex flex-col justify-between">
                          <div className="px-3.5 py-2 border-b border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#7B8698]">
                            <span>{project.number} · MONOREPO SPEC</span>
                            <span>ACTIVE BUILD</span>
                          </div>
                          <div className="flex-1 grid grid-rows-3 divide-y divide-white/[0.07]">
                            <div className="px-3.5 flex items-center justify-between gap-2 text-xs">
                              <span className="font-mono text-[#3B82F6]">Portals</span>
                              <span className="text-[#F2F4F7] font-medium">Admin, Owner &amp; Outlet</span>
                            </div>
                            <div className="px-3.5 flex items-center justify-between gap-2 text-xs">
                              <span className="font-mono text-[#3B82F6]">Locking</span>
                              <span className="font-mono text-[#F2F4F7]">pg_advisory_xact_lock</span>
                            </div>
                            <div className="px-3.5 flex items-center justify-between gap-2 text-xs">
                              <span className="font-mono text-[#3B82F6]">Tests</span>
                              <span className="text-[#B4BCC8]">9/9 Jest suites (57 passing)</span>
                            </div>
                          </div>
                          <div className="px-3.5 py-2 border-t border-white/[0.08] font-mono text-[11px] text-[#7B8698]">
                            Private repository · preview pending launch
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-medium text-[#3478F6]">{project.number}</span>
                          {project.statusLabel && project.statusTone && (
                            <StatusLabel label={project.statusLabel} tone={project.statusTone} />
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-[#F2F4F7]">{project.title}</h3>
                        <p className="text-sm text-[#A1AAB7] mt-1.5 leading-relaxed">{project.summary}</p>
                      </div>

                      {project.cardHighlights && (
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#A1AAB7]">
                          {project.cardHighlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-[#3478F6] font-mono" aria-hidden="true">-</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-xs font-mono bg-[#151A21] text-[#A1AAB7] border border-white/[0.08]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-3.5 border-t border-white/[0.09] bg-[#151A21]/60 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-4">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors py-1"
                        >
                          <GitHubIcon className="w-4 h-4" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-[#707B8B]">
                          {project.privateRepoNote ?? 'Private repository'}
                        </span>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#3478F6] hover:text-[#F2F4F7] transition-colors py-1"
                        >
                          <span>{project.demoLabel ?? 'Live Demo'}</span>
                          <ExternalArrowIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`View ${project.title} details`}
                      className="font-medium text-[#F2F4F7] hover:text-[#3478F6] transition-colors py-1"
                    >
                      Details &rarr;
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Tier 3: Compact Editorial Index (04 HireD TMS, 05 Doga, 06 Attendance Tracker) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#707B8B]">
                <span>More Shipped Systems</span>
                <span>04 to 06</span>
              </div>

              <div className="editorial-panel divide-y divide-white/[0.09]">
                {indexProjects.map((project) => (
                  <article
                    key={project.id}
                    className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:bg-[#151A21]/45 transition-colors"
                  >
                    <div className="md:col-span-4">
                      {project.screenshot ? (
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Inspect ${project.title} screenshot`}
                          className="w-full block p-1.5 rounded-lg bg-[#151A21] border border-white/[0.09] hover:border-white/[0.2] transition-colors cursor-pointer"
                        >
                          <div className="rounded overflow-hidden bg-[#0B0D10]">
                            <img
                              src={project.screenshot.src}
                              alt={project.screenshot.alt}
                              width={project.screenshot.width}
                              height={project.screenshot.height}
                              loading="lazy"
                              className="w-full aspect-[16/10] object-cover object-top"
                            />
                          </div>
                        </button>
                      ) : (
                        <div className="aspect-[16/10] rounded-lg border border-white/[0.09] bg-[#151A21] p-4 flex flex-col justify-between">
                          <span className="font-mono text-[11px] uppercase text-[#3478F6]">Buildathon Monorepo</span>
                          <div>
                            <div className="text-sm font-semibold text-[#F2F4F7]">Admin · B2B · Expo App</div>
                            <div className="font-mono text-xs text-[#707B8B] mt-0.5">15 NestJS modules · 174 routes</div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-5 space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-medium text-[#3478F6]">{project.number}</span>
                        <h3 className="text-lg font-bold text-[#F2F4F7]">{project.title}</h3>
                        {project.statusLabel && project.statusTone && (
                          <StatusLabel label={project.statusLabel} tone={project.statusTone} />
                        )}
                      </div>
                      <p className="text-sm text-[#A1AAB7] leading-relaxed">{project.summary}</p>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-xs font-mono bg-[#151A21] text-[#A1AAB7] border border-white/[0.08]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-3 flex flex-wrap md:flex-col md:items-end justify-between gap-2.5 text-sm">
                      <div className="flex items-center gap-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors py-1"
                          >
                            <GitHubIcon className="w-4 h-4" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#3478F6] hover:text-[#F2F4F7] transition-colors py-1"
                          >
                            <span>{project.demoLabel ?? 'Live Demo'}</span>
                            <ExternalArrowIcon className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`View ${project.title} details`}
                        className="font-medium text-[#F2F4F7] hover:text-[#3478F6] transition-colors py-1"
                      >
                        Details &rarr;
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredList.map((project) => (
              <article
                key={project.id}
                className="editorial-panel editorial-panel-hover overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {project.screenshot ? (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title} screenshot and specs`}
                      className="w-full block p-2.5 bg-[#151A21] border-b border-white/[0.09] text-left cursor-pointer"
                    >
                      <div className="rounded overflow-hidden bg-[#0B0D10]">
                        <img
                          src={project.screenshot.src}
                          alt={project.screenshot.alt}
                          width={project.screenshot.width}
                          height={project.screenshot.height}
                          loading="lazy"
                          className="w-full aspect-[16/10] object-cover object-top"
                        />
                      </div>
                    </button>
                  ) : (
                    <div className="aspect-[16/10] bg-[#151A21] border-b border-white/[0.09] p-4 flex flex-col justify-between">
                      <span className="font-mono text-xs text-[#3478F6]">{project.number} · {project.tagline}</span>
                      <span className="font-mono text-xs text-[#707B8B]">
                        {project.privateRepoNote ?? 'Monorepo Architecture'}
                      </span>
                    </div>
                  )}

                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-medium text-[#3478F6]">{project.number}</span>
                      {project.statusLabel && project.statusTone && (
                        <StatusLabel label={project.statusLabel} tone={project.statusTone} />
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#F2F4F7]">{project.title}</h3>
                    <p className="text-sm text-[#A1AAB7] leading-relaxed">{project.summary}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-xs font-mono bg-[#151A21] text-[#A1AAB7] border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-white/[0.09] bg-[#151A21]/60 flex items-center justify-between gap-2 text-sm">
                  <div className="flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-[#707B8B]">Private</span>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#3478F6] hover:text-[#F2F4F7] transition-colors"
                      >
                        <span>{project.demoLabel ?? 'Live'}</span>
                        <ExternalArrowIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title} details`}
                    className="font-medium text-[#F2F4F7] hover:text-[#3478F6] transition-colors"
                  >
                    Details &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => onSelectProject(null)}
          onSelectProject={(p) => onSelectProject(p)}
        />
      )}
    </section>
  );
}
