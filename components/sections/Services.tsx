import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesByLocale } from "@/lib/data/services";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Ana sayfada dört hizmet kısa liste hâlinde; ayrıntısı kendi sayfasında. */
export function Services({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <section id="hizmetler" className="sayfa py-14 md:py-16">
      <SectionHeading title={t.services.title} lead={t.services.lead} />
      <ul className="grid gap-x-14 md:grid-cols-2">
        {servicesByLocale[locale].map((service) => (
          <li key={service.id} className="border-t border-line">
            <Link href={paths[locale].service(service.slug)} className="group flex items-start justify-between gap-6 py-6">
              <span>
                <span className="block text-lg font-semibold group-hover:text-accent">{service.title}</span>
                <span className="mt-1 block text-muted">{service.question}</span>
              </span>
              <ArrowRight className="mt-1.5 size-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
