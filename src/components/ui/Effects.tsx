import type { ReactNode, CSSProperties, AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { useMagnetic, useScrollAnimate, useSpotlight } from '../../hooks/usePortfolioEffects';
import type { PortfolioIconName } from '../../types/portfolio';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  distance?: number;
  immediate?: boolean;
  className?: string;
}

export function ScrollReveal({ children, delay = 0, distance = 20, immediate = false, className = '' }: ScrollRevealProps) {
  const ref = useScrollAnimate<HTMLDivElement>(delay, distance, immediate);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function SpotlightCard({ children, className = '', style }: SpotlightCardProps) {
  const spotlight = useSpotlight();
  return (
    <div
      onMouseMove={spotlight.onMouseMove}
      className={`${spotlight.className} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: ReactNode;
}

export function MagneticButton({ strength = 15, children, className = '', ...rest }: MagneticButtonProps) {
  const magnetic = useMagnetic<HTMLButtonElement>(strength);
  return (
    <button
      ref={magnetic.ref}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}

interface MagneticLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  strength?: number;
  children: ReactNode;
}

export function MagneticLink({ strength = 12, children, className = '', ...rest }: MagneticLinkProps) {
  const magnetic = useMagnetic<HTMLAnchorElement>(strength);
  return (
    <a
      ref={magnetic.ref}
      onMouseMove={magnetic.onMouseMove}
      onMouseLeave={magnetic.onMouseLeave}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

export function GitHubIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function ExternalArrowIcon({ className = 'w-3 h-3' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

export function PortfolioIcon({ name, className = 'w-5 h-5' }: { name: PortfolioIconName; className?: string }) {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 3l7 3v5c0 4.5-3 8.4-7 9.9-4-1.5-7-5.4-7-9.9V6l7-3z" />
          <path d="M9.5 12l1.8 1.8 3.5-3.8" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...props}>
          <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" />
        </svg>
      );
    case 'building':
      return (
        <svg {...props}>
          <path d="M4 21h16" />
          <path d="M6 21V5a1 1 0 011-1h10a1 1 0 011 1v16" />
          <path d="M9.5 8h1M13.5 8h1M9.5 12h1M13.5 12h1M10 21v-4h4v4" />
        </svg>
      );
    case 'utensils':
      return (
        <svg {...props}>
          <path d="M4 3v7a3 3 0 003 3v8M7 3v7M16 3v18M16 3a4 4 0 014 4v3a3 3 0 01-3 3h-1" />
        </svg>
      );
    case 'atom':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </svg>
      );
    case 'server':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="7" r="0.8" fill="currentColor" />
          <circle cx="7" cy="17" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'database':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
          <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        </svg>
      );
    case 'credit-card':
      return (
        <svg {...props}>
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <path d="M2.5 10h19M7 15h4" />
        </svg>
      );
    case 'rocket':
      return (
        <svg {...props}>
          <path d="M5 17h14M7 13l4.5-7L17 13H7z" />
          <path d="M12 6V3" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <polygon points="12 3 3 8 12 13 21 8 12 3" />
          <polyline points="3 12.5 12 17.5 21 12.5" />
          <polyline points="3 16.5 12 21.5 21 16.5" />
        </svg>
      );
    case 'cog':
      return (
        <svg {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <polyline points="3 7 12 13 21 7" />
        </svg>
      );
  }
}
