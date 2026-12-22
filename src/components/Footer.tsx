import { useEffect, useState } from 'react';
import { smoothScrollTo } from '../hooks/usePortfolioEffects';

const RING_RADIUS = 27.5;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function Footer() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      setProgress(nextProgress);
      setVisible(scrollTop > 300);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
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

  const handleAscend = () => {
    smoothScrollTo(0);
  };

  const progressTheta = progress * 2 * Math.PI;
  const leadPlanetX = 32 + RING_RADIUS * Math.sin(progressTheta);
  const leadPlanetY = 32 - RING_RADIUS * Math.cos(progressTheta);

  return (
    <button
      type="button"
      id="ascend-to-top"
      aria-label="Scroll back to top"
      title="Return to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={handleAscend}
      className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-surface/90 backdrop-blur-md border border-outline-variant/65 hover:border-primary/80 hover:scale-105 shadow-[0_10px_30px_rgba(0,0,0,0.75)] transition-all duration-300 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12 sm:w-14 sm:h-14 overflow-visible"
        aria-hidden="true"
      >
        {/* Cardinal astrolabe tick marks */}
        <g stroke="rgba(233,193,122,0.34)" strokeWidth="0.85" strokeLinecap="round">
          <line x1="32" y1="2.4" x2="32" y2="5.2" />
          <line x1="32" y1="58.8" x2="32" y2="61.6" />
          <line x1="2.4" y1="32" x2="5.2" y2="32" />
          <line x1="58.8" y1="32" x2="61.6" y2="32" />
        </g>

        {/* Inner dashed planetary track & revolving planets */}
        <circle
          cx="32"
          cy="32"
          r="12.5"
          fill="none"
          stroke="rgba(241,236,227,0.16)"
          strokeWidth="0.75"
          strokeDasharray="1.4 2.4"
        />
        <g className="solar-spin">
          <circle cx="44.5" cy="32" r="1.4" fill="#F1ECE3" opacity="0.92" />
          <circle cx="19.5" cy="32" r="0.95" fill="#A29C93" opacity="0.75" />
        </g>

        {/* Back arcs of dual-inclined elliptical solar orbits */}
        <g transform="rotate(32 32 32)">
          <path
            d="M 12 32 A 20 8.5 0 0 1 52 32"
            fill="none"
            stroke="rgba(241,236,227,0.14)"
            strokeWidth="0.75"
          />
        </g>
        <g transform="rotate(-26 32 32)">
          <path
            d="M 10.5 32 A 21.5 7 0 0 1 53.5 32"
            fill="none"
            stroke="rgba(241,236,227,0.22)"
            strokeWidth="0.85"
          />
        </g>

        {/* Central dotted solar corona + luminous sun core + launch vector */}
        <circle
          cx="32"
          cy="32"
          r="9.8"
          fill="none"
          stroke="rgba(233,193,122,0.38)"
          strokeWidth="0.75"
          strokeDasharray="0.9 2.3"
          className="group-hover:stroke-primary/70 transition-colors duration-200"
        />
        <circle
          cx="32"
          cy="32"
          r="7.6"
          fill="#0A0A0C"
          stroke="#E9C17A"
          strokeWidth="1.05"
          className="group-hover:stroke-on-surface transition-colors duration-200"
        />
        <circle
          cx="32"
          cy="32"
          r="6.2"
          fill="rgba(233,193,122,0.10)"
          className="group-hover:fill-[rgba(233,193,122,0.20)] transition-colors duration-200"
        />
        <path
          d="M 32 35 V 29 M 29.4 31.6 L 32 29 L 34.6 31.6"
          fill="none"
          stroke="#F1ECE3"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:-translate-y-0.5 group-hover:stroke-primary transition-all duration-200"
        />

        {/* Front arcs of dual-inclined elliptical solar orbits + miniature planets */}
        <g transform="rotate(32 32 32)">
          <path
            d="M 52 32 A 20 8.5 0 0 1 12 32"
            fill="none"
            stroke="rgba(241,236,227,0.26)"
            strokeWidth="0.8"
            className="group-hover:stroke-on-surface/55 transition-colors duration-200"
          />
          <circle
            cx="15.62"
            cy="36.88"
            r="1.5"
            fill="#F1ECE3"
            stroke="#0A0A0C"
            strokeWidth="0.55"
          />
        </g>

        <g transform="rotate(-26 32 32)">
          <path
            d="M 53.5 32 A 21.5 7 0 0 1 10.5 32"
            fill="none"
            stroke="rgba(233,193,122,0.58)"
            strokeWidth="0.95"
            className="group-hover:stroke-primary transition-colors duration-200"
          />
          {/* Miniature ringed Saturn planet */}
          <circle
            cx="49.61"
            cy="27.99"
            r="1.95"
            fill="#E9C17A"
            stroke="#0A0A0C"
            strokeWidth="0.55"
          />
          <ellipse
            cx="49.61"
            cy="27.99"
            rx="3.9"
            ry="1.05"
            transform="rotate(-12 49.61 27.99)"
            fill="none"
            stroke="#F1ECE3"
            strokeWidth="0.65"
            strokeOpacity="0.85"
          />
        </g>

        {/* Outer orbital bezel track + brass scroll progress arc + double-ring lead node */}
        <circle
          cx="32"
          cy="32"
          r={RING_RADIUS}
          fill="none"
          stroke="rgba(241,236,227,0.10)"
          strokeWidth="0.85"
        />
        <circle
          id="scroll-progress-ring"
          cx="32"
          cy="32"
          r={RING_RADIUS}
          transform="rotate(-90 32 32)"
          fill="none"
          stroke="#E9C17A"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
        />
        <circle
          cx={leadPlanetX}
          cy={leadPlanetY}
          r="4.1"
          fill="none"
          stroke="#E9C17A"
          strokeWidth="0.7"
          strokeOpacity="0.65"
        />
        <circle
          cx={leadPlanetX}
          cy={leadPlanetY}
          r="1.85"
          fill="#F1ECE3"
          stroke="#0A0A0C"
          strokeWidth="0.5"
        />
      </svg>
    </button>
  );
}
