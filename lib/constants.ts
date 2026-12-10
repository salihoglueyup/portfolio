export type SectionId =
  | "hero"
  | "pillars"
  | "architecture"
  | "cases"
  | "projects"
  | "stack"
  | "devops"
  | "contact";

export interface SectionMeta {
  id: SectionId;
  index: number;
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
}

export const SECTIONS: SectionMeta[] = [
  {
    id: "hero",
    index: 1,
    label: "Genel Bakış",
    shortLabel: "Hero",
    badge: "Hardware Core",
    description: "Enterprise Systems & AI Architect",
  },
  {
    id: "pillars",
    index: 2,
    label: "Uzmanlık Alanları",
    shortLabel: "Uzmanlık",
    badge: "Core Pillars",
    description: "Kurumsal Sistemlerin 4 Temel Taşı",
  },
  {
    id: "architecture",
    index: 3,
    label: "Sistem Mimarisi",
    shortLabel: "Mimari",
    badge: "6-Layer Flow",
    description: "Uçtan Uca Kurumsal Mimarinin Anatomisi",
  },
  {
    id: "cases",
    index: 4,
    label: "Vaka Analizleri",
    shortLabel: "Vakalar",
    badge: "Case Studies",
    description: "Ölçek, Uptime ve İş Çıktısı Sağlayan Çözümler",
  },
  {
    id: "projects",
    index: 5,
    label: "Seçkin Projeler",
    shortLabel: "Projeler",
    badge: "Production Code",
    description: "Canlıda Çalışan Mühendislik Çözümleri",
  },
  {
    id: "stack",
    index: 6,
    label: "Teknoloji Yığını",
    shortLabel: "Stack",
    badge: "Tech Matrix",
    description: "Derinlemesine Hakim Olunan Teknolojiler",
  },
  {
    id: "devops",
    index: 7,
    label: "DevOps & Platform",
    shortLabel: "DevOps",
    badge: "CI/CD & Observability",
    description: "Konteynerizasyon ve Kesintisiz Dağıtım",
  },
  {
    id: "contact",
    index: 8,
    label: "İletişim & Danışmanlık",
    shortLabel: "İletişim",
    badge: "Direct Contact",
    description: "Projelerinizi veya Danışmanlık İhtiyaçlarınızı Görüşelim",
  },
];

// Precision studio camera angles framing the Datacenter Monolith
export const CAMERA_CONFIGS: Record<
  SectionId,
  {
    position: [number, number, number];
    lookAt: [number, number, number];
    rotYOffset: number;
  }
> = {
  hero: {
    position: [3.8, 2.4, 7.2],
    lookAt: [0, 0, 0],
    rotYOffset: 0,
  },
  pillars: {
    position: [5.8, 1.6, 5.8],
    lookAt: [0, 0.2, 0],
    rotYOffset: 0.4,
  },
  architecture: {
    position: [-4.2, 4.4, 6.2],
    lookAt: [0, 0.4, 0],
    rotYOffset: -0.5,
  },
  cases: {
    position: [-4.8, -1.2, 6.6],
    lookAt: [0, -0.2, 0],
    rotYOffset: -0.3,
  },
  projects: {
    position: [0.8, 6.2, 5.6],
    lookAt: [0, 0, 0],
    rotYOffset: 0.2,
  },
  stack: {
    position: [-5.6, 2.2, 6.0],
    lookAt: [0, 0, 0],
    rotYOffset: -0.6,
  },
  devops: {
    position: [4.8, -1.6, 6.0],
    lookAt: [0, 0, 0],
    rotYOffset: 0.5,
  },
  contact: {
    position: [0.1, 0.8, 6.4],
    lookAt: [0, 0, 0],
    rotYOffset: 0,
  },
};

// 8 Enterprise Blade Modules metadata
export interface ServerBladeMeta {
  id: string;
  name: string;
  role: string;
  chassisColor: number;
  statusLedColor: number;
  yPos: number;
}

export const SERVER_BLADES: ServerBladeMeta[] = [
  {
    id: "blade-1",
    name: "API GATEWAY ROUTER",
    role: "Edge Security & Rate Limiting",
    chassisColor: 0x121722,
    statusLedColor: 0x10b981,
    yPos: 1.8,
  },
  {
    id: "blade-2",
    name: "AI & RAG INFERENCE BLADE",
    role: "pgvector & LLM Agent Workers",
    chassisColor: 0x131924,
    statusLedColor: 0x34d399,
    yPos: 0.9,
  },
  {
    id: "blade-3",
    name: "MULTI-TENANT CORE BLADE",
    role: "Org Isolation & Business Logic",
    chassisColor: 0x101520,
    statusLedColor: 0x10b981,
    yPos: 0,
  },
  {
    id: "blade-4",
    name: "DISTRIBUTED QUEUE & CACHE",
    role: "BullMQ & Redis High Throughput",
    chassisColor: 0x121722,
    statusLedColor: 0x06b6d4,
    yPos: -0.9,
  },
  {
    id: "blade-5",
    name: "STORAGE & PERSISTENCE BLADE",
    role: "PostgreSQL Multi-Tier Cluster",
    chassisColor: 0x101520,
    statusLedColor: 0x10b981,
    yPos: -1.8,
  },
];
