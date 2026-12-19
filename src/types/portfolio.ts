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

export type ProjectIconKey = 'utensils' | 'mic' | 'cart' | 'truck' | 'music' | 'clipboard';

export interface ProjectItem {
  id: string;
  title: string;
  iconKey: ProjectIconKey;
  iconTintClass: string;
  statusLabel: string;
  statusTone: 'live' | 'wip' | 'team';
  tagline: string;
  summary: string;
  roleSummary: string;
  problemSolved: string;
  businessImpact: string;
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
  area: string;
  projectRef: string;
  title: string;
  summary: string;
  mechanism: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface SocialLink {
  name: string;
  username: string;
  url: string;
}
