import Link from "next/link";
import { Check } from "lucide-react";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { ContactForm } from "@/components/sections/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { processByLocale } from "@/lib/data/process";
import { servicesByLocale } from "@/lib/data/services";
import { profile } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { faqGraph, serviceGraph } from "@/lib/jsonld";
import { faqItems, serviceFaq } from "@/lib/serviceFaq";
import { getProjects } from "@/lib/projects";
import { contactFormId, postsForService } from "@/lib/related";
import type { Service } from "@/lib/types";
import { ui } from "@/lib/ui";

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3 leading-relaxed text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="mt-1 size-4 shrink-0 text-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-medium tracking-tight">{title}</h2>
      <Checks items={items} />
    </section>
  );
}

export function ServiceView({ locale, service }: { locale: Locale; service: Service }) {
  const t = ui[locale].service;
  // Hizmeti en iyi gösteren proje başta, ardından aynı etiketi taşıyanlar
  const projects = getProjects(locale);
  const related = [
    ...projects.filter((p) => p.slug === service.example),
    ...projects.filter((p) => p.slug !== service.example && p.tags.includes(service.tag)),
  ].slice(0, 2);
  const posts = postsForService(locale, service);
  const faq = serviceFaq(locale, service);

  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={serviceGraph(locale, service)} />
      <JsonLd data={faqGraph(faqItems(faq))} />
      <Breadcrumbs locale={locale} items={[
          [ui[locale].servicesPage.title, paths[locale].services],
          [service.title, paths[locale].service(service.slug)],
        ]} />
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-accent">{service.title}</p>
      <h1 className="mt-3 text-balance text-4xl font-medium tracking-tight sm:text-5xl">{service.question}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{service.description}</p>

      <List title={faq.signs.question} items={faq.signs.items} />
      <List title={faq.scope.question} items={faq.scope.items} />

      <section className="mt-12">
        <h2 className="text-xl font-medium tracking-tight">{faq.process.question}</h2>
        <ol className="mt-4 space-y-3">
          {processByLocale[locale].map((step, i) => (
            <li key={step.title} className="flex gap-4 leading-relaxed text-muted">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <span>
                <span className="font-medium text-fg">{step.title}.</span> {step.description}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {service.id === "automation" && <OtomasyonHesap locale={locale} />}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-medium tracking-tight">{t.related}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((project) => (
              <ProjectCard key={project.slug} locale={locale} project={project} />
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-medium tracking-tight">{t.posts}</h2>
          <ul className="mt-4 space-y-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={paths[locale].post(post.slug)} className="text-muted hover:text-accent">
                  {post.title} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Ne gerektiği, yazmaya başlanan yerin hemen yanında durur. */}
      <section className="mt-16 lg:-mx-24 rounded-3xl border border-accent/30 bg-surface/60 p-6 sm:p-8">
        <h2 className="text-balance text-2xl font-medium tracking-tight">{t.cta}</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
          <div>
            <h3 className="text-lg font-medium">{faq.needs.question}</h3>
            <Checks items={faq.needs.items} />
            <p className="mt-4 text-sm text-muted">{t.needsNote}</p>
            <p className="mt-6 text-sm text-muted">
              {t.direct}:
              <a href={`mailto:${profile.email}`} className="mt-1 block w-fit wrap-anywhere text-accent underline underline-offset-4 hover:text-fg">
                {profile.email}
              </a>
            </p>
          </div>
          <ContactForm
            locale={locale}
            id={contactFormId(service)}
            title={ui[locale].brief.titleHere}
            defaultService={service.title}
            className="md:border-l md:border-line md:pl-8"
          />
        </div>
      </section>

      {/* Yanlış konuya düşen ziyaretçi öbür hizmetlere buradan geçer. */}
      <nav aria-labelledby={`diger-${service.id}`} className="mt-16">
        <h2 id={`diger-${service.id}`} className="text-xl font-medium tracking-tight">
          {t.others}
        </h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {servicesByLocale[locale]
            .filter((s) => s.id !== service.id)
            .map((s) => (
              <li key={s.id}>
                <Link
                  href={paths[locale].service(s.slug)}
                  className="group flex items-center justify-between gap-4 py-4 hover:text-accent"
                >
                  <span>
                    <span className="block font-mono text-xs text-accent">{s.title}</span>
                    <span className="mt-1 block">{s.question}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </main>
  );
}
