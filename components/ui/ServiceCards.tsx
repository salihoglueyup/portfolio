import Link from "next/link";
import { LanternCard } from "@/components/ui/LanternCard";
import { hizmetFeneri } from "@/lib/data/fenerler";
import { servicesByLocale } from "@/lib/data/services";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

/** Hizmetler sayfasındaki dört fener; her biri kendi sayfasına, altındaki örnek iş projesine götürür. */
export function ServiceCards({ locale }: { locale: Locale }) {
  const projects = getProjects(locale);
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
      {servicesByLocale[locale].map((service, i) => {
        const example = projects.find((p) => p.slug === service.example);
        return (
          <li key={service.id}>
            <LanternCard
              href={paths[locale].service(service.slug)}
              src={hizmetFeneri(service.id)}
              title={service.title}
              transition={`hizmet-${service.id}`}
              layout="compact"
              heading="h2"
              first={i === 0}
            >
              <p className="mt-3 font-semibold">{service.question}</p>
              <p className="mt-2 text-muted">{service.description}</p>
              {example && (
                <p className="mt-3 text-sm text-muted">
                  {ui[locale].services.example}:{" "}
                  <Link href={paths[locale].project(example.slug)} className="relative inline-block py-1 underline underline-offset-4 hover:text-accent">
                    {example.title}
                  </Link>
                </p>
              )}
            </LanternCard>
          </li>
        );
      })}
    </ul>
  );
}
