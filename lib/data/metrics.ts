import { MetricItem, SystemStatus } from "../types";

export const HERO_METRICS: MetricItem[] = [
  { label: "Mühendislik Deneyimi", value: "4+ Yıl", subtext: "Full-Stack & Mimari" },
  { label: "Kurumsal Çözüm", value: "15+", subtext: "Production Deployment" },
  { label: "Sistem Uptime Oranı", value: "%99.98", subtext: "Yüksek Erişilebilirlik" },
  { label: "Entegre Servis & API", value: "30+", subtext: "Telephony, CRM, AI, Cloud" },
];

export const SYSTEM_STATUSES: SystemStatus[] = [
  { service: "API Gateway & Router", status: "operational", latency: "18ms", detail: "Next.js Route Handlers / Rate Limited" },
  { service: "Database Cluster", status: "operational", latency: "6ms", detail: "PostgreSQL Multi-Tenant / Prisma ORM" },
  { service: "Asynchronous Worker Queue", status: "operational", latency: "42ms", detail: "Redis + BullMQ / Job Processing" },
  { service: "AI Inference & RAG Pipeline", status: "operational", latency: "140ms", detail: "Vector DB / LLM Agents Active" },
  { service: "CI/CD & Container Registry", status: "passing", detail: "Docker Compose / GitHub Actions Passed" },
];
