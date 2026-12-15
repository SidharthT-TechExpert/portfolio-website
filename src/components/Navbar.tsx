import { useEffect, useState, type MouseEvent } from 'react';
import { scrollToSection } from '../hooks/usePortfolioEffects';
import { MagneticLink } from './ui/Effects';

const NAV_ITEMS = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Highlights', id: 'highlights' },
  { label: 'Approach', id: 'approach' },
  { label: 'Contact', id: 'contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    let rafId = 0;

    const updateNav = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 40);

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom > 140) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNav);
      }
    };

    updateNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 px-3 sm:px-4 ${
        scrolled ? 'pt-3 sm:pt-4' : 'pt-4 sm:pt-5'
      }`}
    >
      {scrolled ? (
        <div className="nav-pill px-4 sm:px-5 py-2 flex items-center gap-2 animate-slide-down w-full max-w-[780px]">
          <a
            href="#hero"
            onClick={(e) => handleAnchorClick(e, 'hero')}
            className="group font-mono font-bold tracking-tight text-white flex items-center gap-0.5 mr-1 flex-shrink-0"
          >
            <span className="sr-only">Sidharth T — Back to top</span>
            <span aria-hidden="true" className="flex items-center gap-0.5">
              <span className="text-indigo-400 group-hover:text-amber-400 transition-colors text-sm">&lt;</span>
              <span className="bg-gradient-to-r from-white via-indigo-200 to-amber-300 bg-clip-text text-transparent text-sm font-extrabold">
                ST
              </span>
              <span className="text-indigo-400 group-hover:text-amber-400 transition-colors text-sm">/&gt;</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 font-sans whitespace-nowrap border ${
                    isActive
                      ? 'text-white bg-indigo-500/20 border-indigo-500/40 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <MagneticLink
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            strength={12}
            className="hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white transition-all relative overflow-hidden group shadow-md flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              border: '1px solid rgba(255,255,255,0.18)',
              boxShadow: '0 0 20px rgba(99,102,241,0.4)',
            }}
          >
            <span className="relative z-10">Connect</span>
            <svg
              className="w-3 h-3 relative z-10 group-hover:translate-x-0.5 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </MagneticLink>

          <button
            type="button"
            className="lg:hidden ml-auto flex flex-col justify-center items-center gap-1.5 w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-slate-300"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`w-4 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-4 h-0.5 bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-4 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      ) : (
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => handleAnchorClick(e, 'hero')}
            className="group font-mono text-xl font-bold tracking-tight text-white flex items-center gap-1"
          >
            <span className="sr-only">Sidharth T — Back to top</span>
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="text-indigo-400 group-hover:text-amber-400 transition-colors">&lt;</span>
              <span className="bg-gradient-to-r from-white via-indigo-200 to-amber-300 bg-clip-text text-transparent">
                ST
              </span>
              <span className="text-indigo-400 group-hover:text-amber-400 transition-colors">/&gt;</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 whitespace-nowrap border ${
                    isActive
                      ? 'text-white bg-indigo-500/15 border-indigo-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border-transparent'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <MagneticLink
              href="#contact"
              onClick={(e) => handleAnchorClick(e, 'contact')}
              strength={12}
              className="ml-2 px-4 py-1.5 rounded-full text-sm font-bold text-white transition-all relative overflow-hidden group shadow-md whitespace-nowrap"
              style={{
                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                border: '1px solid rgba(255,255,255,0.18)',
                boxShadow: '0 0 24px rgba(99,102,241,0.35)',
              }}
            >
              Let&apos;s Connect
            </MagneticLink>
          </nav>

          <button
            type="button"
            className="lg:hidden flex flex-col justify-center items-center gap-1.5 w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-slate-300"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`w-5 h-0.5 bg-current transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-current transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      )}

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="fixed top-16 left-3 right-3 glass-nav rounded-2xl border border-white/10 px-5 py-5 flex flex-col gap-1.5 animate-slide-down lg:hidden z-50 shadow-2xl backdrop-blur-3xl bg-black/95"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'text-indigo-300 bg-indigo-500/15 border border-indigo-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="mt-2 text-center py-3 rounded-xl font-bold text-white shadow-md"
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              boxShadow: '0 0 20px rgba(99,102,241,0.35)',
            }}
          >
            Let&apos;s Connect
          </a>
        </nav>
      )}
    </header>
  );
}
