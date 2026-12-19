import type { ProjectIconKey } from '../../types/portfolio';

export function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function ExternalArrowIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

export function DownloadIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline strokeLinecap="round" strokeLinejoin="round" points="7 10 12 15 17 10" />
      <line strokeLinecap="round" strokeLinejoin="round" x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export function ProjectGlyph({ kind, className = 'w-5 h-5' }: { kind: ProjectIconKey; className?: string }) {
  const shared = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (kind) {
    case 'utensils':
      return (
        <svg {...shared}>
          <path d="M4 3v7a3 3 0 003 3v8M7 3v7M16 3v18M16 3a4 4 0 014 4v3a3 3 0 01-3 3h-1" />
        </svg>
      );
    case 'mic':
      return (
        <svg {...shared}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 10v1a7 7 0 0014 0v-1M12 18v3M8 21h8" />
        </svg>
      );
    case 'cart':
      return (
        <svg {...shared}>
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="18" cy="20" r="1.5" />
          <path d="M2 3h3l2.5 12h11l2-8H6" />
        </svg>
      );
    case 'truck':
      return (
        <svg {...shared}>
          <rect x="2" y="5" width="12" height="11" rx="1.5" />
          <path d="M14 9h4.5l3 3.5V16H14V9z" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17.5" cy="18" r="2" />
        </svg>
      );
    case 'music':
      return (
        <svg {...shared}>
          <path d="M9 18V5l10-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="16" cy="16" r="3" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg {...shared}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4h6v2H9zM9 11h6M9 15h4" />
        </svg>
      );
  }
}

export function HeroTechBadges() {
  const badges = [
    {
      label: 'Node.js',
      color: 'text-emerald-400',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <polygon points="12 2.5 20 7.2 20 16.8 12 21.5 4 16.8 4 7.2 12 2.5" />
          <path d="M9 14.5V9.5l6 5V9.5" />
        </svg>
      ),
    },
    {
      label: 'NestJS',
      color: 'text-rose-400',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3c4.5 1 7.5 4.8 7.5 9.2 0 4.8-3.8 8.3-8.5 8.8-3.6-.3-6.5-3.2-6.5-6.8 0-3.3 2.5-5.8 5.6-5.8 2.2 0 4 1.6 4 3.7" />
        </svg>
      ),
    },
    {
      label: 'MongoDB',
      color: 'text-emerald-400',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12 3c3.5 3.6 5.2 7.2 5.2 10.6 0 3.2-2.2 5.6-5.2 6.8-3-1.2-5.2-3.6-5.2-6.8C6.8 10.2 8.5 6.6 12 3z" />
          <path d="M12 12v9.5" />
        </svg>
      ),
    },
    {
      label: 'TypeScript',
      color: 'text-blue-400',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 10.5h5M10 10.5v6M14.5 15.8c.4.5 1 .7 1.7.7 1 0 1.6-.5 1.6-1.3 0-.8-.5-1.1-1.6-1.4-1-.3-1.5-.7-1.5-1.4 0-.8.7-1.4 1.6-1.4.7 0 1.2.2 1.6.6" />
        </svg>
      ),
    },
    {
      label: 'Docker',
      color: 'text-sky-400',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M3 13.5h15.5c1.5 0 2.5-.6 3-1.8-.6-.4-1.5-.4-2.1 0-.1-1-.6-1.8-1.4-2.3-.5.7-.7 1.5-.5 2.4H3z" />
          <path d="M4.5 13.5c.3 3.5 3 5.5 7 5.5 4.2 0 7.2-2 8.2-5.5" />
          <rect x="6" y="10" width="2.5" height="2" />
          <rect x="9.5" y="10" width="2.5" height="2" />
          <rect x="13" y="10" width="2.5" height="2" />
          <rect x="9.5" y="7" width="2.5" height="2" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Core stack">
      {badges.map((b) => (
        <div
          key={b.label}
          title={b.label}
          className={`w-10 h-10 rounded-xl bg-[#0B1019] border border-white/[0.1] flex items-center justify-center ${b.color}`}
        >
          {b.svg}
          <span className="sr-only">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
