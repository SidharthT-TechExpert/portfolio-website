import { useState } from 'react';
import { ENGINEERING_NOTES, STACK_GROUPS } from '../data/portfolio';

interface EngineeringProps {
  onInspectProject: (id: string) => void;
}

export function Engineering({ onInspectProject }: EngineeringProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleNote = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#080B11] border-b border-white/[0.09]">
      {/* Technical Stack Section */}
      <section id="skills" className="py-14 sm:py-20 border-b border-white/[0.09] scroll-mt-16" aria-label="Skills and Tech Stack">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-white/[0.09]">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#707B8B]">
                Technical Stack
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F2F4F7] tracking-tight">
                Skills &amp; Architecture Tools
              </h2>
            </div>
            <p className="text-sm text-[#A1AAB7]">
              Highlighted tags mark my primary daily stack across backend services, databases, and client apps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STACK_GROUPS.map((group) => (
              <div key={group.label} className="editorial-panel p-5 sm:p-6 space-y-3.5">
                <h3 className="text-sm font-semibold text-[#F2F4F7]">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className={`px-2.5 py-1 rounded text-xs font-mono border ${
                        item.primary
                          ? 'bg-[#151A21] border-white/[0.2] text-[#F2F4F7] font-medium'
                          : 'bg-[#0B0D10] border-white/[0.08] text-[#A1AAB7]'
                      }`}
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Highlights Section */}
      <section id="highlights" className="py-14 sm:py-20 scroll-mt-16" aria-label="Engineering Highlights">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-white/[0.09]">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#707B8B]">
                Backend Mechanics
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#F2F4F7] tracking-tight">
                Engineering Highlights
              </h2>
            </div>
            <p className="text-sm text-[#A1AAB7]">
              Expand any note to inspect the underlying implementation details.
            </p>
          </div>

          <div className="editorial-panel divide-y divide-white/[0.09]">
            {ENGINEERING_NOTES.map((note) => {
              const isOpen = expandedId === note.id;
              return (
                <article key={note.id} className="p-5 sm:p-7 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-mono text-xs text-[#3478F6]">
                      {note.letter} · {note.area} ({note.projectRef})
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {note.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#151A21] text-[#A1AAB7] border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#F2F4F7]">{note.title}</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#707B8B] block mb-1">
                        Problem
                      </span>
                      <p className="text-[#A1AAB7] leading-relaxed">{note.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#707B8B] block mb-1">
                        Solution
                      </span>
                      <p className="text-[#F2F4F7] leading-relaxed">{note.solution}</p>
                    </div>
                  </div>

                  {isOpen && (
                    <div
                      id={`highlight-panel-${note.id}`}
                      className="p-4 rounded-lg bg-[#151A21] border border-white/[0.09] space-y-3"
                    >
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#3478F6]">
                        Implementation Details
                      </div>
                      <p className="text-sm text-[#F2F4F7] leading-relaxed">{note.details}</p>
                      <div>
                        <button
                          type="button"
                          onClick={() => onInspectProject(note.projectId)}
                          className="text-xs font-medium text-[#3478F6] hover:text-[#F2F4F7] transition-colors py-1"
                        >
                          Open {note.projectRef} case study &rarr;
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => toggleNote(note.id)}
                      aria-expanded={isOpen}
                      aria-controls={`highlight-panel-${note.id}`}
                      className="text-xs font-mono font-medium text-[#A1AAB7] hover:text-[#F2F4F7] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#151A21] border border-white/[0.08] hover:border-white/[0.18] transition-colors"
                    >
                      <span>{isOpen ? 'Hide technical breakdown' : 'Read technical breakdown'}</span>
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectProject(note.projectId)}
                      className="text-xs font-medium text-[#3478F6] hover:text-[#F2F4F7] transition-colors py-1.5"
                    >
                      {note.projectRef} &rarr;
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
