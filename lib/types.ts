export interface MetricItem {
  label: string;
  value: string;
  subtext?: string;
}

export interface SystemStatus {
  service: string;
  status: "operational" | "degraded" | "passing";
  latency?: string;
  detail: string;
}

export interface Pillar {
  id: string;
  iconName: string;
  title: string;
  description: string;
  skills: string[];
  colSpan: string; // Tailwind grid span
  accentColor: "blue" | "indigo" | "emerald" | "amber";
}

export interface ArchitectureLayer {
  id: number;
  stepNumber: string;
  title: string;
  subtitle: string;
  iconName: string;
  technologies: string[];
  description: string;
  keyFeatures: string[];
  flowDetail: {
    input: string;
    processing: string;
    output: string;
  };
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  isAiPowered?: boolean;
  problem: string;
  architecture: string;
  technicalDetails: string;
  results: {
    label: string;
    value: string;
  }[];
  techStack: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: "Enterprise SaaS" | "Applied AI" | "Full-Stack" | "DevOps";
  tags: string[];
  metrics?: string;
  githubUrl?: string;
  demoUrl?: string;
}

export interface TechCategory {
  category: string;
  items: {
    name: string;
    badgeText?: string;
    isPrimary?: boolean;
  }[];
}
