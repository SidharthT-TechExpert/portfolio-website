import { PROFILE } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="py-14 sm:py-20 border-b border-[#E1E4EA] scroll-mt-16" aria-label="About Me">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#11141B] tracking-tight">
              Background &amp; Education
            </h2>
            <p className="text-base text-[#11141B] leading-relaxed">
              I am a project-driven full-stack developer based in Kerala, focused on API design, database safety, and responsive web applications built solo or as student team lead.
            </p>
            <p className="text-sm sm:text-base text-[#475063] leading-relaxed">
              My experience comes from independently shipped apps and multi-developer builds such as HireD TMS, covering schema design, RBAC guards, payment verification, and cloud deployment.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E1E4EA] rounded-2xl divide-y divide-[#E1E4EA]">
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4">
              <span className="text-xs font-mono text-[#475063] sm:w-32 flex-shrink-0">Education (2023)</span>
              <div className="text-sm text-[#11141B] sm:text-right">
                <div className="font-semibold">Higher Secondary Certificate (Plus Two) &ndash; Computer Science</div>
                <div className="text-[#475063] text-xs mt-0.5">
                  E.K. Nayanar Smaraka Government Higher Secondary School, Vengad, Kannur, Kerala
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
              <span className="text-xs font-mono text-[#475063] sm:w-32 flex-shrink-0">Primary Focus</span>
              <span className="text-sm font-medium text-[#11141B] sm:text-right">
                Node.js, NestJS, React, PostgreSQL &amp; MongoDB
              </span>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
              <span className="text-xs font-mono text-[#475063] sm:w-32 flex-shrink-0">Location</span>
              <span className="text-sm font-medium text-[#11141B] sm:text-right">
                {PROFILE.location} ({PROFILE.availability})
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
