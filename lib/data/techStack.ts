import { TechCategory } from "../types";

export const TECH_STACK: TechCategory[] = [
  {
    category: "Frontend & Kurumsal UI",
    items: [
      { name: "Next.js 15 (App Router)", isPrimary: true, badgeText: "Core" },
      { name: "TypeScript", isPrimary: true, badgeText: "Strict" },
      { name: "React 19", isPrimary: true },
      { name: "Tailwind CSS v4", isPrimary: true },
      { name: "Lucide Icons" },
      { name: "Framer Motion (Minimal)" },
    ],
  },
  {
    category: "Backend, API & Runtimes",
    items: [
      { name: "Node.js (LTS)", isPrimary: true, badgeText: "Core" },
      { name: "REST & Webhook Hubs", isPrimary: true },
      { name: "Server Actions & Route Handlers" },
      { name: "Redis & BullMQ Queues", isPrimary: true, badgeText: "Async" },
      { name: "WebSocket & SSE" },
      { name: "JWT & RBAC Middleware" },
    ],
  },
  {
    category: "Veritabanı & Önbellek",
    items: [
      { name: "PostgreSQL", isPrimary: true, badgeText: "Primary DB" },
      { name: "Prisma ORM", isPrimary: true, badgeText: "Type-Safe" },
      { name: "pgvector", isPrimary: true, badgeText: "AI Vector" },
      { name: "Redis Caching", isPrimary: true },
      { name: "Multi-Tenant Schemas" },
      { name: "ACID Transactions" },
    ],
  },
  {
    category: "Yapay Zeka & Akıllı Sistemler",
    items: [
      { name: "LLM Orchestration & Prompts", isPrimary: true, badgeText: "AI" },
      { name: "RAG & Document Chunking", isPrimary: true },
      { name: "OpenAI Whisper (STT)", isPrimary: true },
      { name: "Vector Similarity Search" },
      { name: "Structured JSON Outputs" },
      { name: "Autonomous Decision Agents" },
    ],
  },
  {
    category: "DevOps & Sunucu Altyapısı",
    items: [
      { name: "Docker & Docker Compose", isPrimary: true, badgeText: "Container" },
      { name: "GitHub Actions CI/CD", isPrimary: true, badgeText: "Automated" },
      { name: "Nginx Reverse Proxy", isPrimary: true },
      { name: "Linux Server Hardening" },
      { name: "SSL / Certbot Auto" },
      { name: "Zero-Downtime Deploy" },
    ],
  },
];
