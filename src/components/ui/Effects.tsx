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
      boxClass: 'bg-[#0C1422] border-white/[0.09]',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <polygon points="12 2.5 20.2 7.25 20.2 16.75 12 21.5 3.8 16.75 3.8 7.25" stroke="#4ADE80" strokeWidth="1.9" fill="rgba(74,222,128,0.12)" />
          <path d="M9.5 14.5V9.5l5 5V9.5" stroke="#4ADE80" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: 'NestJS',
      boxClass: 'bg-[#0C1422] border-white/[0.09]',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M12 3.2c4.4.9 7.5 4.5 7.5 8.8 0 4.6-3.7 8.1-8.2 8.7-3.4-.3-6.3-3-6.3-6.5 0-3.1 2.4-5.5 5.4-5.5 2 0 3.7 1.4 3.7 3.3 0 1.4-1 2.5-2.3 2.7" stroke="#F43F5E" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: 'MongoDB',
      boxClass: 'bg-[#0C1422] border-white/[0.09]',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M12 3c3.4 3.5 5 7 5 10.3 0 3.1-2.1 5.4-5 6.6-2.9-1.2-5-3.5-5-6.6C7 10 8.6 6.5 12 3z" fill="#22C55E" fillOpacity="0.22" stroke="#22C55E" strokeWidth="1.8" />
          <path d="M12 11v9.5" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: 'TypeScript',
      boxClass: 'bg-[#0C1422] border-white/[0.09]',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#2563EB" />
          <path d="M7.5 10.8h5M10 10.8v5.8M14.3 15.8c.4.4 1 .7 1.7.7.9 0 1.5-.5 1.5-1.2 0-.7-.5-1-1.5-1.3-.9-.3-1.4-.6-1.4-1.3 0-.7.6-1.3 1.5-1.3.6 0 1.1.2 1.5.5" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: 'Docker',
      boxClass: 'bg-[#0C1422] border-white/[0.09]',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M3 13.5h15.2c1.4 0 2.4-.5 2.8-1.6-.6-.4-1.4-.4-2 0-.1-.9-.5-1.6-1.2-2.1-.5.6-.6 1.4-.4 2.2H3z" stroke="#38BDF8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M4.2 13.5c.3 3.4 2.8 5.3 6.8 5.3 4 0 6.8-1.9 7.8-5.3" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" strokeWidth="1.6" />
          <rect x="6" y="10" width="2.4" height="2" fill="#38BDF8" />
          <rect x="9.3" y="10" width="2.4" height="2" fill="#38BDF8" />
          <rect x="12.6" y="10" width="2.4" height="2" fill="#38BDF8" />
          <rect x="9.3" y="7.2" width="2.4" height="2" fill="#38BDF8" />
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
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center ${b.boxClass}`}
        >
          {b.svg}
          <span className="sr-only">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
