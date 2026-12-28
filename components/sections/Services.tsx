import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Bolum } from "@/components/ui/Bolum";
import { HizmetIzgarasi } from "@/components/ui/HizmetIzgarasi";
import { servicesByLocale } from "@/lib/data/services";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Services({ locale }: { locale: Locale }) {
  return (
    <Bolum id="hizmetler" title={ui[locale].servicesPage.title}>
      <HizmetIzgarasi locale={locale} services={servicesByLocale[locale]} />
      <div className="satir">
        <Link href={`${paths[locale].tools}#otomasyon`} transitionTypes={ILERI} className="ic flex items-center justify-between gap-5 py-3 hover:bg-surface">
          {ui[locale].tools.fromHome} <ArrowRight className="size-4 shrink-0 text-muted" />
        </Link>
      </div>
    </Bolum>
  );
}
