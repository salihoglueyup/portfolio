import { processSteps } from "./process";
import { profile } from "./profile";
import { services } from "./services";

// Ziyaretçinin ve yapay zekâ aramalarının sorduğu sorular.
// Yanıtlar tek başına okununca anlaşılmalı; fiyat veya süre sözü yazma.
export const faq = [
  {
    question: `${profile.name} kimdir?`,
    answer: `${profile.name}, İstanbul'da yaşayan bir yapay zekâ sistem analisti ve full-stack developer'dır. İstanbul Aydın Üniversitesi Yönetim Bilişim Sistemleri mezunudur.`,
  },
  {
    question: "Hangi konularda çalışıyorsun?",
    answer: `Dört alanda çalışıyorum: ${services.map((s) => s.title.toLocaleLowerCase("tr")).join(", ")}.`,
  },
  {
    question: "RAG nedir, ne zaman işe yarar?",
    answer:
      "RAG (retrieval-augmented generation), bir dil modelinin yanıt vermeden önce sizin belgelerinizde arama yapmasıdır. Yanıtın kurum içi bilgiye dayanması ve kaynağının gösterilmesi gerektiğinde işe yarar.",
  },
  {
    question: "Bir proje nasıl ilerliyor?",
    answer: `${processSteps.length} adımda: ${processSteps.map((s) => s.title.toLocaleLowerCase("tr")).join(", ")}. Neyin yapılacağını ve yapılmayacağını işin başında yazılı olarak netleştiririz.`,
  },
  {
    question: "Hangi teknolojileri kullanıyorsun?",
    answer: `Ağırlıklı olarak ${profile.featuredSkills.join(", ")}.`,
  },
  {
    question: "Sana nasıl ulaşabilirim?",
    answer: `${profile.email} adresine e-posta gönderebilir veya LinkedIn üzerinden yazabilirsiniz.`,
  },
];
