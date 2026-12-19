import { ENGINEERING_NOTES, STACK_GROUPS } from '../data/portfolio';

interface EngineeringProps {
  onInspectProject: (id: string) => void;
}

export function Engineering({ onInspectProject }: EngineeringProps) {
  const projectMap: Record<string, string> = {
    Electro: 'electro',
    'Speak & Shine': 'speak-and-shine',
    'QuickBite · HireD TMS': 'quickbite',
  };

  return (
    <div className="border-b border-white/[0.07]">
      {/* Technical Stack Section */}
      <section id="skills" className="py-12 sm:py-16 scroll-mt-16" aria-label="Technical Skills">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5 mb-7">
            <span className="text-[#3B82F6] font-mono" aria-hidden="true">/</span>
            <span>Skills &amp; Stack</span>
          </h2>

          <div className="dark-card divide-y divide-white/[0.08]">
            {STACK_GROUPS.map((group) => (
              <div key={group.label} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-6">
                <div className="sm:w-44 flex-shrink-0 text-sm font-semibold text-white">{group.label}</div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#121927] text-slate-200 border border-white/[0.07]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Highlights Section */}
      <section id="highlights" className="pb-14 sm:pb-16 scroll-mt-16" aria-label="Engineering Highlights">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5 mb-7">
            <span className="text-[#3B82F6] font-mono" aria-hidden="true">/</span>
            <span>Engineering Highlights</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
            {ENGINEERING_NOTES.map((note) => {
              const targetId = projectMap[note.projectRef];
              return (
                <article key={note.id} className="dark-card p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="text-xs font-mono text-[#60A5FA]">{note.area}</div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-white leading-snug">{note.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{note.mechanism}</p>
                  </div>

                  {targetId && (
                    <div className="pt-3 border-t border-white/[0.07]">
                      <button
                        type="button"
                        onClick={() => onInspectProject(targetId)}
                        className="text-xs font-semibold text-[#60A5FA] hover:text-white transition-colors py-1"
                      >
                        {note.projectRef} &rarr;
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
