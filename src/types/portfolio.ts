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
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  statusLabel?: string;
  statusTone?: 'live' | 'wip' | 'team';
  tagline: string;
  summary: string;
  roleSummary: string;
  problemSolved: string;
  businessImpact: string;
  cardHighlights?: string[];
  allHighlights: string[];
  testingNotes: string[];
  architectureFlow?: ArchitectureNode[];
  complianceNote?: string;
  techStack: string[];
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

export interface EngineeringNote {
  id: string;
  letter: string;
  area: string;
  projectRef: string;
  projectId: string;
  title: string;
  problem: string;
  solution: string;
  details: string;
  technologies: string[];
}

export interface StackGroup {
  label: string;
  items: { name: string; primary?: boolean }[];
}

export interface SocialLink {
  name: string;
  username: string;
  url: string;
}
