import { OtomasyonHesapFormu } from "@/components/lab/OtomasyonHesapFormu";
import { servicesByLocale } from "@/lib/data/services";
import type { Locale } from "@/lib/i18n";
import { contactHref } from "@/lib/related";

/** Hesaplayıcıyı otomasyon hizmetinin formuna bağlar. Yazılarda ve araçlar sayfasında da bu kullanılır. `duz`: başlığını sayfanın verdiği yerde kutusuz durur. */
export function OtomasyonHesap({ locale, duz }: { locale: Locale; duz?: boolean }) {
  const service = servicesByLocale[locale].find((s) => s.id === "automation")!;
  return <OtomasyonHesapFormu locale={locale} service={service.title} contactHref={contactHref(locale, service)} duz={duz} />;
}
