export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai_automation' | 'web_development' | 'voice_agent' | 'all';
  image: string;
  summary: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  deliverables: string[];
  caseStudy: {
    client: string;
    challenge: string;
    solution: string;
    roi: string;
  };
}

export interface SkillItem {
  name: string;
  iconName: string;
  category: 'automation' | 'web' | 'ai' | 'cloud';
  proficiency: number;
  highlight: string;
  hexColor?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  outcome: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  metric: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}
