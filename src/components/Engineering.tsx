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
    <section id="engineering" className="py-14 sm:py-20 border-b border-[#E1E4EA] scroll-mt-16" aria-label="Engineering Notes and Stack">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* Part 1: 3 Concise Backend & Reliability Notes (Ruled Ledger Layout, No Repeated Card Grid) */}
        <div>
          <div className="max-w-2xl mb-6 sm:mb-8">
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#11141B] tracking-tight">
              Core Engineering Decisions
            </h2>
            <p className="text-[#475063] text-sm sm:text-base mt-2">
              Three recurring problems solved directly in application code.
            </p>
          </div>

          <div className="bg-white border border-[#E1E4EA] rounded-2xl divide-y divide-[#E1E4EA]">
            {ENGINEERING_NOTES.map((note) => {
              const targetId = projectMap[note.projectRef];
              return (
                <div key={note.id} className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start">
                  <div className="lg:col-span-4 space-y-1">
                    <div className="text-xs font-mono text-[#1D4ED8] font-medium">{note.area}</div>
                    <h3 className="font-heading text-lg font-bold text-[#11141B]">{note.title}</h3>
                  </div>

                  <div className="lg:col-span-6 space-y-1 text-sm text-[#475063]">
                    <p className="text-[#11141B] font-medium">{note.summary}</p>
                    <p className="leading-relaxed">{note.mechanism}</p>
                  </div>

                  <div className="lg:col-span-2 lg:text-right">
                    {targetId && (
                      <button
                        type="button"
                        onClick={() => onInspectProject(targetId)}
                        className="text-xs font-semibold text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 py-1"
                      >
                        {note.projectRef} &rarr;
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Compact Stack Directory */}
        <div>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#11141B] mb-5">Technical Stack</h3>
          <div className="bg-white border border-[#E1E4EA] rounded-2xl divide-y divide-[#E1E4EA]">
            {STACK_GROUPS.map((group) => (
              <div key={group.label} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                <div className="sm:w-44 flex-shrink-0 text-sm font-semibold text-[#11141B]">{group.label}</div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#F4F5F7] text-[#11141B] border border-[#E1E4EA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
