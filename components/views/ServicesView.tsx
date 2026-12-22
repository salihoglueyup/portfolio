import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { ServiceCards } from "@/components/sections/Services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { paths, type Locale } from "@/lib/i18n";
import { servicesPageGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

/** Hizmetlerin ortak sayfası: bir işletmeye tek bağlantıyla gönderilebilsin diye. */
export function ServicesView({ locale }: { locale: Locale }) {
  const t = ui[locale].servicesPage;
  return (
    <main className="section-glow mx-auto max-w-6xl px-5 py-16">
      <JsonLd data={servicesPageGraph(locale)} />
      <Breadcrumbs locale={locale} items={[[t.title, paths[locale].services]]} />
      <h1 className="mt-8 max-w-3xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">{t.heading}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{t.lead}</p>
      <div className="mt-12">
        {/* Sayfanın kendi başlığı altında kart başlıkları ikinci düzeydir */}
        <ServiceCards locale={locale} heading="h2" />
      </div>
      <p className="mt-8 text-muted">
        {t.tools}{" "}
        <Link href={paths[locale].tools} className="inline-flex items-center gap-1.5 text-accent hover:text-fg">
          {ui[locale].tools.title} <ArrowRight className="size-4" />
        </Link>
      </p>
      <section className="mx-auto mt-16 max-w-3xl rounded-3xl border border-accent/30 bg-surface/60 p-6 sm:p-8">
        <h2 className="text-balance text-2xl font-medium tracking-tight">{t.cta}</h2>
        <ContactForm locale={locale} id="talep-hizmetler" title={ui[locale].brief.titleHere} className="mt-6" />
      </section>
    </main>
  );
}
