import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceIcon, Simge } from "@/components/ui/Simge";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import type { Service } from "@/lib/types";

/** Hizmetler iki sütunda, her biri kendi sayfasına götürür. `full` açıklamanın tamamını gösterir, yoksa ilk cümlesini. */
export function HizmetIzgarasi({ locale, services, full, heading: Heading = "h3" }: { locale: Locale; services: Service[]; full?: boolean; heading?: "h2" | "h3" }) {
  return (
    <div className="satir">
      <ul className="izgara md:grid-cols-2">
        {services.map((service) => (
          <li key={service.id} className="grid bg-bg md:last:odd:col-span-2">
            <Link href={paths[locale].service(service.slug)} transitionTypes={ILERI} className="ic group grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3.5 py-4 hover:bg-surface">
              <Simge icon={serviceIcon(service.id)} gecis={`hizmet-${service.id}`} />
              <span className="block">
                <Heading className="text-[1.0625rem] font-semibold group-hover:text-accent">{service.title}</Heading>
                <span className="mt-1 block">{service.question}</span>
                <span className="mt-1 block text-[0.9375rem] text-muted">{full ? service.description : service.description.match(/^.*?[.!?](?=\s|$)/)?.[0]}</span>
              </span>
              <ArrowRight className="mt-1.5 size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
