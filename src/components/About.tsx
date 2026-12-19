import { PROFILE } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16 border-b border-white/[0.07] scroll-mt-16" aria-label="About Me">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
              <span className="text-[#3B82F6] font-mono" aria-hidden="true">/</span>
              <span>About</span>
            </h2>
            <p className="text-base text-slate-200 leading-relaxed">
              Project-driven full-stack developer based in Kerala, focused on API design, database integrity, and responsive web applications built solo or as student team lead.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              My experience spans independently built apps and multi-developer projects like HireD TMS, covering schema design, RBAC guards, payment verification, and cloud deployment.
            </p>
          </div>

          <div className="lg:col-span-6 dark-card divide-y divide-white/[0.08]">
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4">
              <span className="text-xs font-mono text-slate-400 sm:w-32 flex-shrink-0">Education (2023)</span>
              <div className="text-sm text-white sm:text-right">
                <div className="font-semibold">Higher Secondary Certificate (Plus Two) &ndash; Computer Science</div>
                <div className="text-slate-300 text-xs mt-0.5">
                  E.K. Nayanar Smaraka Government Higher Secondary School, Vengad, Kannur, Kerala
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
              <span className="text-xs font-mono text-slate-400 sm:w-32 flex-shrink-0">Primary Focus</span>
              <span className="text-sm font-medium text-white sm:text-right">
                Node.js, NestJS, React, PostgreSQL &amp; MongoDB
              </span>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
              <span className="text-xs font-mono text-slate-400 sm:w-32 flex-shrink-0">Location</span>
              <span className="text-sm font-medium text-white sm:text-right">
                {PROFILE.location} ({PROFILE.availability})
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
