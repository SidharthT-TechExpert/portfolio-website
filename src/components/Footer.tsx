import { SOCIAL_LINKS } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { MagneticLink } from './ui/Effects';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-8 pb-12 bg-bg" aria-label="Footer">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.4) 30%, rgba(139,92,246,0.5) 50%, rgba(244,63,94,0.4) 70%, transparent 100%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              className="cursor-pointer font-mono text-2xl font-extrabold text-white flex items-center justify-center gap-1 group mx-auto"
            >
              <span className="sr-only">Back to top</span>
              <span aria-hidden="true" className="flex items-center justify-center gap-1">
                <span className="text-sky-400 group-hover:text-indigo-400 transition-colors">&lt;</span>
                <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                  ST
                </span>
                <span className="text-sky-400 group-hover:text-indigo-400 transition-colors">/&gt;</span>
              </span>
            </button>
            <p className="text-xs text-slate-400 mt-2 font-mono">
              &ldquo;Building ideas into real, scalable products.&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3">
            {SOCIAL_LINKS.map((s) => (
              <MagneticLink
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                strength={12}
                className="px-4 py-2 rounded-full text-xs font-mono font-medium text-slate-400 hover:text-sky-300 transition-all duration-200 bg-white/[0.03] border border-white/[0.07] hover:border-sky-400/40 hover:bg-sky-500/10"
              >
                {s.name}
              </MagneticLink>
            ))}
          </div>

          <div className="w-full max-w-xs h-px bg-white/[0.05]" />

          <div className="text-center">
            <p className="text-xs text-slate-400 font-mono">&copy; {currentYear} Sidharth T. All rights reserved.</p>
            <p className="text-xs text-slate-400 font-mono mt-1">Designed &amp; Built by Sidharth T</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
