import type { ReactNode, CSSProperties, AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { useMagnetic, useScrollAnimate, useSpotlight } from '../../hooks/usePortfolioEffects';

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
