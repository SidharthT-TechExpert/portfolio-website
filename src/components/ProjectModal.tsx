import { useEffect, useRef, useState } from 'react';
import { FEATURED_PROJECTS } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(2);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [stageView, setStageView] = useState<'architecture' | 'screenshot'>('architecture');

  const currentIndex = project
    ? FEATURED_PROJECTS.findIndex((item) => item.id === project.id)
    : 0;
  const prevProject =
    FEATURED_PROJECTS[
      (currentIndex - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    ];
  const nextProject = FEATURED_PROJECTS[(currentIndex + 1) % FEATURED_PROJECTS.length];

  // Reset node highlight & scroll position whenever active project changes
  useEffect(() => {
    if (!project) return;
    const accentIdx = project.architectureNodes.findIndex((n) => n.accent);
    setSelectedNodeIdx(accentIdx >= 0 ? accentIdx : 0);
    setIsSimulating(false);
    setStageView('architecture');
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [project]);

  // Step-by-step interactive flow simulator
  useEffect(() => {
    if (!isSimulating || !project) return;
    const timer = window.setInterval(() => {
      setSelectedNodeIdx((prev) => (prev + 1) % project.architectureNodes.length);
    }, 1150);
    return () => window.clearInterval(timer);
  }, [isSimulating, project]);

  // Body scroll lock, Escape / ArrowLeft / ArrowRight + Tab focus trap
  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft') {
        onSelectProject(prevProject);
        return;
      }
      if (e.key === 'ArrowRight') {
        onSelectProject(nextProject);
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusables.length) return;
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
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  if (!project) return null;

  const activeNode =
    project.architectureNodes[selectedNodeIdx] ?? project.architectureNodes[0];

  return (
    <div
      id="project-modal"
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-gutter-lg bg-surface/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        id="project-modal-panel"
        className="modal-panel-enter w-full sm:max-w-3xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto overflow-x-hidden bg-surface-container border-t sm:border border-outline-variant p-4 sm:p-gutter-lg md:p-gutter-xl space-y-4 sm:space-y-gutter-lg"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 75% 45% at 88% 0%, rgba(182, 109, 82, 0.08), transparent 70%)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <header className="flex items-start justify-between gap-3 border-b border-outline-variant pb-3 sm:pb-gutter-md">
          <div className="flex flex-wrap items-center gap-x-gutter-md gap-y-1 min-w-0">
            <span
              id="modal-signal"
              className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-primary tabular-nums"
            >
              SIGNAL / {project.number} &middot; {project.statusLabel}
            </span>
            <span
              id="modal-role"
              className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant"
            >
              {project.roleTitle}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            id="modal-close-btn"
            aria-label="Close project details"
            onClick={onClose}
            className="inline-flex items-center gap-gutter-xs border border-outline-variant px-2.5 py-1 font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-state-change ease-state-change shrink-0 cursor-pointer"
          >
            <span>CLOSE</span>
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        {/* Modal Title & Summary */}
        <div className="flex flex-col gap-1.5 sm:gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              id="modal-title"
              className="font-display text-[32px] leading-[34px] sm:text-display-md-mobile md:text-display-md text-on-surface"
            >
              {project.title}
            </h3>
            <span
              id="modal-counter"
              className="font-label text-[11px] sm:text-label-sm uppercase tracking-widest text-on-surface-variant tabular-nums"
            >
              PROJECT {project.number} / 0{FEATURED_PROJECTS.length}
            </span>
          </div>
          <p
            id="modal-desc"
            className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty max-w-prose"
          >
            {project.desc}
          </p>
        </div>

        {/* Framed Interactive Architecture & Screenshot Stage */}
        <div className="border border-outline-variant bg-surface flex flex-col justify-between overflow-hidden">
          <div className="px-3 sm:px-gutter-md py-2.5 border-b border-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-surface-container/60">
            <span className="font-label text-[10.5px] sm:text-label-md uppercase tracking-widest text-on-surface-variant truncate min-w-0">
              {project.previewRoute}
            </span>
            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
              {project.screenshot && (
                <div className="inline-flex border border-outline-variant">
                  <button
                    type="button"
                    onClick={() => setStageView('architecture')}
                    className={`px-2 py-1 font-label text-[10px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest transition-colors ${
                      stageView === 'architecture'
                        ? 'bg-surface-container-high text-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    ARCHITECTURE
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSimulating(false);
                      setStageView('screenshot');
                    }}
                    className={`px-2 py-1 font-label text-[10px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest transition-colors border-l border-outline-variant ${
                      stageView === 'screenshot'
                        ? 'bg-surface-container-high text-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    SCREENSHOT
                  </button>
                </div>
              )}

              {stageView === 'architecture' && (
                <button
                  type="button"
                  onClick={() => setIsSimulating((prev) => !prev)}
                  className={`border px-2 py-1 font-label text-[10px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest transition-colors cursor-pointer shrink-0 ${
                    isSimulating
                      ? 'border-primary text-primary bg-primary/10'
                      : 'border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
                  }`}
                >
                  {isSimulating ? 'STOP FLOW ■' : 'SIMULATE FLOW ▸'}
                </button>
              )}
            </div>
          </div>

          <div className="p-3 sm:p-gutter-lg flex flex-col gap-3 sm:gap-gutter-md">
            {stageView === 'screenshot' && project.screenshot ? (
              <div className="space-y-gutter-sm">
                <div className="border border-outline-variant bg-surface-container overflow-hidden">
                  <img
                    src={project.screenshot.src}
                    alt={project.screenshot.alt}
                    width={project.screenshot.width}
                    height={project.screenshot.height}
                    loading="lazy"
                    className="w-full h-auto block object-cover"
                  />
                </div>
                {project.complianceNote && (
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {project.complianceNote}
                  </p>
                )}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-gutter-sm font-label text-[11px] uppercase tracking-widest text-on-surface-variant">
                  <span>CLICK ANY NODE TO INSPECT</span>
                  <span className="hidden sm:inline text-primary truncate">{project.flowSummary}</span>
                </div>

                {/* Interactive 2x2 Architecture Node Grid matching reference on ALL screen sizes */}
                <div className="grid grid-cols-2 gap-2 sm:gap-gutter-sm">
                  {project.architectureNodes.map((node, idx) => {
                    const isNodeSelected = idx === selectedNodeIdx;
                    return (
                      <button
                        key={node.tag}
                        type="button"
                        onClick={() => {
                          setIsSimulating(false);
                          setSelectedNodeIdx(idx);
                        }}
                        className={`text-left border p-2.5 sm:p-gutter-md transition-colors duration-state-change cursor-pointer ${
                          isNodeSelected
                            ? 'bg-surface-container-high border-primary'
                            : 'bg-surface-container border-outline-variant hover:border-outline'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-0.5 sm:mb-1">
                          <span
                            className={`font-label text-[9.5px] sm:text-[11px] uppercase tracking-wider sm:tracking-widest truncate ${
                              isNodeSelected ? 'text-primary' : 'text-on-surface-variant'
                            }`}
                          >
                            {node.tag}
                          </span>
                          <span
                            className={`font-label text-xs shrink-0 ${
                              isNodeSelected ? 'text-primary' : 'text-outline'
                            }`}
                            aria-hidden="true"
                          >
                            {idx < project.architectureNodes.length - 1 ? '→' : '•'}
                          </span>
                        </div>
                        <div className="font-title text-[13px] sm:text-base font-medium text-on-surface leading-tight">
                          {node.label}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Node Responsibility & Edge-Case Guard Readout (Visible Above Fold on Mobile) */}
                {activeNode && (
                  <div className="border-t border-outline-variant pt-3 sm:pt-gutter-md grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-gutter-md">
                    <div className="sm:col-span-4">
                      <span className="block font-label text-[10px] sm:text-[11px] uppercase tracking-widest text-primary">
                        NODE {activeNode.tag}
                      </span>
                      <span className="block font-title text-sm font-medium text-on-surface mt-0.5 sm:mt-1">
                        {activeNode.label}
                      </span>
                    </div>
                    <div className="sm:col-span-4">
                      <span className="block font-label text-[10px] sm:text-[11px] uppercase tracking-widest text-on-surface-variant">
                        RESPONSIBILITY
                      </span>
                      <p className="font-body text-[12.5px] sm:text-body-sm text-on-surface mt-0.5 sm:mt-1 leading-snug">
                        {activeNode.responsibility}
                      </p>
                    </div>
                    <div className="sm:col-span-4">
                      <span className="block font-label text-[10px] sm:text-[11px] uppercase tracking-widest text-on-surface-variant">
                        EDGE-CASE GUARD
                      </span>
                      <p className="font-body text-[12.5px] sm:text-body-sm text-on-surface-variant mt-0.5 sm:mt-1 leading-snug">
                        {activeNode.guard}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="border-t border-outline-variant pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm uppercase tracking-widest text-on-surface">
                {project.ownershipLine}
              </span>
              <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
                {project.badgeLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Numbered Engineering Challenges */}
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">
            ENGINEERING CHALLENGES
          </span>
          <ol className="divide-y divide-outline-variant border-y border-outline-variant">
            {project.challenges.map((ch) => (
              <li
                key={ch.label}
                className="py-gutter-sm grid grid-cols-1 sm:grid-cols-12 gap-gutter-xs sm:gap-gutter-md"
              >
                <span className="sm:col-span-4 font-label text-label-md uppercase tracking-widest text-on-surface-variant tabular-nums">
                  {ch.label}
                </span>
                <p className="sm:col-span-8 font-body text-body-md text-on-surface text-pretty">
                  {ch.text}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Verification Notes */}
        {project.testingNotes.length > 0 && (
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
              VERIFICATION NOTES
            </span>
            <ul className="flex flex-col gap-1 font-body text-body-sm text-on-surface-variant">
              {project.testingNotes.map((note) => (
                <li key={note}>&middot; {note}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Modal Footer: Stack, Actions & Prev/Next */}
        <footer className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-outline-variant">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
                TECHNOLOGY STACK
              </span>
              <span className="font-label text-label-md uppercase text-on-surface">
                {project.techStack.join(' · ')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs border border-primary/50 px-gutter-sm py-1.5 font-label text-label-md uppercase tracking-widest text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
                >
                  <span>LIVE SITE &#8599;</span>
                </a>
              )}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs border border-outline-variant px-gutter-sm py-1.5 font-label text-label-md uppercase tracking-widest text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors duration-state-change ease-state-change"
                >
                  <span>GITHUB &#8599;</span>
                </a>
              ) : (
                project.privateRepoNote && (
                  <span className="inline-flex items-center border border-outline-variant px-gutter-sm py-1.5 font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
                    {project.privateRepoNote}
                  </span>
                )
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  scrollToSection('journey');
                }}
                className="inline-flex items-center gap-gutter-xs border-b border-primary pb-gutter-xs font-label text-label-md uppercase tracking-widest text-primary hover:text-on-surface hover:border-on-surface transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span>PROJECT TIMELINE &darr;</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-outline-variant">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span aria-hidden="true">&larr;</span>
              <span>PREV &middot; {prevProject.shortName}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span>NEXT &middot; {nextProject.shortName}</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
