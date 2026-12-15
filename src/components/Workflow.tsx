import { WORKFLOW_STEPS } from '../data/portfolio';
import { PortfolioIcon, ScrollReveal, SpotlightCard } from './ui/Effects';

export function Workflow() {
  return (
    <section id="approach" className="py-14 sm:py-28 relative scroll-mt-20 sm:scroll-mt-24" aria-label="Development Approach">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-10 sm:mb-16">
          <span className="badge-tag mb-4">05. DEVELOPMENT APPROACH</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            How I <span className="gradient-heading">Build Products</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Every project starts with domain boundaries, concurrency guards, and failure-safe architecture before writing UI or API code.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {WORKFLOW_STEPS.map((step, index) => (
            <ScrollReveal key={step.num} delay={index * 60} className="flex">
              <SpotlightCard className="glass-card p-5 sm:p-6 relative group hover:-translate-y-1 transition-all duration-300 w-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="icon-box icon-box-indigo" aria-hidden="true">
                      <PortfolioIcon name={step.icon} className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/25 px-2.5 py-1 rounded-full tabular-nums">
                      STEP {step.num}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-indigo-300 uppercase tracking-wider">
                  Applied in: {step.projectExample}
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
