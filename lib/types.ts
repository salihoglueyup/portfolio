import type { Donemli } from "./donem";

export interface Profile {
  name: string;
  title: string;
  /** Unvanın parçaları; girişte ayrı satırlarda durur */
  roles: string[];
  headline: string;
  intro: string;
  about: string[];
  /** Ne aradığı, tek satır; tarihe göre değişir (lib/donem.ts) */
  availability: Donemli;
  /** Formun başlığının altındaki kısa satır: yazan kişi ne bekleyeceğini bilsin */
  formNote: Donemli;
  /** Özgeçmişteki satır. İndirilen PDF sonradan değişmez: her dönemde doğru kalmalı, "şu an" gibi söz içermemeli. */
  resumeAvailability: string;
  /** Uzaktan, hibrit; işe alım bölümünde ve özgeçmişte */
  workMode: string;
  /** Hakkımda'daki işe alım bölümünün satırları: ad ve değer */
  hiring: [string, Donemli][];
  /** Özgeçmişte beceri gruplarının sonunda durur */
  languages: string;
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
  /** Sayfadaki örnek akış (lib/data/flows.ts anahtarı) */
  flow: string;
  signs: string[];
  scope: string[];
  needs: string[];
  /** Örnek senaryo: yapılmış bir iş değil, sayfada da öyle yazar. `flow` akışını anlatır. */
  scenario: {
    title: string;
    today: string;
    after: string;
    /** Senaryodan forma geçince mesaja yazılan cümle */
    note: string;
  };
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

/** content/projeler/<slug>.mdx dosyasının üst bilgisi */
export interface Project {
  slug: string;
  title: string;
  summary: string;
  tags: (typeof PROJECT_TAGS)[number][];
  stack: string[];
  order: number;
  start?: string;
  end?: string;
  role?: string;
  type?: (typeof PROJECT_TYPES)[number];
  status?: (typeof PROJECT_STATUSES)[number];
  liveUrl?: string;
  repoUrl?: string;
  cover?: { src: string; alt: string };
  /** Ana sayfadaki çizimli kartta ve maddeleri yazılan projede özgeçmişte görünen kısa uyarı (ör. verinin örnek olduğu) */
  note?: string;
  /** Gövdedeki "Benim rolüm" maddeleri */
  highlights: string[];
  /** Gövdedeki "##" başlıkları (içindekiler) */
  toc: { id: string; title: string }[];
  /** Özette ve gövdede geçen teknik adlar (arama için) */
  terms: string[];
  /** Son anlamlı güncelleme, YYYY-AA-GG */
  updated?: string;
}
