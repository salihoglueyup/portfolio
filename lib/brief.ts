import type { Locale } from "./i18n";

export interface Brief {
  service: string;
  name: string;
  company: string;
  message: string;
  timeline: string;
  budget: string;
}

/** Açıklama için alt ve üst sınır; mailto adresi çok uzunsa bazı e-posta uygulamaları açılmaz. */
export const BRIEF_LIMITS = { min: 20, max: 1200 };

const LABELS: Record<Locale, Record<keyof Brief, string> & { subject: string }> = {
  tr: { subject: "Proje talebi", service: "Konu", name: "Ad", company: "Kurum", message: "İhtiyaç", timeline: "Zaman", budget: "Bütçe" },
  en: { subject: "Project enquiry", service: "Topic", name: "Name", company: "Company", message: "Need", timeline: "Timeline", budget: "Budget" },
};

/** Formdaki bilgilerden hazır e-posta adresi üretir. Veri hiçbir sunucuya gitmez. */
export function briefMailto(locale: Locale, email: string, brief: Brief) {
  const l = LABELS[locale];
  const clean = (value: string) => value.trim();
  const subject = [l.subject, clean(brief.service), clean(brief.company) || clean(brief.name)].filter(Boolean).join(" · ");
  const lines = (["service", "name", "company", "timeline", "budget"] as const)
    .filter((key) => clean(brief[key]))
    .map((key) => `${l[key]}: ${clean(brief[key])}`);
  const body = [...lines, "", `${l.message}:`, clean(brief.message)].join("\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
