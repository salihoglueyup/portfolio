import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { ContactForm } from "@/components/sections/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lantern, PageHead } from "@/components/ui/PageHead";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { hizmetFeneri } from "@/lib/data/fenerler";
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
    <main className="sayfa pb-24 pt-12">
      <JsonLd data={serviceGraph(locale, service)} />
      <JsonLd data={faqGraph(faqItems(faq))} />
      <PageHead
        locale={locale}
        crumbs={[
          [ui[locale].servicesPage.title, paths[locale].services],
          [service.title, paths[locale].service(service.slug)],
        ]}
        kicker={service.title}
        title={service.question}
        lead={service.description}
        picture={<Lantern src={hizmetFeneri(service.id)} transition={`hizmet-${service.id}`} />}
      />

      <div className="mt-14 grid gap-x-16 gap-y-12 border-t border-line pt-12 md:grid-cols-2">
        {[faq.signs, faq.scope].map(({ question, items }) => (
          <section key={question}>
            <h2 className="text-2xl sm:text-3xl">{question}</h2>
            <Checks items={items} />
          </section>
        ))}
      </div>

      <section className="mt-14 border-t border-line pt-12">
        <h2 className="text-2xl sm:text-3xl">{faq.process.question}</h2>
        <ol className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {processByLocale[locale].map((step, i) => (
            <li key={step.title} className="flex gap-5 sm:block">
              <span aria-hidden="true" className="w-6 shrink-0 font-baslik text-3xl leading-8 text-accent">
                {i + 1}
              </span>
              <div className="sm:mt-2">
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-1 text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {service.id === "automation" && (
        <div className="mt-14">
          <OtomasyonHesap locale={locale} />
        </div>
      )}

      <div className="mt-14 grid gap-x-16 gap-y-12 border-t border-line pt-12 empty:hidden md:grid-cols-2">
        {related.length > 0 && (
          <section>
            <h2 className="text-2xl">{t.related}</h2>
            <ul className="mt-6 space-y-8">
              {related.map((project) => (
                <li key={project.slug}>
                  <ProjectCard locale={locale} project={project} layout="row" />
                </li>
              ))}
            </ul>
          </section>
        )}
        <RelatedLinks title={t.posts} links={posts.map((post) => ({ href: paths[locale].post(post.slug), text: post.title }))} />
      </div>

      {/* Ne gerektiği, yazmaya başlanan yerin hemen yanında durur. */}
      <section className="mt-14 grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 className="max-w-[14em] text-3xl sm:text-4xl">{t.cta}</h2>
          <h3 className="mt-8 font-semibold">{faq.needs.question}</h3>
          <Checks items={faq.needs.items} />
          <p className="mt-4 text-sm text-muted">{t.needsNote}</p>
          <p className="mt-6 text-muted">
            {t.direct}:
            <a href={`mailto:${profile.email}`} className="mt-1 block w-fit wrap-anywhere text-accent underline underline-offset-4 hover:text-fg">
              {profile.email}
            </a>
          </p>
        </div>
        <ContactForm locale={locale} id={contactFormId(service)} title={ui[locale].brief.titleHere} defaultService={service.title} />
      </section>

      {/* Yanlış konuya düşen ziyaretçi öbür hizmetlere buradan geçer. */}
      <nav aria-labelledby={`diger-${service.id}`} className="mt-16 border-t border-line pt-12">
        <h2 id={`diger-${service.id}`} className="text-2xl">
          {t.others}
        </h2>
        <ul className="mt-4 grid gap-x-10 lg:grid-cols-3">
          {servicesByLocale[locale]
            .filter((s) => s.id !== service.id)
            .map((s) => (
              <li key={s.id}>
                <Link href={paths[locale].service(s.slug)} className="group flex items-start justify-between gap-4 py-4">
                  <span>
                    <span className="block text-lg font-semibold group-hover:text-accent">{s.title}</span>
                    <span className="mt-1 block text-muted">{s.question}</span>
                  </span>
                  <ArrowRight className="mt-1.5 size-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </main>
  );
}
