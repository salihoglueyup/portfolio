import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "ai",
    title: "Yapay zekâ ve RAG",
    question: "Dokümanlarınızda aradığınızı bulmak uzun mu sürüyor?",
    description:
      "Kendi belgelerinizden, kaynak göstererek yanıt veren asistanlar ve mevcut sisteminize LLM entegrasyonu.",
  },
  {
    id: "automation",
    title: "Otomasyon",
    question: "Aynı işi her gün elle mi yapıyorsunuz?",
    description:
      "Araçlarınızı birbirine bağlayan akışlar: veri taşıma, bildirim, raporlama ve tekrar eden adımlar.",
  },
  {
    id: "web",
    title: "Web uygulaması",
    question: "İşiniz tablolara ve mesaj gruplarına mı sığmıyor?",
    description:
      "İhtiyacınıza göre site, yönetim paneli veya uygulama; arayüzden veritabanına kadar tek elden.",
  },
  {
    id: "security",
    title: "Güvenlik",
    question: "Kimin neye erişebildiğinden emin değil misiniz?",
    description:
      "Kimlik doğrulama, rol bazlı yetkilendirme ve yaygın web açıklarına karşı gözden geçirme.",
  },
];
