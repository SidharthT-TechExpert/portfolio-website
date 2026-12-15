import { SKILL_CATEGORIES } from '../data/portfolio';
import { useMagnetic } from '../hooks/usePortfolioEffects';
import { PortfolioIcon, ScrollReveal, SpotlightCard } from './ui/Effects';

function MagneticSkillPill({ label, className }: { label: string; className: string }) {
  const magnetic = useMagnetic<HTMLSpanElement>(6);
  return (
    <span
      ref={magnetic.ref}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-mono font-medium transition-all duration-200 cursor-default inline-block ${className}`}
    >
      {label}
    </span>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-28 relative scroll-mt-20 sm:scroll-mt-24" aria-label="Technical Skills">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-10 sm:mb-16">
          <span className="badge-tag mb-4">03. TECHNICAL SKILLS</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            Core Technologies &amp; <span className="gradient-heading">Tooling</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            The frameworks, databases, security controls, and cloud platforms used across my full-stack and backend projects.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SKILL_CATEGORIES.map((category, index) => (
            <ScrollReveal key={category.title} delay={index * 50} className="flex">
              <SpotlightCard className={`glass-card p-5 sm:p-6 flex flex-col gap-3.5 sm:gap-4 w-full ${category.accentClass}`}>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 sm:w-12 h-10 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${category.iconBoxClass}`}
                    aria-hidden="true"
                  >
                    <PortfolioIcon name={category.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="font-heading text-sm sm:text-base font-bold text-slate-100">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {category.skills.map((skill) => (
                    <MagneticSkillPill key={skill} label={skill} className={category.pillClasses} />
                  ))}
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
