import { useEffect, useRef } from 'react';
import { PRIMARY_PROJECTS, SHOWCASE_PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ExternalArrowIcon, GitHubIcon } from './ui/Effects';

function StatusBadge({ label, tone }: { label: string; tone: ProjectItem['statusTone'] }) {
  const styles: Record<ProjectItem['statusTone'], string> = {
    live: 'text-[#065F46] bg-[#ECFDF5] border-[#A7F3D0]',
    wip: 'text-[#92400E] bg-[#FFFBEB] border-[#FDE68A]',
    team: 'text-[#1E40AF] bg-[#EFF6FF] border-[#BFDBFE]',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[tone]}`}>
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
      className="fixed inset-0 z-[100] bg-[#11141B]/60 p-4 sm:p-6 overflow-y-auto flex items-start sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl my-6 rounded-2xl bg-white border border-[#E1E4EA] p-5 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E1E4EA]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <StatusBadge label={project.statusLabel} tone={project.statusTone} />
            </div>
            <h3 id="project-modal-title" className="font-heading text-2xl font-bold text-[#11141B]">
              {project.title}
            </h3>
            <p className="text-sm text-[#475063] mt-0.5">{project.tagline}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="w-10 h-10 rounded-lg bg-[#F4F5F7] border border-[#D1D5DF] text-[#11141B] hover:bg-[#E8EBF0] flex items-center justify-center flex-shrink-0"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 my-5 text-sm text-[#475063]">
          {project.screenshot && (
            <div className="rounded-xl overflow-hidden border border-[#E1E4EA] bg-[#12151C]">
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
            <div className="pt-3 border-t border-[#E1E4EA]">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#11141B]">
                  Architecture Flow
                </h4>
                <span className="text-xs text-[#475063]">Illustrative</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {project.architectureFlow.map((node, idx) => (
                  <div key={node.title} className="p-2.5 rounded-lg bg-[#F4F5F7] border border-[#E1E4EA]">
                    <div className="text-xs font-semibold text-[#11141B]">
                      {idx + 1}. {node.title}
                    </div>
                    <div className="text-xs text-[#475063] mt-0.5">{node.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#11141B] mb-1">
              Problem &amp; Outcome
            </h4>
            <p className="text-[#11141B] leading-relaxed">{project.problemSolved}</p>
            <p className="mt-1 leading-relaxed">{project.businessImpact}</p>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#11141B] mb-1">
              Ownership
            </h4>
            <p className="leading-relaxed">{project.roleSummary}</p>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#11141B] mb-1.5">
              Implementation
            </h4>
            <ul className="space-y-1.5">
              {project.allHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#1D4ED8] font-bold" aria-hidden="true">-</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-[#11141B] mb-1.5">
              Checks &amp; Test Notes
            </h4>
            <ul className="space-y-1.5">
              {project.testingNotes.map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <span className="text-[#047857] font-bold" aria-hidden="true">-</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.complianceNote && (
            <p className="text-xs text-[#475063] pt-3 border-t border-[#E1E4EA]">{project.complianceNote}</p>
          )}
        </div>

        <div className="pt-4 border-t border-[#E1E4EA] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#F4F5F7] text-[#11141B] border border-[#E1E4EA]">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub Repo</span>
              </a>
            ) : (
              <span className="px-3 py-2 rounded-lg text-xs font-mono bg-[#F4F5F7] text-[#475063] border border-[#E1E4EA]">
                {project.privateRepoNote ?? 'Private repo'}
              </span>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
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
  return (
    <section id="projects" className="py-14 sm:py-20 border-b border-[#E1E4EA] scroll-mt-16" aria-label="Selected Projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#11141B] tracking-tight">
            Selected Projects
          </h2>
          <p className="text-[#475063] text-sm sm:text-base mt-2">
            Six applications with verified repositories, implementation notes, and live deployments where active.
          </p>
        </div>

        {/* Tier 1: Core Systems Without Screenshots Yet (QuickBite + HireD TMS) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {PRIMARY_PROJECTS.map((project) => (
            <article key={project.id} className="surface-card surface-card-interactive p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#11141B]">{project.title}</h3>
                  <StatusBadge label={project.statusLabel} tone={project.statusTone} />
                </div>

                <p className="text-sm sm:text-base text-[#11141B] leading-relaxed mb-3">{project.summary}</p>

                <ul className="space-y-1.5 text-sm text-[#475063] mb-4">
                  {project.highlights.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-[#1D4ED8] font-bold" aria-hidden="true">-</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {project.architectureFlow && (
                  <div className="pt-3 border-t border-[#E1E4EA] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#475063]">
                    {project.architectureFlow.map((node, idx) => (
                      <span key={node.title} className="inline-flex items-center gap-2">
                        <span className="text-[#11141B] font-semibold">{node.title}</span>
                        <span>({node.detail})</span>
                        {idx < project.architectureFlow!.length - 1 && (
                          <span aria-hidden="true">&rarr;</span>
                        )}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#E1E4EA] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded text-xs font-mono bg-[#F4F5F7] text-[#475063]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-[#11141B] bg-[#F4F5F7] hover:bg-[#E8EBF0] transition-colors"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="px-3 py-2 rounded-lg text-xs font-mono text-[#475063] bg-[#F4F5F7]">
                      {project.privateRepoNote}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title} details`}
                    className="inline-flex items-center px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] transition-colors"
                  >
                    Specs
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tier 2: 4 Shipped UI Projects with Real Screenshots */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SHOWCASE_PROJECTS.map((project) => (
            <article key={project.id} className="surface-card surface-card-interactive overflow-hidden flex flex-col justify-between">
              <div>
                {project.screenshot && (
                  <div className="bg-[#12151C] border-b border-[#E1E4EA] aspect-[16/10] overflow-hidden">
                    <img
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                      width={project.screenshot.width}
                      height={project.screenshot.height}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <h3 className="font-heading text-xl font-bold text-[#11141B]">{project.title}</h3>
                    <StatusBadge label={project.statusLabel} tone={project.statusTone} />
                  </div>

                  <p className="text-sm sm:text-base text-[#11141B] leading-relaxed mb-3">{project.summary}</p>

                  <ul className="space-y-1 text-sm text-[#475063]">
                    {project.highlights.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-[#1D4ED8] font-bold" aria-hidden="true">-</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-[#E1E4EA] flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded text-xs font-mono bg-[#F4F5F7] text-[#475063]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-[#11141B] bg-[#F4F5F7] hover:bg-[#E8EBF0] transition-colors"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors"
                    >
                      <span>{project.demoLabel ?? 'Live site'}</span>
                      <ExternalArrowIcon className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View ${project.title} details`}
                    className="inline-flex items-center px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] transition-colors"
                  >
                    Specs
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal project={selectedProject} onClose={() => onSelectProject(null)} />
      )}
    </section>
  );
}
