import { IlkIsFormu } from "@/components/lab/gec";
import { servicesByLocale } from "@/lib/data/services";
import type { Locale } from "@/lib/i18n";
import { contactHref } from "@/lib/related";

/** Sıralama aracını otomasyon hizmetinin formuna bağlar. Yazıda ve araçlar sayfasında bu kullanılır. */
export function IlkIs({ locale, duz }: { locale: Locale; duz?: boolean }) {
  const service = servicesByLocale[locale].find((s) => s.id === "automation")!;
  return <IlkIsFormu locale={locale} service={service.title} contactHref={contactHref(locale, service)} duz={duz} />;
}
