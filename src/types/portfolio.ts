export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
  website?: string;
  formLoadedAt?: number;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  errors?: string[];
}

export interface ArchitectureFlowNode {
  tag: string;
  label: string;
  responsibility: string;
  guard: string;
  accent?: boolean;
}

export interface ProjectChallenge {
  label: string;
  text: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortName: string;
  domain: string;
  statusLabel: string;
  timelineBadge: string;
  journeySummary: string;
  isOrbiting?: boolean;
  roleTitle: string;
  ownershipLine: string;
  badgeLabel: string;
  orbitShell: 'inner' | 'outer';
  desc: string;
  techStack: string[];
  techShort: string;
  fullStack?: string[];
  previewRoute: string;
  flowSummary: string;
  architectureNodes: ArchitectureFlowNode[];
  challenges: ProjectChallenge[];
  testingNotes: string[];
  complianceNote?: string;
  screenshot?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  githubUrl?: string;
  privateRepoNote?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface EngineeringSignal {
  id: string;
  number: string;
  title: string;
  projectRef: string;
  projectId: string;
  summary: string;
  problem: string;
  approaches: string[];
  stackLabel: string;
  githubUrl?: string;
  diagramBoxes: Array<{ label: string; highlight?: boolean }>;
  diagramAriaLabel: string;
}

export interface SocialLink {
  name: string;
  username: string;
  url: string;
}
