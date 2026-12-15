export interface Profile {
  name: string;
  title: string;
  headline: string;
  intro: string;
  /** Giriş başlığının altındaki kısa satır */
  tagline: string;
  about: string[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  siteUrl: string;
  /** Özgeçmişin resmî dilli tanıtımı; sitede samimi dilli `about` kullanılır */
  resumeSummary: string[];
  /** Ana sayfadaki "En çok kullandıklarım", soru-cevap ve yapılandırılmış verideki kısa liste */
  featuredSkills: string[];
  skillGroups: { title: string; items: string[] }[];
}

export interface Service {
  id: string;
  /** /hizmetler/<slug> */
  slug: string;
  /** İlgili projeleri bulmak için proje etiketi */
  tag: "AI" | "Otomasyon" | "Web" | "Güvenlik";
  /** Bu hizmeti en iyi gösteren projenin adı (content/projeler/<ad>.mdx) */
  example: string;
  signs: string[];
  scope: string[];
  needs: string[];
  title: string;
  question: string;
  description: string;
}


export interface ProcessStep {
  title: string;
  description: string;
  output: string;
}

export const PROJECT_TAGS = ["AI", "Otomasyon", "Web", "Güvenlik"] as const;
export type ProjectTag = (typeof PROJECT_TAGS)[number];
export const PROJECT_TYPES = ["kişisel", "freelance", "şirket", "hackathon", "eğitim"] as const;
export const PROJECT_STATUSES = ["canlı", "geliştiriliyor", "tamamlandı", "arşiv"] as const;
export const PROJECT_VISUALS = ["dashboard", "chat", "security", "report", "campus"] as const;

/** content/projeler/<slug>.mdx dosyasının üst bilgisi */
export interface Project {
  slug: string;
  title: string;
  summary: string;
  tags: (typeof PROJECT_TAGS)[number][];
  stack: string[];
  order: number;
  featured: boolean;
  visual: (typeof PROJECT_VISUALS)[number];
  start?: string;
  end?: string;
  role?: string;
  type?: (typeof PROJECT_TYPES)[number];
  status?: (typeof PROJECT_STATUSES)[number];
  liveUrl?: string;
  repoUrl?: string;
  cover?: { src: string; alt: string };
  /** Gövdedeki "## Problem" bölümünün ilk paragrafı */
  problem?: string;
  /** Gövdedeki "## Benim rolüm" maddeleri */
  highlights: string[];
  /** Gövdedeki "##" başlıkları (içindekiler) */
  toc: { id: string; title: string }[];
  /** Son anlamlı güncelleme, YYYY-AA-GG */
  updated?: string;
}
