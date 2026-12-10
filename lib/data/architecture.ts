import { ArchitectureLayer } from "../types";

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 1,
    stepNumber: "01",
    title: "İstemci & Kurumsal Kullanıcı Arayüzü",
    subtitle: "Modern, Yüksek Hızlı Kurumsal Web Arayüzü",
    iconName: "Monitor",
    technologies: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS"],
    description:
      "Sunucu taraflı render (SSR), akışlı bileşenler (Streaming Suspense) ve istemci tarafı optimistik güncellemeler ile sıfır gecikmeli, yüksek tepkisellikte arayüz mimarisi.",
    keyFeatures: [
      "Server Components ile minimum JS bundle boyutu",
      "Kurumsal tasarım sistemi ve duyarlı (responsive) bento grid yapısı",
      "WebSocket & SSE ile gerçek zamanlı veri akışı ve bildirimler",
      "Form validasyonları ve istemci taraflı anlık hata denetimi",
    ],
    flowDetail: {
      input: "Kullanıcı etkileşimleri, form girişleri ve analitik istekleri",
      processing: "Next.js Server Actions veya API rotaları üzerinden yönlendirme",
      output: "Optimize edilmiş HTML/JSON yanıtı ve anlık UI durum güncellemesi",
    },
  },
  {
    id: 2,
    stepNumber: "02",
    title: "API Gateway, Kimlik & Yetkilendirme",
    subtitle: "Güvenli İstek Yönlendirme ve Rol Tabanlı Erişim",
    iconName: "ShieldCheck",
    technologies: ["Next.js Route Handlers", "JWT / Sessions", "RBAC Middleware", "Rate Limiter"],
    description:
      "Tüm dış ve iç çağrıları karşılayan, yetkilendirmeyi (RBAC/ABAC) doğrulayan, brute-force ve DDOS'a karşı rate limiting uygulayan merkezi kapı.",
    keyFeatures: [
      "Tenant (şirket/organizasyon) bazlı oturum ve token doğrulama",
      "Granüler rol matrisi: Admin, Yönetici, Temsilci, İzleyici",
      "Idempotent webhook kabulü ve imza doğrulaması",
      "CORS ve sıkı güvenlik başlıkları (Security Headers)",
    ],
    flowDetail: {
      input: "Dış webhook'lar (Santral/PBX, ödeme) ve dahili client istekleri",
      processing: "Token, imza ve yetki denetimi; istek gövdesi şema doğrulaması",
      output: "Yetkilendirilmiş ve formatlanmış iç servis çağrısı",
    },
  },
  {
    id: 3,
    stepNumber: "03",
    title: "Olay Güdümlü İş Mantığı & Kuyruklar",
    subtitle: "Hata Toleranslı Asenkron Süreç Yönetimi",
    iconName: "GitBranch",
    technologies: ["Node.js Workers", "Redis", "BullMQ", "Event Dispatcher"],
    description:
      "Ağır iş yüklerini (toplu CSV içe aktarma, ses dosyası işleme, e-posta gönderimleri) ana API akışından ayıran, retry ve backoff destekli asenkron kuyruk motoru.",
    keyFeatures: [
      "BullMQ ile öncelikli görev kuyrukları ve eşzamanlı worker yönetimi",
      "Hata durumunda otomatik yeniden deneme (exponential backoff)",
      "Dead Letter Queue (DLQ) ile başarısız görev karantinası",
      "Dağıtık kilitler (Distributed Locks) ile mükerrer işlem engelleme",
    ],
    flowDetail: {
      input: "Yüksek hacimli veri yükleme görevleri veya webhook tetikleyicileri",
      processing: "Redis kuyruğuna yazım, worker havuzunda paralel tüketim",
      output: "İşlem durumu güncellemeleri ve tamamlanma bildirimleri",
    },
  },
  {
    id: 4,
    stepNumber: "04",
    title: "Yapay Zeka & Ajan Orkestrasyonu",
    subtitle: "RAG Motoru ve Otomatik Fırsat Çıkarımı",
    iconName: "BrainCircuit",
    technologies: ["OpenAI / Local LLMs", "Whisper STT", "Vector Search (pgvector)", "LangChain / Native"],
    description:
      "Görüşme ses kayıtlarını metne döken, duygu ve niyet analizi yapan, şirket içi dokümanları vektörleştirerek soru-cevap sağlayan üretim seviyesi AI pipeline'ı.",
    keyFeatures: [
      "Whisper ile santral ses kayıtlarının transkripsiyonu",
      "LLM ile çağrı özeti, duygu skoru ve CRM aksiyon planı üretimi",
      "Kurumsal RAG: Çoklu doküman parsing, chunking ve semantic arama",
      "Sıkı JSON şema çıktı zorunluluğu (Structured Outputs)",
    ],
    flowDetail: {
      input: "Ham ses dosyası veya kullanıcı sorgusu",
      processing: "Whisper STT ➔ Chunking ➔ Embedding ➔ LLM Inference",
      output: "Yapılandırılmış CRM verisi, özet ve doğrulanmış yanıt",
    },
  },
  {
    id: 5,
    stepNumber: "05",
    title: "Veritabanı & Çoklu Kiracılık (Multi-Tenancy)",
    subtitle: "İzole, İlişkisel ve Tutarlı Veri Depolama",
    iconName: "Database",
    technologies: ["PostgreSQL", "Prisma ORM", "Redis Cache", "pgvector"],
    description:
      "Tüm verilerin organizasyon (tenant) seviyesinde sıkı bir şekilde izole edildiği, atomik transaction'lar ve indeksleme ile yüksek performans sunan veri katmanı.",
    keyFeatures: [
      "Tenant ID ile şema/satır bazlı mutlak veri ayrımı",
      "Prisma ORM ile tip güvenli sorgular ve otomatik migration yönetimi",
      "pgvector entegrasyonu ile tek veritabanında hem ilişkisel hem vektör veri",
      "Redis ile sık okunan kurumsal konfigürasyonların önbelleğe alınması",
    ],
    flowDetail: {
      input: "SQL sorguları, toplu veri yazımları ve vektör aramaları",
      processing: "İndeksli sorgu optimizasyonu ve ACID transaction güvencesi",
      output: "Milisecond gecikmeli veri yanıtı ve kalıcı depolama",
    },
  },
  {
    id: 6,
    stepNumber: "06",
    title: "DevOps, Konteynerizasyon & Altyapı",
    subtitle: "Sıfır Kesinti, Güvenli Sunucu ve İzleme",
    iconName: "Server",
    technologies: ["Docker", "Docker Compose", "GitHub Actions CI/CD", "Nginx", "Linux"],
    description:
      "Uygulamanın geliştirme ortamından canlı sunucuya kesintisiz aktarılmasını sağlayan, multi-stage imajlar ve CI/CD otomasyonu ile yönetilen platform.",
    keyFeatures: [
      "Multi-stage Dockerfile ile 100MB altı optimize prod imajları",
      "GitHub Actions ile commit/PR anında otomatik test, lint ve build",
      "Nginx reverse proxy, SSL sonlandırma ve Gzip/Brotli sıkıştırma",
      "Otomatik restart politikaları ve periyodik health check'ler",
    ],
    flowDetail: {
      input: "Git commit / push tetikleyicisi",
      processing: "CI testleri ➔ Docker build ➔ Sunucuya deployment",
      output: "Canlıda çalışan, 99.98% uptime garantili kurumsal sistem",
    },
  },
];
