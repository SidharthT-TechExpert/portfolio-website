import { PROFILE } from '../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      className="py-14 sm:py-20 border-b border-white/[0.09] bg-[#080B11] scroll-mt-16"
      aria-label="About Me"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs tracking-[0.12em] uppercase text-[#707B8B]">
              Background
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F2F4F7] tracking-tight">
              About
            </h2>
            <p className="text-base text-[#F2F4F7] leading-relaxed">
              I&apos;m a project-driven full-stack developer based in Kerala, focused on API design, database integrity and responsive web applications. I enjoy building products independently and collaborating on larger engineering projects.
            </p>
          </div>

          <div className="lg:col-span-7 editorial-panel divide-y divide-white/[0.09]">
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6">
              <span className="font-mono text-xs text-[#707B8B] sm:w-36 flex-shrink-0">Location</span>
              <span className="text-sm font-medium text-[#F2F4F7] sm:text-right">
                {PROFILE.location} · Open to Remote
              </span>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6">
              <span className="font-mono text-xs text-[#707B8B] sm:w-36 flex-shrink-0">Primary Focus</span>
              <span className="text-sm font-medium text-[#F2F4F7] sm:text-right">
                Node.js, NestJS, PostgreSQL, MongoDB, Redis &amp; React / Next.js
              </span>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-6">
              <span className="font-mono text-xs text-[#707B8B] sm:w-36 flex-shrink-0">Team Leadership</span>
              <span className="text-sm text-[#A1AAB7] sm:text-right">
                Led 5-developer Buildathon monorepo delivery on HireD TMS (15 NestJS modules, 3 client apps)
              </span>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-6">
              <span className="font-mono text-xs text-[#707B8B] sm:w-36 flex-shrink-0">Education · 2023</span>
              <div className="text-sm text-[#F2F4F7] sm:text-right">
                <div className="font-medium">Higher Secondary Certificate (Plus Two) &ndash; Computer Science</div>
                <div className="text-[#A1AAB7] text-xs mt-0.5">
                  E.K. Nayanar Smaraka Government Higher Secondary School, Vengad, Kannur, Kerala
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
