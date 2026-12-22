import { useEffect, useState, type MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';

const NAV_ITEMS = [
  { num: '01', label: 'ENGINEERING', id: 'engineering' },
  { num: '02', label: 'PROJECTS', id: 'journey' },
  { num: '03', label: 'PROFILE', id: 'about' },
];

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;

      setScrolled(y > 24);
      setScrollProgress(nextProgress);
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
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
      id="site-header"
      className={`header-enter sticky top-0 z-30 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled
          ? 'bg-surface/90 border-outline-variant shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'bg-surface/75 border-outline-variant/80'
      }`}
    >
      <div className="max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, 'top')}
          className="font-display text-headline-md text-on-surface tracking-tight hover:opacity-90 transition-opacity shrink-0 flex items-center"
        >
          <span className="sr-only">Sidharth T. — Back to top</span>
          <span aria-hidden="true">
            ST<span className="text-primary">/</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-gutter-md md:gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative font-label text-label-md uppercase tracking-[0.12em] md:tracking-widest transition-colors py-1 whitespace-nowrap ${
                  isActive ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="hidden md:inline text-primary/80 mr-1.5 tabular-nums">{item.num}</span>
                <span>{item.label}</span>
                <span
                  className={`nav-indicator absolute left-0 right-0 -bottom-0.5 h-px bg-primary transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-outline-variant rounded-sm font-label text-label-sm uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>CONTACT</span>
            <span className="text-on-surface-variant" aria-hidden="true">
              &darr;
            </span>
          </a>

          <button
            type="button"
            className="sm:hidden inline-flex flex-col justify-center items-center gap-1.5 min-w-[44px] min-h-[44px] border border-outline-variant rounded-sm text-on-surface hover:border-primary transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              className={`w-4 h-px bg-current transition-transform duration-200 ${
                menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''
              }`}
            />
            <span
              className={`w-4 h-px bg-current transition-transform duration-200 ${
                menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Subtle brass scroll horizon hairline */}
      <div
        id="header-scroll-line"
        className="pointer-events-none absolute left-0 right-0 -bottom-px h-px bg-primary/70 origin-left will-change-transform"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Smooth Mobile Navigation Drawer */}
      <div
        className={`sm:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none invisible'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            aria-hidden={!menuOpen}
            className="border-t border-outline-variant bg-surface px-gutter-lg py-gutter-md flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  className={`min-h-[44px] py-2.5 flex items-center justify-between border-b border-outline-variant/60 font-label text-label-md uppercase tracking-widest transition-colors ${
                    isActive ? 'text-primary' : 'text-on-surface'
                  }`}
                >
                  <span>
                    <span className="text-primary/80 mr-2 tabular-nums">{item.num}</span>
                    {item.label}
                  </span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />}
                </a>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="mt-gutter-sm py-2.5 text-center border border-outline-variant font-label text-label-sm uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary transition-colors"
            >
              RESUME PDF &#8599;
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
