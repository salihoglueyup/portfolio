import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  BrainCircuit,
  FileText,
  Lock,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesByLocale } from "@/lib/data/services";
import { paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { ui } from "@/lib/ui";

const chip = "rounded-lg border border-line bg-bg px-3 py-2 text-xs text-muted";

type Extra = { icon: typeof Lock; visual: React.ReactNode };

/** Her hizmetin ne yaptığını gösteren küçük çizim. */
const extrasFor = (
  t: (typeof ui)[Locale]["services"],
): Record<string, Extra> => ({
  ai: {
    icon: BrainCircuit,
    visual: (
      <div className="flex flex-wrap items-center gap-2">
        <span className={`${chip} flex items-center gap-2`}>
          <FileText className="size-3.5 text-accent" /> {t.documents}
        </span>
        {/* Ok, gösterdiği kutuyla birlikte alt satıra geçer */}
        <span className="flex items-center gap-2">
          <span className="text-accent">→</span>
          <span className={chip}>{t.search}</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="text-accent">→</span>
          <span className="rounded-lg border border-accent/40 bg-accent/15 px-3 py-2 text-xs">{t.answer}</span>
        </span>
      </div>
    ),
  },
  automation: {
    icon: Workflow,
    visual: (
      <ol className="ml-1 space-y-3 border-l border-dashed border-accent/40 pl-4 text-xs text-muted">
        {t.flow.map((step) => (
          <li key={step} className="relative">
            <span className="absolute -left-[21px] top-1 size-2 rounded-full bg-accent" />
            {step}
          </li>
        ))}
      </ol>
    ),
  },
  web: {
    icon: AppWindow,
    visual: (
      <div className="space-y-2 rounded-lg border border-line bg-bg p-3">
        <div className="h-2 w-1/3 rounded-full bg-accent/70" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-8 rounded bg-surface" />
          <div className="h-8 rounded bg-surface" />
          <div className="h-8 rounded bg-surface" />
        </div>
        <div className="h-2 w-full rounded-full bg-line" />
        <div className="h-2 w-4/5 rounded-full bg-line" />
      </div>
    ),
  },
  security: {
    icon: ShieldCheck,
    visual: (
      <ul className="grid gap-2 sm:grid-cols-3">
        {t.roles.map(([role, access]) => (
          <li key={role} className={chip}>
            <span className="flex items-center gap-1.5 text-fg">
              <Lock className="size-3 text-accent" /> {role}
            </span>
            <span className="mt-1 block">{access}</span>
          </li>
        ))}
      </ul>
    ),
  },
});

/** Dört hizmet kartı; ana sayfada ve hizmetler sayfasında aynısı kullanılır. */
export function ServiceCards({ locale, heading: Heading = "h3" }: { locale: Locale; heading?: "h2" | "h3" }) {
  const t = ui[locale];
  const extras = extrasFor(t.services);
  const projects = getProjects(locale);
  return (
      <div className="grid gap-4 md:grid-cols-2">
        {servicesByLocale[locale].map((service) => {
          const { icon: Icon, visual } = extras[service.id];
          // Kartı gerçek bir işe bağlar: hizmetin verisinde seçilen örnek proje
          const example = projects.find((p) => p.slug === service.example);
          return (
            <article
              key={service.id}
              className="hover:border-accent flex flex-col rounded-2xl border border-line bg-surface/60 p-7"
            >
              <p className="flex items-center gap-3 text-sm text-accent">
                <span className="rounded-lg border border-accent/30 bg-accent/10 p-2">
                  <Icon className="size-5" />
                </span>
                {service.title}
              </p>
              <Heading className="mt-5 text-xl font-medium">
                {service.question}
              </Heading>
              <p className="mt-3 leading-relaxed text-muted">
                {service.description}
              </p>
              {/* Telefonda sayfayı uzatmasın diye yalnızca geniş ekranda */}
              <div className="hidden pt-6 sm:block" aria-hidden="true">
                <div className="flex min-h-32 items-center rounded-xl border border-line bg-bg/60 p-4">
                  <div className="w-full">{visual}</div>
                </div>
              </div>
              <div className="mt-auto pt-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4 text-sm">
                  <Link
                    href={paths[locale].service(service.slug)}
                    className="inline-flex items-center gap-2 text-accent hover:text-fg"
                  >
                    {service.title} {t.services.more}{" "}
                    <ArrowRight className="size-4" />
                  </Link>
                  {example && (
                    <Link
                      href={paths[locale].project(example.slug)}
                      className="text-muted hover:text-fg"
                    >
                      <span className="text-sm">
                        {t.services.example}:
                      </span>{" "}
                      {example.title}
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
  );
}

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
