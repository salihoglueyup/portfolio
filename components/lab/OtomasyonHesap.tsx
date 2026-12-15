import { OtomasyonHesapFormu } from "@/components/lab/OtomasyonHesapFormu";
import { servicesByLocale } from "@/lib/data/services";
import type { Locale } from "@/lib/i18n";
import { contactHref } from "@/lib/related";

/** Hesaplayıcıyı otomasyon hizmetinin formuna bağlar. Yazılarda ve araçlar sayfasında da bu kullanılır. */
export function OtomasyonHesap({ locale }: { locale: Locale }) {
  const service = servicesByLocale[locale].find((s) => s.id === "automation")!;
  return <OtomasyonHesapFormu locale={locale} service={service.title} contactHref={contactHref(locale, service)} />;
}
