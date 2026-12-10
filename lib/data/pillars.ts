import { Pillar } from "../types";

export const PILLARS: Pillar[] = [
  {
    id: "enterprise-saas",
    iconName: "Building2",
    title: "Enterprise SaaS & Çok Kiracılı Mimari",
    description:
      "Organizasyon bazlı veri izolasyonu (Multi-Tenancy), granüler rol ve yetkilendirme matrisleri (RBAC), telefon/santral entegrasyonları ve kesintisiz arka plan iş akışları.",
    skills: [
      "Multi-Tenant Isolation",
      "RBAC / ABAC Yetkilendirme",
      "Telephony & Webhook Hub",
      "Event-Driven Architecture",
      "CRM & Pipeline Otomasyonu",
      "Büyük Veri / CSV İçe Aktarma",
    ],
    colSpan: "col-span-12 lg:col-span-7",
    accentColor: "blue",
  },
  {
    id: "full-stack",
    iconName: "Layers",
    title: "Uçtan Uca Full-Stack Mühendisliği",
    description:
      "Next.js App Router ile yüksek performanslı kurumsal ön yüzlerden; TypeScript, PostgreSQL ve Prisma ile atomik işlem güvenliğine sahip backend servislerine uzanan mimari.",
    skills: [
      "Next.js (App Router)",
      "TypeScript & React 19",
      "PostgreSQL & Prisma ORM",
      "Redis & BullMQ Queues",
      "RESTful API & Server Actions",
      "Atomic DB Transactions",
    ],
    colSpan: "col-span-12 lg:col-span-5",
    accentColor: "indigo",
  },
  {
    id: "applied-ai",
    iconName: "BrainCircuit",
    title: "Uygulamalı Yapay Zeka & Akıllı Ajanlar",
    description:
      "LLM'leri oyuncak prototiplerden çıkarıp; doküman işleme (Enterprise RAG), ses kayıtlarından otomatik fırsat çıkarma ve karar destek sistemlerine dönüştüren entegrasyonlar.",
    skills: [
      "Enterprise RAG Sistemleri",
      "Vector DB & pgvector",
      "Whisper / STT Transkripsiyon",
      "LLM Guardrails & Formatting",
      "Autonomous Agents",
      "Duygu & Metin Sınıflandırma",
    ],
    colSpan: "col-span-12 lg:col-span-7",
    accentColor: "indigo",
  },
  {
    id: "devops-platform",
    iconName: "Container",
    title: "DevOps, Konteynerizasyon & Platform",
    description:
      "Docker ile servis orkestrasyonu, GitHub Actions ile otomatik kalite kapıları (CI/CD), Nginx reverse proxy ve üretim ortamı (production-ready) sunucu altyapısı.",
    skills: [
      "Docker & Docker Compose",
      "GitHub Actions CI/CD",
      "Nginx Reverse Proxy & SSL",
      "Linux Server Hardening",
      "Health Checks & Monitoring",
      "Zero-Downtime Deployment",
    ],
    colSpan: "col-span-12 lg:col-span-5",
    accentColor: "emerald",
  },
];
