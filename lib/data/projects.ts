import { Project } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Multi-Tenant Enterprise SaaS Core",
    description:
      "Kurumsal firmalar için organizasyon, şube ve rol bazlı tam veri izolasyonu sunan, ölçeklenebilir SaaS çekirdek mimarisi.",
    category: "Enterprise SaaS",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "RBAC"],
    metrics: "100+ Tenant / 15.000+ Aktif Kullanıcı",
    githubUrl: "https://github.com",
    demoUrl: "#",
  },
  {
    id: "proj-2",
    title: "AI Telephony & Call Intelligence Engine",
    description:
      "Santral ses kayıtlarını dinleyen, duygu ve fırsat analizi yaparak CRM satış hunisini anlık güncelleyen yapay zeka servisi.",
    category: "Applied AI",
    tags: ["OpenAI Whisper", "LLM Pipelines", "Node.js", "Redis Queues"],
    metrics: "250.000+ Dakika İşlenen Çağrı",
    githubUrl: "https://github.com",
    demoUrl: "#",
  },
  {
    id: "proj-3",
    title: "Streaming High-Throughput CSV Importer",
    description:
      "Yarım milyon satırlık verileri bellek darboğazı yaşamadan, anlık tekrar kontrolü ile saniyeler içinde işleyen veri boru hattı.",
    category: "Full-Stack",
    tags: ["Node Streams", "PostgreSQL", "SSE", "Cursor Batching"],
    metrics: "60.000 Satır/Dakika Hız",
    githubUrl: "https://github.com",
    demoUrl: "#",
  },
  {
    id: "proj-4",
    title: "Enterprise RAG Document Knowledge Base",
    description:
      "Şirket içi dokümanları semantik olarak tarayan, yetki seviyesine göre kaynak belirterek yanıt veren akıllı kurumsal arama motoru.",
    category: "Applied AI",
    tags: ["pgvector", "Embeddings", "LangChain", "Next.js 15"],
    metrics: "<1.2s Ortalama Cevap Süresi",
    githubUrl: "https://github.com",
    demoUrl: "#",
  },
  {
    id: "proj-5",
    title: "Production Docker & CI/CD Pipeline Suite",
    description:
      "Sıfır kesinti (zero-downtime) deployment, otomatik test ve imaj sıkıştırma sağlayan kurumsal DevOps altyapı şablonu.",
    category: "DevOps",
    tags: ["Docker Compose", "GitHub Actions", "Nginx", "Linux Ops"],
    metrics: "%99.98 Uptime / 3dk Deploy Döngüsü",
    githubUrl: "https://github.com",
    demoUrl: "#",
  },
  {
    id: "proj-6",
    title: "Event-Driven Webhook & Integration Hub",
    description:
      "Dış sistemlerden gelen binlerce webhook çağrısını idempotent, retry ve DLQ desteği ile güvenle karşılayan entegrasyon merkezi.",
    category: "Enterprise SaaS",
    tags: ["Redis", "BullMQ", "Event Dispatcher", "Express/Next"],
    metrics: "500 Req/Sec Tepe Yük Desteği",
    githubUrl: "https://github.com",
    demoUrl: "#",
  },
];
