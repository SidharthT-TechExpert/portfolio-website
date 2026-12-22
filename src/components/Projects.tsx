import { FEATURED_PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  activeProjectId: string;
  onSelectProjectId: (id: string) => void;
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

export function Projects({
  activeProjectId,
  onSelectProjectId,
  selectedProject,
  onSelectProject,
}: ProjectsProps) {
  return (
    <section
      id="journey"
      className="relative max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 lg:py-24 xl:py-28 border-t border-outline-variant scroll-mt-16"
      aria-label="Project Journey"
    >
      {/* Subtle Midnight Sunset Atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 45% 55% at 80% 25%, rgba(182, 109, 82, 0.055), transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Editorial Heading + Coordinate Signal */}
        <div data-reveal className="md:col-span-5 lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-primary">
              02 / BUILDING TIMELINE
            </span>
            <h2 className="font-display text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.04] text-on-surface">
              Project Journey
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              From individual builds to multi-developer engineering.
            </p>
          </div>

          <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-md max-w-sm">
            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-label text-label-md uppercase tracking-widest text-on-surface">
                SIX PROJECTS / FULL-STACK ENGINEERING
              </span>
              <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0 opacity-80" aria-hidden="true">
                <circle
                  cx="20"
                  cy="20"
                  r="15"
                  fill="none"
                  stroke="rgba(241,236,227,0.16)"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                <circle cx="20" cy="20" r="2" fill="#F1ECE3" fillOpacity="0.7" />
                <circle cx="32" cy="11" r="2.5" fill="#E9C17A" />
              </svg>
            </div>
            <div className="flex items-center gap-gutter-md">
              <span className="w-2 h-px bg-primary shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
                SELECT ANY MILESTONE TO INSPECT
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Vertical Editorial Timeline */}
        <div className="md:col-span-7 lg:col-span-7">
          <ol className="relative pl-6 sm:pl-8 border-l border-outline-variant divide-y divide-outline-variant border-y border-y-outline-variant">
            {FEATURED_PROJECTS.map((project, idx) => {
              const isActive = activeProjectId === project.id;
              return (
                <li
                  key={project.id}
                  data-reveal
                  data-reveal-delay={String(Math.min(idx + 1, 6))}
                  className="relative"
                >
                  <span
                    className={`absolute -left-[29px] sm:-left-[37px] top-7 w-2.5 h-2.5 rounded-full border transition-all duration-300 ease-state-change ${
                      isActive ? 'border-primary bg-primary scale-125' : 'border-outline bg-surface'
                    }`}
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => onSelectProjectId(project.id)}
                    onClick={() => {
                      onSelectProjectId(project.id);
                      onSelectProject(project);
                    }}
                    className={`group w-full text-left py-gutter-md px-gutter-md hover:bg-surface-container/70 transition-colors duration-state-change ease-state-change cursor-pointer ${
                      isActive ? 'bg-surface-container/60' : ''
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-gutter-xs sm:gap-gutter-md">
                      <div className="flex items-baseline gap-gutter-md">
                        <span
                          className={`font-label text-label-md tabular-nums transition-colors ${
                            isActive
                              ? 'text-primary'
                              : 'text-on-surface-variant group-hover:text-primary'
                          }`}
                        >
                          {project.number}
                        </span>
                        <span className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change">
                          {project.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-gutter-md shrink-0">
                        <span
                          className={`font-label text-label-md uppercase tracking-widest ${
                            isActive ? 'text-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          {project.timelineBadge}
                        </span>
                        <span className="font-label text-label-sm uppercase tracking-widest text-primary opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-state-change">
                          INSPECT &#8599;
                        </span>
                      </div>
                    </div>

                    <p className="font-body text-body-md text-on-surface-variant mt-gutter-xs pl-0 sm:pl-8 text-pretty">
                      {project.journeySummary}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => onSelectProject(null)}
        onSelectProject={(next) => {
          onSelectProjectId(next.id);
          onSelectProject(next);
        }}
      />
    </section>
  );
}
