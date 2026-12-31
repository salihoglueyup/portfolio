import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Faq } from "@/components/sections/Faq";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { HizmetIzgarasi } from "@/components/ui/HizmetIzgarasi";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { Senaryo } from "@/components/ui/Senaryo";
import { Sayfa } from "@/components/ui/Sayfa";
import { getDonem } from "@/lib/bugun";
import { servicesByLocale } from "@/lib/data/services";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { servicesPageGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

/** Hizmetlerin ortak sayfası: bir işletmeye tek bağlantıyla gönderilebilsin diye. */
export async function ServicesView({ locale }: { locale: Locale }) {
  const t = ui[locale].servicesPage;
  return (
    <Sayfa>
      <JsonLd data={servicesPageGraph(locale)} />
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].services]]} title={t.heading} lead={t.lead}>
        <a href="#yaz" className="dugme dugme-dolu mt-4">
          <Mail className="size-4" /> {ui[locale].hero.contact}
        </a>
      </PageHead>
      <HizmetIzgarasi locale={locale} services={servicesByLocale[locale]} heading="h2" full />
      <Bolum id="senaryolar" title={ui[locale].scenario.title}>
        <Satir>
          <p className="text-muted">
            {ui[locale].scenario.lead} {ui[locale].scenario.how}
          </p>
        </Satir>
        {servicesByLocale[locale].map((service) => (
          <Satir key={service.id}>
            <Senaryo locale={locale} service={service} formHref={`${paths[locale].services}#talep-hizmetler`} cizilir />
          </Satir>
        ))}
      </Bolum>
      <Faq locale={locale} />
      <Bolum id="yaz" title={(await getDonem()) === "askerde" ? t.ctaAskerde : t.cta}>
        <Satir>
          <p>
            {t.tools}{" "}
            <Link href={paths[locale].tools} transitionTypes={ILERI} className="inline-flex items-center gap-1.5 text-accent underline underline-offset-4 hover:text-fg">
              {ui[locale].tools.title} <ArrowRight className="size-4" />
            </Link>
          </p>
        </Satir>
        <Satir>
          <ContactForm locale={locale} id="talep-hizmetler" title={ui[locale].brief.titleHere} />
        </Satir>
      </Bolum>
    </Sayfa>
  );
}
