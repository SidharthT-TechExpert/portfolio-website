import { useEffect, useState, type MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { DownloadIcon, ExternalArrowIcon } from './ui/Effects';

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Highlights', id: 'highlights' },
  { label: 'About', id: 'about' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 },
    );

    for (const id of ['hero', 'projects', 'skills', 'highlights', 'about', 'contact']) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    }

    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#05080F]/95 border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, 'hero')}
          className="font-mono text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-0.5 whitespace-nowrap"
        >
          <span className="sr-only">Sidharth T — Back to top</span>
          <span aria-hidden="true">
            <span>&lt;ST</span>
            <span className="text-[#3B82F6]">/&gt;</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#2563EB]/25 text-white border border-[#3B82F6]/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[38px] rounded-full text-sm font-semibold text-white bg-white/[0.04] border border-white/[0.15] hover:border-[#3B82F6]/55 hover:bg-[#2563EB]/15 transition-colors whitespace-nowrap"
          >
            <ExternalArrowIcon className="w-3.5 h-3.5 text-[#3B82F6]" />
            <span>Let&apos;s Connect</span>
          </a>

          <button
            type="button"
            className="md:hidden inline-flex flex-col justify-center items-center gap-1.5 w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`w-5 h-0.5 bg-current transition-transform duration-150 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-current transition-opacity duration-150 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-current transition-transform duration-150 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#080C15] px-4 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-3.5 py-3 min-h-[44px] flex items-center rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-white bg-[#2563EB]/20 border border-[#3B82F6]/35' : 'text-slate-200 hover:bg-white/[0.05]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="grid grid-cols-2 gap-2.5 mt-2">
            <a href={PROFILE.resumeUrl} download={PROFILE.resumeFileName} onClick={() => setMenuOpen(false)} className="btn-outline-dark text-sm">
              <DownloadIcon className="w-4 h-4 text-[#3B82F6]" />
              <span>Resume</span>
            </a>
            <a href="#contact" onClick={(e) => handleAnchorClick(e, 'contact')} className="btn-cobalt text-sm">
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
