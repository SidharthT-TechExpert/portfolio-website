import { useEffect, useState, type MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { DownloadIcon } from './ui/Effects';

const NAV_ITEMS = [
  { label: 'Projects', id: 'projects' },
  { label: 'Engineering', id: 'engineering' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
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

    for (const id of ['hero', 'projects', 'engineering', 'about', 'contact']) {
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
    <header className="sticky top-0 z-50 bg-[#F4F5F7]/95 border-b border-[#E1E4EA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, 'hero')}
          className="font-heading text-lg font-extrabold tracking-tight text-[#11141B] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
        >
          Sidharth T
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
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#1D4ED8] bg-[#EFF6FF] font-semibold'
                    : 'text-[#475063] hover:text-[#11141B] hover:bg-black/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Resume PDF</span>
          </a>

          <button
            type="button"
            className="md:hidden inline-flex flex-col justify-center items-center gap-1.5 w-11 h-11 rounded-lg bg-white border border-[#D1D5DF] text-[#11141B]"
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
          className="md:hidden border-t border-[#E1E4EA] bg-white px-4 py-4 flex flex-col gap-1"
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
                  isActive ? 'text-[#1D4ED8] bg-[#EFF6FF] font-semibold' : 'text-[#11141B] hover:bg-[#F4F5F7]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            onClick={() => setMenuOpen(false)}
            className="mt-2 btn-primary w-full justify-center"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </nav>
      )}
    </header>
  );
}
