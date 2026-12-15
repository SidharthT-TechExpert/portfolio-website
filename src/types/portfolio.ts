export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  errors?: string[];
}

export interface ArchitectureNode {
  title: string;
  detail: string;
  toneClass: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  badgeClasses: string;
  accentClass: string;
  statusLabel: string;
  statusColor: string;
  isLivePulse?: boolean;
  tagline: string;
  taglineColor: string;
  plainSummary: string;
  description: string;
  roleSummary: string;
  problemSolved: string;
  businessImpact: string;
  testingNotes: string[];
  architectureFlow?: ArchitectureNode[];
  complianceNote?: string;
  features: string[];
  allHighlights: string[];
  bulletColor: string;
  techStack: string[];
  screenshot?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  githubUrl?: string;
  githubLabel?: string;
  privateRepoNote?: string;
  demoUrl?: string;
  demoLabel?: string;
  demoClasses?: string;
  delay: number;
}

export type PortfolioIconName =
  | 'shield'
  | 'bolt'
  | 'building'
  | 'utensils'
  | 'atom'
  | 'server'
  | 'database'
  | 'credit-card'
  | 'rocket'
  | 'compass'
  | 'layers'
  | 'cog'
  | 'mail';

export interface SkillCategory {
  title: string;
  icon: PortfolioIconName;
  accentClass: string;
  iconBoxClass: string;
  pillClasses: string;
  skills: string[];
}

export interface EngineeringCaseStudy {
  id: string;
  badge: string;
  projectRef: string;
  projectAnchor: string;
  title: string;
  subtitle: string;
  problem: string;
  approach: string;
  outcome: string;
  points: string[];
  flow: ArchitectureNode[];
  accentClass: string;
  iconBoxClass: string;
  badgeStyle: { background: string; borderColor: string; color: string };
}

export interface WorkflowStep {
  num: string;
  title: string;
  projectExample: string;
  desc: string;
  icon: PortfolioIconName;
}

export interface SocialLink {
  name: string;
  username: string;
  url: string;
}
