import type { Locale } from "../i18n";
import { processByLocale } from "./process";
import { profiles } from "./profile";
import { servicesByLocale } from "./services";

// Ziyaretçinin ve yapay zekâ aramalarının sorduğu sorular.
// Yanıtlar tek başına okununca anlaşılmalı; fiyat veya süre sözü yazma.
function build(locale: Locale) {
  const profile = profiles[locale];
  const names = (list: { title: string }[]) => list.map((i) => i.title.toLocaleLowerCase(locale)).join(", ");
  const services = servicesByLocale[locale];
  const steps = processByLocale[locale];
  const stack = profile.featuredSkills.join(", ");

  if (locale === "en") {
    return [
      {
        question: `Who is ${profile.name}?`,
        answer: `${profile.name} is an AI systems analyst and full-stack developer based in Istanbul, with a degree in Management Information Systems from Istanbul Aydın University.`,
      },
      { question: "What do you work on?", answer: `Four areas: ${services.map((s) => s.title).join(", ")}.` },
      {
        question: "What is RAG and when is it useful?",
        answer:
          "RAG (retrieval-augmented generation) means a language model searches your documents before it answers. It is useful when answers must rest on your own information and show where they came from.",
      },
      {
        question: "How does a project run?",
        answer: `In ${steps.length} steps: ${names(steps)}. At the start we put in writing what will and will not be done.`,
      },
      { question: "Which technologies do you use?", answer: `Mainly ${stack}.` },
      { question: "How can I reach you?", answer: `Send an email to ${profile.email} or write on LinkedIn.` },
    ];
  }

  return [
    {
      question: `${profile.name} kimdir?`,
      answer: `${profile.name}, İstanbul'da yaşayan bir yapay zekâ sistem analisti ve full-stack developer'dır. İstanbul Aydın Üniversitesi Yönetim Bilişim Sistemleri mezunudur.`,
    },
    { question: "Hangi konularda çalışıyorsun?", answer: `Dört alanda çalışıyorum: ${names(services)}.` },
    {
      question: "RAG nedir, ne zaman işe yarar?",
      answer:
        "RAG (retrieval-augmented generation), bir dil modelinin yanıt vermeden önce sizin belgelerinizde arama yapmasıdır. Yanıtın kurum içi bilgiye dayanması ve kaynağının gösterilmesi gerektiğinde işe yarar.",
    },
    {
      question: "Bir proje nasıl ilerliyor?",
      answer: `${steps.length} adımda: ${names(steps)}. Neyin yapılacağını ve yapılmayacağını işin başında yazılı olarak netleştiririz.`,
    },
    { question: "Hangi teknolojileri kullanıyorsun?", answer: `Ağırlıklı olarak ${stack}.` },
    { question: "Sana nasıl ulaşabilirim?", answer: `${profile.email} adresine e-posta gönderebilir veya LinkedIn üzerinden yazabilirsiniz.` },
  ];
}

export const faqByLocale: Record<Locale, { question: string; answer: string }[]> = { tr: build("tr"), en: build("en") };
