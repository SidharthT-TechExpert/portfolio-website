import { useEffect, useRef, useState } from 'react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ExternalArrowIcon, GitHubIcon, ProjectGlyph } from './ui/Effects';

function StatusLabel({ label, tone }: { label: string; tone: ProjectItem['statusTone'] }) {
  const styles: Record<ProjectItem['statusTone'], string> = {
    live: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
    wip: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
    team: 'text-blue-300 bg-blue-500/10 border-blue-500/25',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${styles[tone]}`}>
      {label}
    </span>
  );
}

function ProjectDetailModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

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

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 p-4 sm:p-6 overflow-y-auto flex items-start sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl my-6 rounded-2xl bg-[#0B1019] border border-white/[0.12] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
          <div>
            <div className="mb-1.5">
              <StatusLabel label={project.statusLabel} tone={project.statusTone} />
            </div>
            <h3 id="project-modal-title" className="font-heading text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="text-sm text-slate-300 mt-0.5">{project.tagline}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/10 text-slate-200 hover:text-white hover:bg-white/10 flex items-center justify-center flex-shrink-0"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 my-5 text-sm text-slate-300">
          {project.screenshot && (
            <div className="rounded-xl overflow-hidden border border-white/10 bg-black">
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
            <div className="pt-3 border-t border-white/[0.08]">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
                  Architecture Flow
                </h4>
                <span className="text-xs text-slate-400">Illustrative</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {project.architectureFlow.map((node, idx) => (
                  <div key={node.title} className="p-2.5 rounded-lg bg-[#070B13] border border-white/[0.08]">
                    <div className="text-xs font-semibold text-white">
                      {idx + 1}. {node.title}
                    </div>
                    <div className="text-xs text-slate-300 mt-0.5">{node.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1">
              Problem &amp; Outcome
            </h4>
            <p className="text-white leading-relaxed">{project.problemSolved}</p>
            <p className="mt-1 leading-relaxed">{project.businessImpact}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1">
              Ownership
            </h4>
            <p className="leading-relaxed">{project.roleSummary}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300 mb-1.5">
              Implementation
            </h4>
            <ul className="space-y-1.5">
              {project.allHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#3B82F6] font-bold" aria-hidden="true">-</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-1.5">
              Checks &amp; Test Notes
            </h4>
            <ul className="space-y-1.5">
              {project.testingNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold" aria-hidden="true">-</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.complianceNote && (
            <p className="text-xs text-slate-400 pt-3 border-t border-white/[0.08]">{project.complianceNote}</p>
          )}
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#121927] text-slate-200 border border-white/[0.08]">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-dark text-sm">
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>
            ) : (
              <span className="px-3 py-2 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/[0.08]">
                {project.privateRepoNote ?? 'Private repo'}
              </span>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-cobalt text-sm">
                <span>{project.demoLabel ?? 'Live site'}</span>
                <ExternalArrowIcon />
              </a>
            )}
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
  const [showAll, setShowAll] = useState(true);
  const visibleProjects = showAll ? FEATURED_PROJECTS : FEATURED_PROJECTS.slice(0, 3);
  const screenshotProjects = FEATURED_PROJECTS.filter((p) => Boolean(p.screenshot));

  return (
    <section id="projects" className="py-12 sm:py-16 border-b border-white/[0.07] scroll-mt-16" aria-label="Featured Projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7 sm:mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <span className="text-[#3B82F6] font-mono" aria-hidden="true">/</span>
            <span>Featured Projects</span>
          </h2>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-white transition-colors py-1"
          >
            <span>{showAll ? 'Show Top 3' : `View All ${FEATURED_PROJECTS.length} Projects`}</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>

        {/* Clean 3-Column Card Grid Matching Reference Screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="dark-card dark-card-interactive p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${project.iconTintClass}`}>
                      <ProjectGlyph kind={project.iconKey} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-bold text-white leading-snug truncate">{project.title}</h3>
                      <div className="mt-1">
                        <StatusLabel label={project.statusLabel} tone={project.statusTone} />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title} details`}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/[0.06] flex-shrink-0 transition-colors"
                  >
                    <ExternalArrowIcon className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mt-3.5">{project.summary}</p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#121927] text-slate-200 border border-white/[0.07]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-slate-300 hover:text-white transition-colors py-1"
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className="font-mono text-slate-400">{project.privateRepoNote}</span>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#60A5FA] hover:text-white transition-colors py-1"
                      >
                        <span>{project.demoLabel ?? 'Live'}</span>
                        <ExternalArrowIcon className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="font-medium text-slate-300 hover:text-[#60A5FA] transition-colors py-1"
                  >
                    Specs &rarr;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Real Screenshot Gallery */}
        <div className="mt-8 pt-6 border-t border-white/[0.07]">
          <div className="text-xs font-mono text-slate-400 mb-3">Shipped application screenshots (click to inspect)</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {screenshotProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect ${project.title} screenshot and details`}
                className="group text-left rounded-xl overflow-hidden border border-white/[0.08] bg-[#0B1019] hover:border-[#3B82F6]/45 transition-colors"
              >
                {project.screenshot && (
                  <div className="aspect-[16/10] bg-black overflow-hidden">
                    <img
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                      width={project.screenshot.width}
                      height={project.screenshot.height}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="px-3 py-2 flex items-center justify-between text-xs font-medium text-slate-200">
                  <span className="truncate">{project.title}</span>
                  <ExternalArrowIcon className="w-3 h-3 text-slate-400 group-hover:text-[#60A5FA] flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => onSelectProject(null)} />
      )}
    </section>
  );
}
