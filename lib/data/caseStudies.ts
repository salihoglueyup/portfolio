import { CaseStudy } from "../types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-telephony-crm",
    title: "AI Destekli Omnichannel CRM & Santral (Telephony) Platformu",
    category: "Enterprise SaaS & Applied AI",
    isAiPowered: true,
    problem:
      "Satış ve operasyon ekipleri, günde yüzlerce telefon görüşmesi gerçekleştiriyor fakat görüşme notlarının CRM'e elle girilmesi saatler alıyor, detaylar unutuluyor ve potansiyel fırsatlar kayboluyordu.",
    architecture:
      "Gelen/giden telefon çağrısı tamamlandığında santral webhook'u tetiklenir. Ses kaydı BullMQ arka plan kuyruğuna alınır. Whisper STT modeli konuşmayı metne çevirir; ardından LLM pipeline'ı konuşma özetini, müşteri duygu durumunu ve aksiyon maddelerini çıkarıp CRM fırsat aşamasını (Stage) otomatik günceller.",
    technicalDetails:
      "Next.js App Router, PostgreSQL çoklu kiracılı (tenant) şema, Prisma ORM, Redis BullMQ kuyrukları, Vocall/PBX Webhook adaptörleri ve OpenAI yapılandırılmış JSON çıktıları.",
    results: [
      { label: "Manuel Veri Girişi Tasarrufu", value: "%70 Azalma" },
      { label: "Görüşme ➔ CRM Süresi", value: "3 Dk ➔ 15 Sn" },
      { label: "Kayıp Fırsat Önleme Oranı", value: "+%45 Artış" },
      { label: "Aylık İşlenen Ses Kaydı", value: "25.000+ Saat" },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Whisper", "Docker"],
  },
  {
    id: "case-csv-importer",
    title: "Yüksek Hacimli Kurumsal Veri İçe Aktarma & Doğrulama Motoru",
    category: "Full-Stack Architecture & High Throughput",
    isAiPowered: false,
    problem:
      "Kurumsal müşterilerin farklı formatlardaki on binlerce satırlık müşteri ve muhasebe CSV verilerini sisteme aktarması sırasında tarayıcılar kilitleniyor, mükerrer kayıtlar oluşuyor ve veri tutarsızlıkları yaşanıyordu.",
    architecture:
      "Streaming CSV parser ile dosya parçalara bölünerek sunucu belleği zorlanmadan okunur. Çok katmanlı tekillik (duplicate check) algoritması telefon ve e-posta eşleşmelerini kontrol eder. Prisma batch transaction ile atomik olarak veritabanına yazılırken SSE (Server-Sent Events) ile istemciye anlık yüzde ilerlemesi iletilir.",
    technicalDetails:
      "Node.js Stream API, cursor-based batching, PostgreSQL transactional integrity, bellek sızıntısını önleyen Garbage Collection optimizasyonu ve detaylı hata raporlama modülü.",
    results: [
      { label: "Aktarım Hızı", value: "60.000 Satır/Dk" },
      { label: "Veri Kaybı / Tutarsızlık", value: "%0 Hata" },
      { label: "Mükerrer Kayıt Tespiti", value: "%99.8 Doğruluk" },
      { label: "Maksimum Dosya Boyutu", value: "500MB+ Destek" },
    ],
    techStack: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "Stream API", "Server-Sent Events", "Tailwind CSS"],
  },
  {
    id: "case-enterprise-rag",
    title: "Kurumsal Bilgi Bankası & Sözleşme Analiz Motoru (Enterprise RAG)",
    category: "Applied AI & Platform",
    isAiPowered: true,
    problem:
      "Şirket içinde farklı departmanlara ait binlerce sayfalık iç prosedür, sözleşme ve teknik kılavuzlara çalışanların hızlıca erişememesi ve yanlış/eski bilgiyle işlem yapılması.",
    architecture:
      "Farklı formatlardaki (PDF, DOCX) kurumsal belgeler OCR ve parser katmanından geçirilir, semantik anlam bloklarına bölünür (chunking) ve embedding vektörleri pgvector veritabanına kaydedilir. Kullanıcı soru sorduğunda hiyerarşik erişim yetkilerine göre arama yapılır ve kesin kaynak atıflı (citations) yanıt üretilir.",
    technicalDetails:
      "PostgreSQL + pgvector, LangChain / Native vector similarity araması, tenant-level yetkilendirme filtresi, model halüsinasyonunu engelleyen katı guardrail şablonları.",
    results: [
      { label: "Bilgiye Erişim Süresi", value: "45 Dk ➔ 3 Sn" },
      { label: "Departman İçi Verimlilik", value: "+%60 Artış" },
      { label: "Halüsinasyon / Hata Oranı", value: "< %1 Sınırı" },
      { label: "İndekslenen Doküman", value: "100.000+ Sayfa" },
    ],
    techStack: ["Next.js", "PostgreSQL", "pgvector", "OpenAI Embeddings", "Prisma", "Docker", "Tailwind CSS"],
  },
];
