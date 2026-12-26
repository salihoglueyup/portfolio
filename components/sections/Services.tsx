import { Bolum } from "@/components/ui/Bolum";
import { HizmetIzgarasi } from "@/components/ui/HizmetIzgarasi";
import { servicesByLocale } from "@/lib/data/services";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Services({ locale }: { locale: Locale }) {
  return (
    <Bolum id="hizmetler" title={ui[locale].servicesPage.title}>
      <HizmetIzgarasi locale={locale} services={servicesByLocale[locale]} />
    </Bolum>
  );
}
