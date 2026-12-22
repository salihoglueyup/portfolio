import type { Locale } from "../i18n";
import { processByLocale } from "./process";
import { profiles } from "./profile";
import { servicesByLocale } from "./services";

// Ziyaretçinin ve yapay zekâ aramalarının sorduğu sorular.
// Yanıtlar tek başına okununca anlaşılmalı; fiyat veya süre sözü yazma.
function build(locale: Locale) {
  const profile = profiles[locale];
  // Cümle içinde küçük harfle başlar; RAG gibi kısaltmalar olduğu gibi kalır.
  const names = (list: { title: string }[]) => list.map((i) => i.title.replace(/^\p{Lu}(?=\p{Ll})/u, (c) => c.toLocaleLowerCase(locale))).join(", ");
  const services = servicesByLocale[locale];
  const steps = processByLocale[locale];
  const stack = profile.featuredSkills.join(", ");

  if (locale === "en") {
    return [
      {
        question: `Who is ${profile.name}?`,
        answer: `${profile.name} is an AI systems analyst and full-stack developer based in Istanbul, with a degree in Management Information Systems from Istanbul Aydın University.`,
      },
      { question: "What do you work on?", answer: `Four areas: ${names(services)}.` },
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
        "RAG (retrieval-augmented generation), bir dil modelinin yanıt vermeden önce senin belgelerinde arama yapmasıdır. Yanıtın kendi belgelerine dayanması ve kaynağını göstermesi gerektiğinde işe yarar.",
    },
    {
      question: "Bir proje nasıl ilerliyor?",
      answer: `${steps.length} adımda: ${names(steps)}. Ne yapacağımızı ve ne yapmayacağımızı işin başında yazıya dökeriz.`,
    },
    { question: "Hangi teknolojileri kullanıyorsun?", answer: `En çok şunları: ${stack}.` },
    { question: "Sana nasıl ulaşabilirim?", answer: `${profile.email} adresine e-posta at ya da LinkedIn'den yaz.` },
  ];
}

export const faqByLocale: Record<Locale, { question: string; answer: string }[]> = { tr: build("tr"), en: build("en") };
