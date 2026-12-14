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

export interface ProjectItem {
  title: string;
  badge: string;
  badgeClasses: string;
  accentClass: string;
  statusLabel: string;
  statusColor: string;
  isLivePulse?: boolean;
  tagline: string;
  taglineColor: string;
  description: string;
  features: string[];
  bulletColor: string;
  techStack: string[];
  githubUrl?: string;
  githubLabel?: string;
  demoUrl?: string;
  demoClasses?: string;
  delay: number;
}

export interface SkillCategory {
  title: string;
  icon: string;
  accentClass: string;
  iconBoxClass: string;
  pillClasses: string;
  skills: string[];
}

export interface WorkflowStep {
  num: string;
  title: string;
  desc: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  username: string;
  url: string;
}
