import { processByLocale } from "./data/process";
import type { Locale } from "./i18n";
import type { Service } from "./types";
import { ui } from "./ui";

/**
 * Hizmet sayfasındaki dört bölüm soru-cevap olarak. Başlıklar ve cevaplar sayfada görünen
 * metnin aynısıdır; FAQPage yapılandırılmış verisi buradan üretilir, yeni bilgi eklenmez.
 */
export function serviceFaq(locale: Locale, service: Service) {
  const t = ui[locale].service;
  // Cümle içinde (İngilizce soru kalıplarında) küçük harfle başlar; RAG gibi kısaltmalar olduğu gibi kalır.
  const inner = (template: string) => template.startsWith("{title}") ? service.title : service.title.replace(/^\p{Lu}(?=\p{Ll})/u, (c) => c.toLocaleLowerCase(locale));
  const q = (template: string) => template.replace("{title}", inner(template));
  return {
    signs: { question: q(t.signs), items: service.signs },
    scope: { question: q(t.scope), items: service.scope },
    needs: { question: q(t.needs), items: service.needs },
    process: {
      question: q(t.process),
      items: processByLocale[locale].map((step) => `${step.title}: ${step.description}`),
    },
  };
}

/** Liste maddelerini düz metinde cümle olarak birleştirir: noktası olmayan maddeye nokta eklenir. */
export const sentences = (items: string[]) =>
  items
    .map((item) => item.trim())
    .map((item) => (/[.!?…]$/.test(item) ? item : `${item}.`))
    .join(" ");

export const faqItems = (faq: ReturnType<typeof serviceFaq>) =>
  Object.values(faq).map(({ question, items }) => ({ question, answer: sentences(items) }));
