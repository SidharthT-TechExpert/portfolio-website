import { TECH_CLOUD, WORKFLOW_STEPS } from '../data/portfolio';
import { useMagnetic } from '../hooks/usePortfolioEffects';
import { ScrollReveal, SpotlightCard } from './ui/Effects';

function MagneticCloudTag({ label }: { label: string }) {
  const magnetic = useMagnetic<HTMLSpanElement>(10);
  return (
    <span
      ref={magnetic.ref}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-mono font-medium text-slate-300 hover:text-indigo-300 hover:scale-105 transition-all cursor-default bg-white/[0.04] border border-white/[0.08] shadow-md hover:border-indigo-400/40 inline-block"
    >
      {label}
    </span>
  );
}

export function Workflow() {
  return (
    <section className="py-20 sm:py-28 relative" aria-label="Development Approach">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12 sm:mb-16">
          <span className="badge-tag mb-4">04. DEVELOPMENT APPROACH</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            How I <span className="gradient-heading">Build Products</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            A disciplined engineering process focused on shipping secure, maintainable, production-ready software.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-16 sm:mb-24">
          {WORKFLOW_STEPS.map((step, index) => (
            <ScrollReveal key={step.num} delay={index * 80} className="flex">
              <SpotlightCard className="glass-card p-5 sm:p-6 relative group hover:-translate-y-2 transition-all duration-300 w-full">
                <span className="absolute top-4 right-5 font-heading text-4xl sm:text-5xl font-black pointer-events-none select-none text-indigo-500/[0.08] group-hover:text-indigo-400/[0.18] transition-colors">
                  {step.num}
                </span>
                <div className="text-2xl sm:text-3xl mb-4 sm:mb-5">{step.icon}</div>
                <h3 className="font-heading text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={150}>
          <SpotlightCard className="glass-card p-6 sm:p-10 lg:p-12 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 70%)',
              }}
            />
            <span
              className="badge-tag mb-4"
              style={{
                background: 'rgba(99,102,241,0.1)',
                borderColor: 'rgba(99,102,241,0.25)',
                color: '#a5b4fc',
              }}
            >
              TOOLING ECOSYSTEM
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-black text-white mb-3">What I Work With</h3>
            <p className="text-slate-400 max-w-xl mx-auto text-xs sm:text-sm mb-8 sm:mb-10 leading-relaxed">
              Proven technologies and cloud platforms I use daily to turn ambitious product ideas into reliable reality.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 max-w-3xl mx-auto relative z-10">
              {TECH_CLOUD.map((tech) => (
                <MagneticCloudTag key={tech} label={tech} />
              ))}
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
