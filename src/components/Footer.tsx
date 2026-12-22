import type { MouseEvent } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';

export function Footer() {
  const handleJump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="border-t border-outline-variant bg-surface text-left" aria-label="Footer">
      <div className="max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-y-4 gap-x-gutter-md">
        <span className="font-label text-label-md uppercase tracking-widest text-on-surface-variant">
          ST/ &middot; {PROFILE.regionUpper}
        </span>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-gutter-lg gap-y-2">
            <li>
              <a
                href="#journey"
                onClick={(e) => handleJump(e, 'journey')}
                className="inline-block py-0.5 font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
              >
                WORK
              </a>
            </li>
            <li>
              <a
                href="#engineering"
                onClick={(e) => handleJump(e, 'engineering')}
                className="inline-block py-0.5 font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
              >
                ENGINEERING
              </a>
            </li>
            <li>
              <a
                href="#journey"
                onClick={(e) => handleJump(e, 'journey')}
                className="inline-block py-0.5 font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
              >
                JOURNEY
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={(e) => handleJump(e, 'about')}
                className="inline-block py-0.5 font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
              >
                ABOUT
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-gutter-lg gap-y-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-0.5 font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
          >
            GITHUB
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-0.5 font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
          >
            LINKEDIN
          </a>
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <div className="max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-gutter-md flex flex-wrap items-center justify-between gap-y-2 gap-x-gutter-md">
          <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
            &copy; 2026 SIDHARTH T. &middot; ENGINEERING UNIVERSE
          </span>
          <a
            href="#top"
            onClick={(e) => handleJump(e, 'top')}
            className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
          >
            BACK TO TOP &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
