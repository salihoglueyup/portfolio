import type { Locale } from "./i18n";

/** Formdaki işveren konusu; seçilince e-postanın başlığı "Proje talebi" olmaz */
export const HIRING: Record<Locale, string> = { tr: "İş teklifi ya da görüşme", en: "Job offer or interview" };

export interface Brief {
  service: string;
  name: string;
  email: string;
  company: string;
  message: string;
  timeline: string;
  budget: string;
  /** Formun sayfası, varsa öncesinde okunan sayfa ve siteye gelinen kaynak (?ref=); mesajda görünür, gönderen silebilir */
  source: string;
}

/** Açıklama için alt ve üst sınır; mailto adresi çok uzunsa bazı e-posta uygulamaları açılmaz. */
export const BRIEF_LIMITS = { min: 20, max: 1200, field: 80, email: 120 };

const LABELS: Record<Locale, Record<keyof Brief, string> & { subject: string }> = {
  tr: { subject: "Proje talebi", service: "Konu", name: "Ad", email: "E-posta", company: "Kurum", message: "İhtiyaç", timeline: "Zaman", budget: "Bütçe", source: "Yazdığım sayfa" },
  en: { subject: "Project enquiry", service: "Topic", name: "Name", email: "Email", company: "Company", message: "Need", timeline: "Timeline", budget: "Budget", source: "Sent from" },
};

/** Siteye gelinen kaynağın (?ref=) oturumdaki anahtarı */
export const REF_KEY = "gelis";

/** ?ref= değeri: yalnızca kısa harf, rakam ve tire; başka her şey atılır */
export const cleanRef = (value: unknown) =>
  typeof value === "string" && /^[a-z0-9-]{1,30}$/i.test(value) ? value.toLowerCase() : "";

/** Windows'ta Chrome 2048 karakterden uzun mailto adresini sessizce yok sayar; Türkçe harfler adreste altı karakter tutar */
export const MAILTO_LIMIT = 2000;

/** Son okunan yazı, proje ya da araç sayfasının oturumdaki anahtarı */
export const PAGE_KEY = "son-sayfa";

/** "Yazdığım sayfa" satırı: formun sayfası, varsa öncesinde okunan sayfa ve siteye gelinen kaynak */
export const sourceLine = (page: string, from: string, ref: string) =>
  [page, from && from !== page ? `← ${from}` : "", ref ? `(${ref})` : ""].filter(Boolean).join(" ");

/** `sourceLine` çıktısını denetler: site içi yollar (en çok 120 karakter) ve kaynak, ör. "/hizmetler/otomasyon ← /yazilar/x (linkedin)" */
export function cleanSource(value: unknown) {
  if (typeof value !== "string") return "";
  const match = value.trim().match(/^(\/[\w\-./%]{0,119})(?: ← (\/[\w\-./%]{0,119}))?(?: \(([a-z0-9-]{1,30})\))?$/i);
  return match ? sourceLine(match[1], match[2] ?? "", match[3]?.toLowerCase() ?? "") : "";
}

const clean = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export type BriefError = "message" | "email" | "length";

/** Sunucu ve tarayıcı aynı kuralları kullanır. `email` yalnızca sunucu gönderiminde zorunludur. */
export function validateBrief(input: Partial<Record<keyof Brief, unknown>>, requireEmail: boolean) {
  const brief = Object.fromEntries(
    (["service", "name", "email", "company", "message", "timeline", "budget"] as const).map((key) => [key, clean(input[key])]),
  ) as unknown as Brief;
  // Bozuk ya da site dışı bir değer hata vermez, yalnızca atılır.
  brief.source = cleanSource(input.source);
  const errors: BriefError[] = [];
  if (brief.message.length < BRIEF_LIMITS.min) errors.push("message");
  if (brief.message.length > BRIEF_LIMITS.max) errors.push("length");
  for (const key of ["service", "name", "company", "timeline", "budget"] as const)
    if (brief[key].length > BRIEF_LIMITS.field) errors.push("length");
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email) && brief.email.length <= BRIEF_LIMITS.email;
  if ((requireEmail || brief.email) && !emailOk) errors.push("email");
  return { brief, errors: [...new Set(errors)] };
}

export function briefSubject(locale: Locale, brief: Brief) {
  const l = LABELS[locale];
  return [brief.service === HIRING[locale] ? "" : l.subject, brief.service, brief.company || brief.name].filter(Boolean).join(" · ");
}

export function briefBody(locale: Locale, brief: Brief) {
  const l = LABELS[locale];
  const lines = (["service", "name", "email", "company", "timeline", "budget"] as const)
    .filter((key) => brief[key])
    .map((key) => `${l[key]}: ${brief[key]}`);
  const message = brief.service === HIRING[locale] ? { tr: "Mesaj", en: "Message" }[locale] : l.message;
  return [...lines, "", `${message}:`, brief.message, ...(brief.source ? ["", `${l.source}: ${brief.source}`] : [])].join("\n");
}

/** Formdaki bilgilerden hazır e-posta adresi üretir. Veri hiçbir sunucuya gitmez. */
export function briefMailto(locale: Locale, email: string, input: Partial<Brief>) {
  const { brief } = validateBrief(input, false);
  return `mailto:${email}?subject=${encodeURIComponent(briefSubject(locale, brief))}&body=${encodeURIComponent(briefBody(locale, brief))}`;
}

/** Aynı metni Gmail'in yeni ileti penceresinde açan adres; yalnızca ziyaretçi düğmeye basınca kullanılır */
export function briefGmail(locale: Locale, email: string, input: Partial<Brief>) {
  const { brief } = validateBrief(input, false);
  const query = new URLSearchParams({ view: "cm", fs: "1", to: email, su: briefSubject(locale, brief), body: briefBody(locale, brief) });
  return `https://mail.google.com/mail/?${query}`;
}
