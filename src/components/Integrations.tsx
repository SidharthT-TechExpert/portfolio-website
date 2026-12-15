import { ENGINEERING_CASE_STUDIES } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { ScrollReveal, SpotlightCard } from './ui/Effects';

export function Integrations() {
  return (
    <section
      id="highlights"
      className="py-20 sm:py-28 relative scroll-mt-24"
      aria-label="Engineering Highlights and Case Studies"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-12 sm:mb-16">
          <span className="badge-tag mb-4">04. ENGINEERING HIGHLIGHTS</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            Engineering <span className="gradient-heading">Highlights &amp; Case Studies</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Problem, technical approach, illustrative architecture, and verified outcome across key backend systems.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ENGINEERING_CASE_STUDIES.map((study, index) => (
            <ScrollReveal key={study.id} delay={index * 60}>
              <SpotlightCard className={`glass-card ${study.accentClass} p-5 sm:p-8 flex flex-col justify-between h-full`}>
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
                    <span className="badge-tag" style={study.badgeStyle}>
                      {study.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSection(study.projectAnchor)}
                      className="text-[11px] sm:text-xs font-mono text-indigo-300 hover:text-white underline underline-offset-4 decoration-indigo-400/40 transition-colors"
                    >
                      Project: {study.projectRef} &rarr;
                    </button>
                  </div>

                  <div className="mb-4">
                    <h3 className="font-heading text-lg sm:text-xl font-black text-white">{study.title}</h3>
                    <span className="text-[11px] sm:text-xs font-mono text-slate-400">{study.subtitle}</span>
                  </div>

                  <div className="space-y-2.5 text-xs sm:text-sm mb-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-rose-300 font-semibold block">
                        Problem
                      </span>
                      <p className="text-slate-300 leading-relaxed">{study.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-300 font-semibold block">
                        Approach
                      </span>
                      <p className="text-slate-300 leading-relaxed">{study.approach}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 font-semibold block">
                        Outcome
                      </span>
                      <p className="text-slate-300 leading-relaxed">{study.outcome}</p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 mb-6">
                    {study.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-slate-400 font-mono">
                        <span className="text-indigo-400 font-bold flex-shrink-0" aria-hidden="true">
                          ✦
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-slate-400 mb-2 text-center">
                    Illustrative System Flow
                  </div>
                  <div className="font-mono text-xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                    {study.flow.map((node, idx) => (
                      <div key={node.title} className="contents">
                        <div className="text-center flex-1 min-w-[70px]">
                          <div className={`${node.toneClass} font-bold text-[11px] sm:text-xs`}>{node.title}</div>
                          <div className="text-slate-400 text-[9px] sm:text-[10px]">{node.detail}</div>
                        </div>
                        {idx < study.flow.length - 1 && (
                          <span className="text-slate-500 text-sm sm:text-base" aria-hidden="true">
                            &rarr;
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
