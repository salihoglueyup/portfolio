import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { ServiceCards } from "@/components/ui/ServiceCards";
import { paths, type Locale } from "@/lib/i18n";
import { servicesPageGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

/** Hizmetlerin ortak sayfası: bir işletmeye tek bağlantıyla gönderilebilsin diye. */
export function ServicesView({ locale }: { locale: Locale }) {
  const t = ui[locale].servicesPage;
  return (
    <main className="sayfa pb-24 pt-12">
      <JsonLd data={servicesPageGraph(locale)} />
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].services]]} title={t.heading} lead={t.lead} />
      <div className="mt-12">
        <ServiceCards locale={locale} />
      </div>
      <section className="mt-16 grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 className="max-w-[14em] text-3xl sm:text-4xl">{t.cta}</h2>
          <p className="mt-6 max-w-[34em] text-muted">
            {t.tools}{" "}
            <Link href={paths[locale].tools} className="inline-flex items-center gap-1.5 text-accent underline underline-offset-4 hover:text-fg">
              {ui[locale].tools.title} <ArrowRight className="size-4" />
            </Link>
          </p>
        </div>
        <ContactForm locale={locale} id="talep-hizmetler" title={ui[locale].brief.titleHere} />
      </section>
    </main>
  );
}
