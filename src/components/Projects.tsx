import { ADDITIONAL_PROJECTS, FLAGSHIP_PROJECT, PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ExternalArrowIcon, GitHubIcon, MagneticLink, ScrollReveal, SpotlightCard } from './ui/Effects';

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <ScrollReveal delay={project.delay} className="flex">
      <SpotlightCard className={`glass-card ${project.accentClass} flex flex-col justify-between overflow-hidden w-full`}>
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
            <span
              className={`text-[11px] sm:text-xs font-mono font-semibold px-2.5 sm:px-3 py-1 rounded-full border truncate max-w-[70%] ${project.badgeClasses}`}
            >
              {project.badge}
            </span>
            <span className={`flex items-center gap-1.5 text-[10px] font-mono font-semibold flex-shrink-0 ${project.statusColor}`}>
              {project.isLivePulse && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
                  style={{ boxShadow: '0 0 6px #34d399' }}
                />
              )}
              {project.statusLabel}
            </span>
          </div>

          <h3 className="font-heading text-xl sm:text-2xl font-black text-white mb-1.5">{project.title}</h3>
          <p className={`text-xs font-mono mb-4 ${project.taglineColor}`}>{project.tagline}</p>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5">{project.description}</p>

          <div className="mb-5">
            <div className={`text-[10px] font-mono uppercase tracking-widest mb-2.5 font-semibold ${project.taglineColor}`}>
              Key Highlights
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span className={`${project.bulletColor} font-bold mt-0.5 flex-shrink-0`}>&#10022;</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-medium bg-white/[0.04] border border-white/[0.08] text-slate-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="px-5 sm:px-7 pb-5 sm:pb-6 pt-4 border-t border-white/[0.06] flex items-center gap-2.5 sm:gap-3">
          {project.githubUrl && (
            <MagneticLink
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={10}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-all bg-white/[0.04] border border-white/[0.08]"
            >
              <GitHubIcon />
              <span>{project.githubLabel ?? 'GitHub'}</span>
            </MagneticLink>
          )}
          {project.demoUrl && (
            <MagneticLink
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={10}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold hover:text-white transition-all border ${
                project.demoClasses ?? 'text-indigo-300 bg-indigo-600/15 border-indigo-500/25 hover:bg-indigo-600/30'
              }`}
            >
              <span>Live Demo</span>
              <ExternalArrowIcon />
            </MagneticLink>
          )}
        </div>
      </SpotlightCard>
    </ScrollReveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 relative" aria-label="Portfolio Projects">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12 sm:mb-16">
          <span className="badge-tag mb-4">03. ENGINEERING PROJECTS</span>
          <h2 className="font-heading text-3xl sm:text-5xl font-black text-white tracking-tight">
            Featured <span className="gradient-heading">Projects &amp; Systems</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Production-ready full-stack platforms, multi-tenant architectures, real-time AI systems, and secure payment engines.
          </p>
        </ScrollReveal>

        {/* 1. FLAGSHIP PROJECT: QuickBite */}
        <ScrollReveal delay={0} className="mb-8 sm:mb-10">
          <SpotlightCard className="glass-card card-accent-blue p-5 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 sm:w-80 h-64 sm:h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/25 transition-all duration-500" />

            <div className="relative z-10">
              {/* Badges & Status Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-white/[0.07]">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="px-3 sm:px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping absolute inline-flex" />
                      <span className="w-2 h-2 rounded-full bg-indigo-400 relative inline-flex" />
                    </span>
                    {FLAGSHIP_PROJECT.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                    &bull; {FLAGSHIP_PROJECT.repoNote}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
                    <span
                      className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                      style={{ boxShadow: '0 0 8px #34d399' }}
                    />
                    {FLAGSHIP_PROJECT.status}
                  </span>
                </div>
              </div>

              {/* Main Content Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 my-6 sm:my-8 items-start">
                <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                  <h3 className="font-heading text-2xl sm:text-4xl font-black text-white">
                    {FLAGSHIP_PROJECT.title} &mdash;{' '}
                    <span className="gradient-heading-blue">{FLAGSHIP_PROJECT.subtitle}</span>
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-indigo-300 font-semibold">
                    {FLAGSHIP_PROJECT.tagline}
                  </p>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {FLAGSHIP_PROJECT.description}
                  </p>

                  {/* 4-Tier Ecosystem Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-2">
                    {FLAGSHIP_PROJECT.tiers.map((tier) => (
                      <div
                        key={tier.title}
                        className={`p-2 sm:p-2.5 rounded-xl text-center ${
                          tier.highlight
                            ? 'bg-indigo-500/10 border border-indigo-500/30'
                            : 'bg-white/[0.03] border border-white/10'
                        }`}
                      >
                        <div className="text-base sm:text-lg mb-0.5">{tier.icon}</div>
                        <div
                          className={`text-[10px] sm:text-[11px] font-bold font-heading ${
                            tier.highlight ? 'text-indigo-300' : 'text-slate-200'
                          }`}
                        >
                          {tier.title}
                        </div>
                        <div
                          className={`text-[9px] sm:text-[10px] font-mono ${
                            tier.highlight ? 'text-indigo-300/70' : 'text-slate-400'
                          }`}
                        >
                          {tier.subtitle}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Capabilities */}
                <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07] space-y-2.5 sm:space-y-3">
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-indigo-400 font-semibold">
                    Core Architecture &amp; Capabilities
                  </div>
                  <ul className="space-y-2 text-xs text-slate-300 font-sans">
                    {FLAGSHIP_PROJECT.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 sm:gap-2.5">
                        <span className="text-indigo-400 font-bold mt-0.5 flex-shrink-0">✦</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack & Actions Footer */}
              <div className="pt-5 sm:pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1 sm:gap-1.5">
                  {FLAGSHIP_PROJECT.techStack.map((tech) => (
                    <span
                      key={tech.label}
                      className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold border ${tech.classes}`}
                    >
                      {tech.label}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
                  <span className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-semibold text-slate-400 bg-white/[0.03] border border-white/[0.08]">
                    {FLAGSHIP_PROJECT.repoNote}
                  </span>
                  <MagneticLink
                    href={FLAGSHIP_PROJECT.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    strength={12}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white transition-all shadow-md"
                    style={{
                      background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      boxShadow: '0 0 20px rgba(99,102,241,0.4)',
                    }}
                  >
                    <span>Live Preview</span>
                    <ExternalArrowIcon />
                  </MagneticLink>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>

        {/* 2. OTHER FEATURED PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* 3. ADDITIONAL PROJECTS */}
        <ScrollReveal delay={80} className="mt-12 sm:mt-14 mb-6 text-center">
          <span className="badge-tag">ADDITIONAL PROJECTS</span>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {ADDITIONAL_PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
