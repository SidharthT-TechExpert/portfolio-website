import { useEffect, useState, type MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { DownloadIcon } from './ui/Effects';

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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-[#080B11]/95 backdrop-blur-md border-white/[0.11] shadow-[0_8px_30px_-16px_rgba(0,0,0,0.8)]'
          : 'bg-[#080B11]/75 backdrop-blur-sm border-white/[0.06]'
      }`}
    >
      <div
        className="h-[2px] bg-[#2563EB] transition-transform duration-150 origin-left"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[62px] flex items-center justify-between gap-6">
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, 'hero')}
          className="text-lg font-bold tracking-[-0.03em] text-[#F2F4F7] inline-flex items-center whitespace-nowrap py-2"
        >
          <span className="sr-only">Sidharth T — Back to top</span>
          <span aria-hidden="true">
            ST<span className="text-[#3B82F6]">/</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          <nav className="flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#F2F4F7]' : 'text-[#A1AAB7] hover:text-[#F2F4F7]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#3B82F6] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className={`group inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-sm font-medium border transition-all duration-150 whitespace-nowrap ${
              activeSection === 'contact'
                ? 'border-[#3B82F6] text-[#F2F4F7] bg-[#2563EB]/15'
                : 'border-white/[0.16] text-[#F2F4F7] bg-[#0E131B]/90 hover:border-[#3B82F6]/70 hover:bg-[#141C2B]'
            }`}
          >
            <span>Let&apos;s Connect</span>
            <svg
              className="w-3.5 h-3.5 text-[#3B82F6] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex flex-col justify-center items-center gap-1.5 w-11 h-11 rounded-lg bg-[#101318] border border-white/[0.12] text-[#F2F4F7]"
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

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.09] bg-[#101318] px-4 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-3 py-3 min-h-[44px] flex items-center justify-between rounded-lg text-base font-medium transition-colors ${
                  isActive ? 'text-[#F2F4F7] bg-[#151A21]' : 'text-[#A1AAB7] hover:text-[#F2F4F7]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#3478F6]" aria-hidden="true" />}
              </a>
            );
          })}

          <div className="grid grid-cols-2 gap-2.5 pt-3 mt-2 border-t border-white/[0.09]">
            <a href={PROFILE.resumeUrl} download={PROFILE.resumeFileName} onClick={() => setMenuOpen(false)} className="btn-secondary text-sm">
              <DownloadIcon className="w-4 h-4 text-[#A1AAB7]" />
              <span>Resume</span>
            </a>
            <a href="#contact" onClick={(e) => handleAnchorClick(e, 'contact')} className="btn-primary text-sm">
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
