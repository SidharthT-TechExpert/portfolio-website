import { useState } from 'react';
import { ENGINEERING_SIGNALS } from '../data/portfolio';

interface EngineeringProps {
  activeProjectId: string;
  onSelectProjectId: (id: string) => void;
  onInspectProject: (id: string) => void;
}

export function Engineering({
  activeProjectId,
  onSelectProjectId,
  onInspectProject,
}: EngineeringProps) {
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  const toggleSignal = (id: string, projectId: string) => {
    setExpandedKey((prev) => {
      const next = prev === id ? null : id;
      if (next) onSelectProjectId(projectId);
      return next;
    });
  };

  return (
    <section
      id="engineering"
      className="relative overflow-hidden max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-14 sm:py-20 lg:py-24 xl:py-28 border-t border-outline-variant scroll-mt-16"
      aria-label="Engineering Signals"
    >
      {/* Subtle Midnight Sunset Terracotta Glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 48% 55% at 18% 35%, rgba(182, 109, 82, 0.06), rgba(215, 160, 119, 0.018) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div data-reveal className="flex flex-col gap-gutter-sm mb-gutter-xl">
        <span className="font-label text-label-md uppercase tracking-widest text-primary">
          01 / ENGINEERING SIGNALS
        </span>
        <h2 className="font-display text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.04] text-on-surface max-w-2xl text-balance">
          Engineering that holds up.
        </h2>
        <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
          Four problems. Four engineering approaches.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-outline-variant items-stretch">
        {ENGINEERING_SIGNALS.map((signal, idx) => {
          const isActiveProject = activeProjectId === signal.projectId;
          const isOpen = expandedKey === signal.id;

          return (
            <article
              key={signal.id}
              data-reveal
              data-reveal-delay={String((idx % 4) + 1)}
              data-signal-card={signal.projectId}
              className={`bg-surface-container border-r border-b border-outline-variant p-5 sm:p-6 lg:p-8 flex flex-col gap-gutter-sm sm:gap-gutter-md hover:bg-surface-container-high/50 transition-colors duration-state-change ease-state-change ${
                isActiveProject ? 'border-t-2 border-t-primary' : ''
              }`}
            >
              <span
                className={`font-label text-label-md uppercase tracking-widest tabular-nums transition-colors duration-state-change ${
                  isActiveProject ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                {signal.number} / {signal.projectRef.toUpperCase()}
              </span>

              <h3 className="font-headline text-headline-md text-on-surface">{signal.title}</h3>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {signal.summary}
              </p>

              <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
                {signal.stackLabel}
              </span>

              <div
                id={`signal-panel-${signal.id}`}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0 pointer-events-none invisible'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                        PROBLEM
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {signal.problem}
                      </p>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                        ENGINEERING APPROACH
                      </span>
                      <ul className="flex flex-col gap-1 font-body text-body-sm text-on-surface-variant">
                        {signal.approaches.map((item) => (
                          <li key={item}>&middot; {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase tracking-widest text-primary">
                        ARCHITECTURE FLOW
                      </span>
                      <svg
                        viewBox="0 0 420 44"
                        className="w-full h-auto border border-outline-variant bg-surface"
                        role="img"
                        aria-label={signal.diagramAriaLabel}
                      >
                        {signal.diagramBoxes.map((box, i) => {
                          const xPositions = [8, 114, 230, 338];
                          const widths = [86, 94, 90, 74];
                          const x = xPositions[i];
                          const w = widths[i];
                          const cx = x + w / 2;
                          const nextX = xPositions[i + 1];
                          return (
                            <g key={box.label}>
                              <rect
                                x={x}
                                y="10"
                                width={w}
                                height="24"
                                fill="#101012"
                                stroke={box.highlight ? '#E9C17A' : '#262523'}
                                strokeOpacity={box.highlight ? 0.45 : 1}
                                strokeWidth="1"
                              />
                              <text
                                x={cx}
                                y="25"
                                textAnchor="middle"
                                fill={box.highlight ? '#E9C17A' : i === 3 ? '#A29C93' : '#F1ECE3'}
                                fontFamily="Spline Sans Mono, monospace"
                                fontSize="8"
                              >
                                {box.label}
                              </text>
                              {nextX !== undefined && (
                                <>
                                  <line
                                    x1={x + w}
                                    y1="22"
                                    x2={nextX - 6}
                                    y2="22"
                                    stroke="#E9C17A"
                                    strokeWidth="1"
                                  />
                                  <polygon
                                    points={`${nextX - 6},19 ${nextX},22 ${nextX - 6},25`}
                                    fill="#E9C17A"
                                  />
                                </>
                              )}
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-md">
                      <button
                        type="button"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => onInspectProject(signal.projectId)}
                        className="inline-flex items-center gap-gutter-xs border-b border-primary/60 pb-gutter-xs font-label text-label-sm uppercase tracking-widest text-primary hover:border-on-surface hover:text-on-surface transition-colors duration-state-change cursor-pointer"
                      >
                        <span>INSPECT {signal.projectRef.toUpperCase()} &#8599;</span>
                      </button>
                      {signal.githubUrl && (
                        <a
                          href={signal.githubUrl}
                          tabIndex={isOpen ? 0 : -1}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-gutter-xs border-b border-on-surface/40 pb-gutter-xs font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-state-change"
                        >
                          <span>GITHUB &#8599;</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-gutter-md border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => toggleSignal(signal.id, signal.projectId)}
                  aria-expanded={isOpen}
                  aria-controls={`signal-panel-${signal.id}`}
                  className={`w-full flex items-center justify-between gap-gutter-sm font-label text-label-sm uppercase tracking-widest hover:text-primary transition-colors duration-state-change cursor-pointer ${
                    isOpen ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  <span>{isOpen ? 'CLOSE DETAILS −' : 'EXPLORE DETAILS +'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Compact Technical Foundation Line */}
      <div data-reveal className="mt-gutter-xl border-t border-outline-variant pt-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-sm uppercase tracking-widest text-primary shrink-0">
          ENGINEERING FOUNDATION
        </span>
        <p className="font-body text-body-md text-on-surface-variant sm:text-right">
          Node.js · NestJS · Next.js · PostgreSQL · MongoDB · Redis · React · Docker · WebSockets
        </p>
      </div>
    </section>
  );
}
